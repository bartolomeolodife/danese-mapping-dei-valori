/* analisi danese 2026 — il libro in 3D.
   Ripreso da libro3d.js del portfolio (Trattato del ribelle) e adattato a un brossurato 15 × 15:
   copertina morbida lucida, carta patinata lucida, il blocco si flette quando si apre e quando le pagine atterrano. */
(function () {
  var host = document.getElementById('libro3d');
  if (!host || !window.THREE) return;
  var T3 = THREE, D = host.dataset;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lin(hex) { return new T3.Color(hex).convertSRGBToLinear(); }

  /* ---------- scena ---------- */
  var renderer = new T3.WebGLRenderer({ antialias: true, alpha: true, precision: 'highp', preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputEncoding = T3.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T3.PCFSoftShadowMap;
  host.insertBefore(renderer.domElement, host.firstChild);
  var scene = new T3.Scene();
  var camera = new T3.PerspectiveCamera(28, 1, 0.1, 80);
  var hemi = new T3.HemisphereLight(0xffffff, 0xe4e4e4, 0.55); scene.add(hemi);
  var sun = new T3.DirectionalLight(0xffffff, 0.5);
  sun.position.set(-2.2, 6, 3.2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  var sc = sun.shadow.camera; sc.left = -3; sc.right = 3; sc.top = 3; sc.bottom = -3; sc.near = 1; sc.far = 14;
  sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.003; sun.shadow.radius = 6;
  scene.add(sun);
  // una luce di taglio che fa il riflesso sulla carta lucida
  var gloss = new T3.DirectionalLight(0xffffff, 0.32); gloss.position.set(2.5, 3.2, -1.5); scene.add(gloss);
  var fill = new T3.DirectionalLight(0xffffff, 0.12); fill.position.set(3, 2, 3); scene.add(fill);
  var ground = new T3.Mesh(new T3.PlaneGeometry(40, 40), new T3.ShadowMaterial({ opacity: 0.1, depthWrite: false }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  var stackGroup = new T3.Group(); scene.add(stackGroup);
  // ombra morbida sotto il libro aperto, come nelle foto di prodotto: sul fondo bianco del sito le pagine bianche restano leggibili
  var halo = (function () {
    var c = document.createElement('canvas'); c.width = 256; c.height = 128; var g = c.getContext('2d');
    var gr = g.createRadialGradient(128, 64, 10, 128, 64, 128); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.55, 'rgba(0,0,0,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.setTransform(1, 0, 0, .5, 0, 32); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    var m = new T3.Mesh(new T3.PlaneGeometry(3.9, 2.3), new T3.MeshBasicMaterial({ map: new T3.CanvasTexture(c), transparent: true, depthWrite: false, opacity: 0 }));
    m.rotation.x = -Math.PI / 2; m.position.y = -0.0008; m.renderOrder = -1; scene.add(m); return m;
  })();

  var imgLoader = new T3.ImageLoader(), cache = {}, maxAniso = renderer.capabilities.getMaxAnisotropy(), dirty = true, onTexReady = [];
  function mkTex(mirror) {
    var t = new T3.Texture(); t.encoding = T3.sRGBEncoding; t.anisotropy = maxAniso; t._ready = false;
    t.generateMipmaps = true; t.minFilter = T3.LinearMipmapLinearFilter;
    if (mirror) { t.wrapS = T3.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; }
    return t;
  }
  function tex(url, mirror) {
    var e = cache[url];
    if (!e) {
      e = cache[url] = { a: mkTex(false), m: mkTex(true) };
      imgLoader.load(url, function (img) {
        [e.a, e.m].forEach(function (t) { t.image = img; t.needsUpdate = true; t._ready = true; });
        dirty = true; onTexReady.forEach(function (f) { f(); });
      });
    }
    return mirror ? e.m : e.a;
  }
  function ready(t) { return !t || t._ready; }
  function edgeTexture(r, g0, b) {
    var c = document.createElement('canvas'); c.width = 4; c.height = 512;
    var g = c.getContext('2d');
    for (var y = 0; y < 512; y++) { var v = ((y * 7919) % 7) - (y % 2 ? 6 : 0); g.fillStyle = 'rgb(' + (r + v) + ',' + (g0 + v) + ',' + (b + v) + ')'; g.fillRect(0, y, 4, 1); }
    var t = new T3.CanvasTexture(c); t.wrapS = t.wrapT = T3.RepeatWrapping; t.encoding = T3.sRGBEncoding; return t;
  }

  /* ---------- il libro ---------- */
  function Book(cfg) {
    var me = this, W = cfg.w, H = cfg.h;
    var NP = cfg.pages, NL = NP / 2 + 1, LEAF = cfg.leaf, COV = cfg.cov, BLOCK = (NL - 1) * LEAF;
    var PAPER = lin(cfg.paper), EDGE = lin(cfg.edge);
    this.cfg = cfg; this.T = BLOCK + 2 * COV; this.NL = NL; this.W = W; this.H = H;
    this.root = new T3.Group(); this.pivot = new T3.Group(); this.geo = new T3.Group();
    this.root.add(this.pivot); this.pivot.add(this.geo);
    var book = this.geo;
    function pageName(p) { return p > cfg.last ? cfg.base + cfg.blank : cfg.base + cfg.dir + ('00' + p).slice(-3) + '.jpg?v=' + cfg.ver; }   // ?v: a ogni nuova versione del libro il browser riprende le pagine invece di usare quelle vecchie
    // la pagina 1 del PDF è la copertina: aperta, si vedono subito le pagine 2–3 (pagina 2 sul retro della copertina)
    function rectoOf(l) { return l === 0 ? cfg.base + cfg.cover : (l <= NP / 2 ? pageName(2 * l + 1) : (l === NL ? cfg.base + cfg.blank : null)); }
    function versoOf(l) { return l === 0 ? pageName(2) : (l <= NP / 2 ? pageName(2 * l + 2) : (l === NL ? cfg.base + cfg.back : null)); }
    this.isCover = function (l) { return l === 0 || l === NL; };
    // carta patinata lucida: un riflesso morbido; copertina plastificata lucida: un riflesso più netto
    function paperMat(o) { o.specular = new T3.Color(0x262626); o.shininess = 38; return new T3.MeshPhongMaterial(o); }
    function setGloss(m, cover) { m.specular.setHex(cover ? 0x707070 : 0x262626); m.shininess = cover ? 95 : 38; }
    var WHITE = new T3.Color(0xffffff);
    function setMap(m, t) { if (t && !ready(t)) return; var w = t || null; if (m.map !== w) { m.map = w; m.needsUpdate = true; } m.color.copy(w ? WHITE : PAPER); }

    /* la piega vicino al dorso */
    var Y0 = 0.0035, CURL = 0.22, CURVE = 0, NXS = 44, curH = { l: 0, r: 0 };
    function g(s) { return s >= CURL ? 1 : 1 - Math.pow(1 - s / CURL, 2.2); }
    function gp(s) { return s >= CURL ? 0 : 2.2 * Math.pow(1 - s / CURL, 1.2) / CURL; }
    function topY(s, h) { var lo = Math.min(Y0, h); return h - CURVE * (h - lo) * (1 - g(s)); }
    function slope(s, h) { var lo = Math.min(Y0, h); return Math.atan(CURVE * (h - lo) * gp(s) / W); }
    function ao(s) { return 1 - CURVE * 0.2 * Math.pow(Math.max(0, 1 - s / 0.14), 2); }
    function sAt(i) { return Math.pow(i / NXS, 1.5); }

    /* la flessione: ogni metà del blocco è una molla. a = quanto si alza il taglio esterno (dm), v = velocità.
       La forma è un arco (s²): il libro aperto fa la mezza conca del brossurato, chiuso si piega come in mano. */
    var flex = { r: { a: 0, v: 0, t: 0 }, l: { a: 0, v: 0, t: 0 } };
    this.flex = flex;
    function lift(side, s) { return (side > 0 ? flex.r.a : flex.l.a) * s * s; }
    function liftSlope(side, s) { return Math.atan(2 * (side > 0 ? flex.r.a : flex.l.a) * s / W); }
    var K = 30, C = 2 * 0.15 * Math.sqrt(30);           // poco smorzata: la carta oscilla due o tre volte prima di fermarsi
    this.stepFlex = function (dt) {
      var moving = false;
      ['r', 'l'].forEach(function (k) {
        var f = flex[k];
        if (me.opened) { if (f.a !== f.t || f.v) { f.a = f.t; f.v = 0; moving = true; } return; }   // libro aperto: niente oscillazioni (Barto, 9/12)
        var acc = -K * (f.a - f.t) - C * f.v;
        f.v += acc * dt; f.a += f.v * dt;
        if (me.opened && f.a < 0) { f.a = 0; if (f.v < 0) f.v = -f.v * 0.45; }    // sul tavolo non va sotto: rimbalza
        if (Math.abs(f.v) > 1e-4 || Math.abs(f.a - f.t) > 1e-4) moving = true;
      });
      if (moving) layout();
      return moving;
    };
    this.kick = function (r, l) { if (me.opened) return; flex.r.v += r || 0; flex.l.v += l || 0; };

    var WR = 0.74, WG = 0.88, WB = 1.15;
    var ec = new T3.Color(cfg.edge); var er = Math.round(ec.r * 255), eg = Math.round(ec.g * 255), eb = Math.round(ec.b * 255);
    function Stack(side) {
      this.side = side;
      this.edgeTex = edgeTexture(er, eg, eb);
      this.mTop = paperMat({ color: PAPER, vertexColors: true });
      this.mEdge = new T3.MeshLambertMaterial({ color: 0xffffff, map: this.edgeTex });
      this.mBot = paperMat({ color: PAPER }); setGloss(this.mBot, true);
      this.mTop.shadowSide = this.mEdge.shadowSide = this.mBot.shadowSide = T3.DoubleSide;
      this.mesh = new T3.Mesh(new T3.BufferGeometry(), [this.mTop, this.mEdge, this.mBot]);
      this.mesh.castShadow = true; this.mesh.receiveShadow = true;
      this.h = -1; this.c = -1; this.a = -9;
      book.add(this.mesh);
    }
    Stack.prototype.build = function (h, A) {
      var sd = this.side, pos = [], uv = [], col = [], idx = [], n = 0, g1, g2;
      function v(x, y, z, a, b, c) { pos.push(x, y, z); uv.push(a, b); var d = 1 - c; col.push(1 - d * WR, 1 - d * WG, 1 - d * WB); return n++; }
      function yb(s) { return A * s * s; }
      var rows = [];
      for (var i = 0; i <= NXS; i++) {
        var s = sAt(i), x = sd * s * W, y = topY(s, h) + yb(s), u = sd > 0 ? s : 1 - s;
        rows.push([v(x, y, -H / 2, u, 1, ao(s)), v(x, y, H / 2, u, 0, ao(s))]);
      }
      for (i = 0; i < NXS; i++) { var a = rows[i], b = rows[i + 1]; if (sd > 0) idx.push(a[0], a[1], b[0], b[0], a[1], b[1]); else idx.push(a[0], b[0], a[1], b[0], b[1], a[1]); }
      g1 = idx.length;
      // fianchi e taglio: il blocco delle pagine
      [-1, 1].forEach(function (zs) {
        var z = zs * H / 2, prev = null;
        for (var i = 0; i <= NXS; i++) {
          var s = sAt(i), x = sd * s * W, y0 = yb(s), y = topY(s, h) + y0;
          var p = [v(x, y0, z, s * 2, 0, 1), v(x, y, z, s * 2, (y - y0) * 50, 1)];
          if (prev) { if ((zs > 0) === (sd > 0)) idx.push(prev[0], p[0], prev[1], p[0], p[1], prev[1]); else idx.push(prev[0], prev[1], p[0], p[0], prev[1], p[1]); }
          prev = p;
        }
      });
      var xe = sd * W, ybe = yb(1), ye = topY(1, h) + ybe;
      var q = [v(xe, ybe, -H / 2, 0, 0, 1), v(xe, ye, -H / 2, 0, (ye - ybe) * 50, 1), v(xe, ybe, H / 2, 6, 0, 1), v(xe, ye, H / 2, 6, (ye - ybe) * 50, 1)];
      if (sd > 0) idx.push(q[0], q[1], q[2], q[2], q[1], q[3]); else idx.push(q[0], q[2], q[1], q[2], q[3], q[1]);
      g2 = idx.length;
      // sotto: il retro (a destra) o la copertina (a sinistra), curvi come il resto
      var bro = [];
      for (i = 0; i <= NXS; i++) {
        var s2 = sAt(i), x2 = sd * s2 * W, u2 = sd > 0 ? 1 - s2 : s2;
        bro.push([v(x2, yb(s2) - 0.0002, -H / 2, u2, 1, 1), v(x2, yb(s2) - 0.0002, H / 2, u2, 0, 1)]);
      }
      for (i = 0; i < NXS; i++) { var c0 = bro[i], c1 = bro[i + 1]; if (sd > 0) idx.push(c0[0], c1[0], c0[1], c1[0], c1[1], c0[1]); else idx.push(c0[0], c0[1], c1[0], c1[0], c0[1], c1[1]); }
      var geo = new T3.BufferGeometry();
      geo.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2));
      geo.setAttribute('color', new T3.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
      geo.addGroup(0, g1, 0); geo.addGroup(g1, g2 - g1, 1); geo.addGroup(g2, idx.length - g2, 2); geo.computeVertexNormals();
      this.mesh.geometry.dispose(); this.mesh.geometry = geo;
    };
    Stack.prototype.set = function (h, A, topTex, botTex, coverTop) {
      if (Math.abs(h - this.h) > 1e-7 || this.c !== CURVE || Math.abs(A - this.a) > 2e-6) { this.build(Math.max(h, 0.0001), A); this.h = h; this.c = CURVE; this.a = A; }
      setMap(this.mTop, topTex); setGloss(this.mTop, coverTop);
      setMap(this.mBot, botTex);
      this.mesh.visible = h > 0.00005;
    };
    var R = new Stack(1), Lft = new Stack(-1);

    /* dorso brossurato: piatto, appena arrotondato, con il titolo */
    var spine = new T3.Group(); book.add(spine);
    (function () {
      var T = BLOCK + 2 * COV, Rw = T / 2, segA = 16, pos = [], uv = [], idx = [];
      for (var j = 0; j <= 1; j++) for (var i = 0; i <= segA; i++) {
        var a = Math.PI / 2 + Math.PI * i / segA;
        pos.push(Rw * Math.cos(a) * 0.28, Rw + Rw * Math.sin(a), -H / 2 + H * j); uv.push(i / segA, j);
      }
      for (i = 0; i < segA; i++) { var a0 = i, b0 = a0 + segA + 1; idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); }
      var gg = new T3.BufferGeometry();
      gg.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); gg.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); gg.setIndex(idx); gg.computeVertexNormals();
      var m = paperMat({ color: 0xffffff, side: T3.DoubleSide, map: tex(cfg.base + cfg.spine) }); setGloss(m, true);
      var w = new T3.Mesh(gg, m); w.castShadow = true; spine.add(w);
      // testa e piede del dorso chiusi (prima il tubo era aperto e sembrava bucato): un mezzo disco del colore del taglio
      var cp = [], ci = [];
      for (j = 0; j <= 1; j++) {
        var z = -H / 2 + H * j, o = cp.length / 3; cp.push(0, Rw, z);
        for (i = 0; i <= segA; i++) { var a2 = Math.PI / 2 + Math.PI * i / segA; cp.push(Rw * Math.cos(a2) * 0.28, Rw + Rw * Math.sin(a2), z); }
        for (i = 0; i < segA; i++) ci.push(o, o + 1 + i, o + 2 + i);
      }
      var cg = new T3.BufferGeometry(); cg.setAttribute('position', new T3.Float32BufferAttribute(cp, 3)); cg.setIndex(ci); cg.computeVertexNormals();
      spine.add(new T3.Mesh(cg, paperMat({ color: EDGE, side: T3.DoubleSide })));
    })();

    /* il foglio che gira */
    var SX = 46, SZ = 6, leafGeo = new T3.BufferGeometry();
    (function () {
      var pos = new Float32Array((SX + 1) * (SZ + 1) * 3), col = new Float32Array((SX + 1) * (SZ + 1) * 3), uv = [], idx = [];
      col.fill(1);
      for (var j = 0; j <= SZ; j++) for (var i = 0; i <= SX; i++) uv.push(i / SX, 1 - j / SZ);
      for (j = 0; j < SZ; j++) for (i = 0; i < SX; i++) { var a = j * (SX + 1) + i, b = a + SX + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      leafGeo.setAttribute('position', new T3.BufferAttribute(pos, 3)); leafGeo.setAttribute('color', new T3.BufferAttribute(col, 3));
      leafGeo.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); leafGeo.setIndex(idx);
    })();
    var lf = paperMat({ color: PAPER, vertexColors: true }), lb = paperMat({ color: PAPER, vertexColors: true, side: T3.BackSide });
    lf.shadowSide = lb.shadowSide = T3.DoubleSide;
    var leafFront = new T3.Mesh(leafGeo, lf), leafBack = new T3.Mesh(leafGeo, lb);
    leafFront.receiveShadow = leafBack.receiveShadow = false; leafFront.castShadow = leafBack.castShadow = true;
    var leafGroup = new T3.Group(); leafGroup.add(leafFront, leafBack); leafGroup.visible = false; book.add(leafGroup);
    function surf(x, hy) { return x >= 0 ? topY(Math.min(1, x / W), curH.r) + lift(1, Math.min(1, x / W)) : topY(Math.min(1, -x / W), curH.l) + lift(-1, Math.min(1, -x / W)); }
    function bendLeaf(theta, grabZ, stiffK, hy) {
      var p = leafGeo.attributes.position.array, c = leafGeo.attributes.color.array;
      // la carta lucida è morbida: il foglio si incurva molto; la copertina un po' meno, ma si flette anche lei
      var b = Math.sin(theta) * stiffK, du = W / SX, t = theta / Math.PI, ct = Math.cos(theta), land = Math.pow(Math.abs(ct), 6), snap = Math.pow(Math.abs(ct), 14);
      for (var j = 0; j <= SZ; j++) {
        var v = j / SZ * 2 - 1, corner = grabZ * v * 0.45, x = 0, y = 0;
        for (var i = 0; i <= SX; i++) {
          var u = i / SX, k = (j * (SX + 1) + i) * 3;
          var floor = surf(x) - hy + 0.0009;
          if (y < floor) y = floor;
          var px = x, py = y;
          if (snap > 0) {
            var sx = ct > 0 ? u * W : -u * W, sy = surf(sx) - hy + 0.0009;
            px = x + (sx - x) * snap; py = y + (sy - y) * snap;
          }
          p[k] = px; p[k + 1] = py; p[k + 2] = -H / 2 + H * j / SZ;
          var dk = (1 - ao(u)) * land; c[k] = 1 - dk * WR; c[k + 1] = 1 - dk * WG; c[k + 2] = 1 - dk * WB;
          var base = theta + (1 - t) * (slope(u, curH.r) + liftSlope(1, u)) - t * (slope(u, curH.l) + liftSlope(-1, u));
          var phi = Math.min(Math.PI, Math.max(0, base + b * (u * u) * (1 + corner)));
          x += Math.cos(phi) * du; y += Math.sin(phi) * du;
        }
      }
      leafGeo.attributes.position.needsUpdate = true; leafGeo.attributes.color.needsUpdate = true;
      leafGeo.computeVertexNormals(); leafGeo.computeBoundingSphere();
    }

    /* stato */
    var L = 0; this.opened = false; this.flip = null;
    function heights(l) { if (l > NL) return { left: 2 * COV + (NL - 1) * LEAF, right: 0 }; return { left: l > 0 ? COV + (l - 1) * LEAF : 0, right: (NL - l) * LEAF + (l === 0 ? COV - LEAF : 0) + COV }; }
    this.heights = heights;
    function layout() {
      var f = me.flip, showL = f ? Math.min(L, f.leaf) : L, showR = f ? Math.max(L, f.leaf + 1) : L;
      var hl = heights(showL).left, hr = heights(showR).right;
      CURVE = me.opened && !(L > NL && !f) ? 1 : 0; curH.l = hl; curH.r = hr;
      var rTop = showR <= NL ? rectoOf(showR) : null, lTop = showL > 0 ? versoOf(showL - 1) : null;
      R.set(hr, flex.r.a, rTop ? tex(rTop) : null, tex(cfg.base + cfg.back), showR === 0);
      Lft.set(hl, flex.l.a, lTop ? tex(lTop) : null, tex(cfg.base + cfg.cover), showL === NL + 1);
      spine.visible = (!me.opened && L === 0 && !f) || (L > NL && !f);
      spine.rotation.z = L > NL ? Math.PI : 0;       // richiuso sul retro: il dorso sta dall'altra parte
      spine.position.y = L > NL ? hl : 0;
      if (f) {
        leafGroup.visible = true;
        var rt = rectoOf(f.leaf), vt = versoOf(f.leaf);
        setMap(lf, rt ? tex(rt) : null); setMap(lb, vt ? tex(vt, true) : null);
        var cov = me.isCover(f.leaf); setGloss(lf, cov); setGloss(lb, cov);
        var hy = (CURVE ? Math.min(Y0, hr) * (1 - f.theta / Math.PI) + Math.min(Y0, Math.max(hl, 0.0001)) * (f.theta / Math.PI) : (hr + hl) / 2) + 0.0012;
        leafGroup.position.set(0, hy, 0);
        bendLeaf(f.theta, f.grabZ, cov ? 0.55 : 1.05, hy);
      } else leafGroup.visible = false;
      for (var l = L - 4; l <= L + 5; l++) { if (l < 0 || l > NL) continue; var a = rectoOf(l), b2 = versoOf(l); if (a) tex(a); if (b2) tex(b2); }
      var keep = {}; for (l = L - 8; l <= L + 9; l++) { if (l < 0 || l > NL) continue; keep[rectoOf(l)] = keep[versoOf(l)] = 1; }
      Object.keys(cache).forEach(function (u) {
        if (u.indexOf(cfg.dir) < 0 || keep[u] || !cache[u].a._ready) return;
        cache[u].a.dispose(); cache[u].m.dispose(); delete cache[u];
      });
      dirty = true;
    }
    this.layout = layout;
    onTexReady.push(function () { layout(); });
    this.L = function () { return L; };
    this.reset = function () { L = 0; me.flip = null; me.opened = false; flex.r.a = flex.l.a = flex.r.v = flex.l.v = 0; layout(); };
    this.animateFlip = function (target, ms, done) {
      var f = me.flip, from = f.theta, t0 = performance.now();
      f.anim = function (now) {
        var k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        f.theta = from + (target - from) * e; layout();
        if (k >= 1) {
          var leaf = f.leaf, toLeft = target >= Math.PI - 1e-3;
          me.flip = null; L = toLeft ? leaf + 1 : leaf; layout();
          if (me.onLand) me.onLand(leaf, toLeft, ms);
          done && done(); ui();
        }
      };
    };
    this.turn = function (dir, ms, done) {
      if (!me.opened || me.flip || me.wait) return false;
      if (dir > 0 && L >= me.maxL) return false; if (dir < 0 && L <= 1) return false;
      var leaf = dir > 0 ? L : L - 1;
      var need = [rectoOf(leaf), versoOf(leaf), rectoOf(leaf + 1), leaf > 0 ? versoOf(leaf - 1) : null].filter(Boolean).map(function (u) { return tex(u); });
      var t0 = performance.now(); me.wait = true;
      (function go() {
        if (need.some(function (t) { return !t._ready; }) && performance.now() - t0 < 2500) { setTimeout(go, 40); return; }
        me.wait = false;
        // la pagina si stacca: il lato da cui parte si alleggerisce e si solleva un poco
        var k = Math.min(1, (ms || 900) / 900); if (dir > 0) me.kick(0.32 * k, 0); else me.kick(0, 0.32 * k);
        me.flip = { leaf: leaf, theta: dir > 0 ? 0 : Math.PI, grabZ: 0.35 }; layout();
        me.animateFlip(dir > 0 ? Math.PI : 0, ms || 900, done);
      })();
      return true;
    };
    this.openCover = function (done) {
      me.opened = true; layout();
      me.flip = { leaf: 0, theta: 0, grabZ: 0.2 }; layout();
      me.animateFlip(Math.PI, 1250, done);
    };
    this.label = function () {
      if (!me.opened) return cfg.name;
      if (L > NL) return D.retro || cfg.name;
      var lp = L >= 1 ? 2 * L : null, rp = L <= NP / 2 ? 2 * L + 1 : null;
      if (lp > cfg.last) lp = null; if (rp > cfg.last) rp = null;
      if (lp && rp) return D.pn + ' ' + lp + '–' + rp;
      if (lp || rp) return D.p1 + ' ' + (lp || rp);
      return cfg.name;
    };
    this.maxL = NL + 1;
    this.atEnd = function () { return L >= me.maxL; };
    this.goTo = function (l) { l = Math.max(1, Math.min(me.maxL, l | 0)); if (l === L && !me.flip) return; me.flip = null; L = l; layout(); };
    this.setCenter = function (k) { book.position.set(-W / 2 * (1 - k), -(1 - k) * me.T / 2, 0); };
    layout();
  }

  /* 191 pagine: la 1 è la copertina, dentro le pagine 2–191 + una bianca (pages = 190, pagine 3–192 sui fogli interni). Carta patinata lucida 150 g ≈ 0,12 mm; copertina 350 g plastificata ≈ 0,40 mm */
  var libro = new Book({ name: D.name, base: D.base, dir: 'hd/', pages: 194, last: 195, w: 1.5, h: 1.5,
    paper: '#ffffff', edge: '#f3f3f1', leaf: 0.0012, cov: 0.004,
    ver: '2026-12-09k', cover: 'hd/001.jpg?v=2026-12-09k', blank: 'bianca.jpg', back: 'retro.jpg', spine: 'dorso.jpg?v=2026-12-09k' });
  var books = [libro], W = libro.W, H = libro.H;
  stackGroup.add(libro.root);

  /* quando una pagina atterra il blocco fa l'onda: il lato che la riceve si schiaccia e rimbalza, l'altro si rialza */
  libro.onLand = function (leaf, toLeft, ms) {
    var k = Math.min(1, ms / 900);
    if (leaf === 0 && toLeft) { libro.kick(0.9, 1.25); return; }            // copertina aperta: il libro si apre a conca e si assesta
    if (toLeft) libro.kick(0.22 * k, -0.42 * k); else libro.kick(-0.42 * k, 0.22 * k);
  };

  /* ---------- pose ---------- */
  var mode = 'stack', active = null, busy = false;
  var S = { yaw: 0.75, pitch: 0.42, el: 0.5, az: 0, dist: 10, look: 0, read: 0, zoom: 1, px: 0, pz: 0 };
  libro.pose = { yaw: 0, pitch: 0 };
  function fitDist(wide, high) {
    var a = camera.aspect, t = Math.tan(T3.MathUtils.degToRad(camera.fov / 2));
    return Math.max(high / 2 / t, wide / 2 / (t * a));
  }
  function distFor(m) {
    if (m === 'stack') return camera.aspect < 1 ? fitDist(W * 2.1, H * 1.6) : fitDist(W * 2.4, H * 2.0);
    return camera.aspect < 1 ? fitDist(2 * W * 1.1, H * 1.5) : fitDist(2 * W * 1.35, H * 1.75);
  }
  var EL_READ = 1.18;
  function place() {
    var tb = libro.T, r = S.read;
    libro.root.position.set(0, 0, 0);
    stackGroup.rotation.set(S.pitch * (1 - r), S.yaw * (1 - r), 0, 'YXZ');
    stackGroup.position.y = -tb / 2 * (1 - r);
    libro.setCenter(r);
    ground.position.y = (-1.2 * (1 - r)) - 0.0005;
    ground.material.opacity = 0.07 + 0.05 * r;
    halo.material.opacity = 0.32 * r * r; halo.visible = r > 0.01; halo.position.x = S.read > .99 && libro.L() > libro.NL ? -W / 2 : 0;
    var d = S.dist / S.zoom, el = S.el;
    camera.position.set(S.px + Math.sin(S.az) * Math.cos(el) * d, Math.sin(el) * d, S.pz + Math.cos(S.az) * Math.cos(el) * d);
    camera.lookAt(S.px, S.look, S.look * 0.3 + S.pz);
    var nr = Math.max(0.05, d * 0.3), fr = d * 3.5;
    if (Math.abs(camera.near - nr) > 1e-4 || Math.abs(camera.far - fr) > 1e-3) { camera.near = nr; camera.far = fr; camera.updateProjectionMatrix(); }
  }
  var tweens = [];
  function tween(to, ms, done) {
    var from = {}, t0 = performance.now(); for (var key in to) from[key] = S[key];
    tweens.push(function (now) {
      var k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      for (var key in to) S[key] = from[key] + (to[key] - from[key]) * e;
      if (k >= 1) { done && done(); return true; } return false;
    });
  }
  function shortAngle(a) { a = (a + Math.PI) % (2 * Math.PI); if (a < 0) a += 2 * Math.PI; return a - Math.PI; }
  function toRead() {
    if (busy || mode !== 'stack') return;
    S.yaw = shortAngle(S.yaw); busy = true; active = libro; S.zoom = 1; S.px = S.pz = 0;
    mode = 'read'; ui();
    tween({ read: 1, el: EL_READ, az: 0, dist: distFor('read'), look: 0.18, yaw: 0, pitch: 0 }, 1150, function () {
      libro.openCover(function () { busy = false; ui(); });
    });
  }
  function closeRead() {
    if (busy || mode !== 'read' || !active || active.flip) return; busy = true;
    host.classList.add('fade');
    setTimeout(function () {
      active.reset(); S.read = 0; S.look = 0; S.zoom = 1; S.px = S.pz = 0; S.az = 0;
      mode = 'stack'; S.yaw = 0.75; S.pitch = 0.42; S.el = 0.5; S.dist = distFor('stack'); active = null;
      host.classList.remove('fade'); busy = false; ui(); dirty = true;
    }, 320);
  }

  /* ---------- ingrandimento ---------- */
  var ZMAX = 4.5;
  function clampPan() {
    if (!active) return; var k = 1 - 1 / S.zoom, mx = W * 1.05 * k, mz = H / 2 * 1.05 * k;
    S.px = Math.max(-mx, Math.min(mx, S.px)); S.pz = Math.max(-mz, Math.min(mz, S.pz));
  }
  function zoomAt(cx, cy, nz) {
    nz = Math.max(1, Math.min(ZMAX, nz));
    var p = planeHit({ clientX: cx, clientY: cy });
    if (p) { var k = 1 - S.zoom / nz; S.px += (p.x - S.px) * k; S.pz += (p.z - S.pz) * k; }
    S.zoom = nz; if (nz <= 1.001) { S.zoom = 1; S.px = S.pz = 0; }
    clampPan(); host.classList.toggle('is-zoom', S.zoom > 1.02); dirty = true;
  }
  function zoomed() { return mode === 'read' && S.zoom > 1.02; }

  /* ---------- puntatore ---------- */
  var ray = new T3.Raycaster(), ndc = new T3.Vector2(), plane = new T3.Plane(new T3.Vector3(0, 1, 0), 0), hit = new T3.Vector3();
  function setRay(e) { var r = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera); }
  function planeHit(e) {
    setRay(e); plane.constant = -(libro.heights(libro.L()).right * 0.6);
    return ray.ray.intersectPlane(plane, hit) ? { x: hit.x, z: hit.z } : null;
  }
  var drag = null, cv = renderer.domElement, idle = 0, vel = { yaw: 0, pitch: 0 };
  cv.style.touchAction = 'pan-y';
  var ptrs = {}, pinch = null, clickT = 0;
  function pinchState() { var k = Object.keys(ptrs); if (k.length < 2) return null; var a = ptrs[k[0]], b = ptrs[k[1]]; return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  cv.addEventListener('pointerdown', function (e) {
    intro = null;                                        // se lo si tocca, la motion d'apertura si ferma
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (mode === 'read' && !busy && Object.keys(ptrs).length === 2) {
      pinch = pinchState(); pinch.z = S.zoom;
      if (active && active.flip && !active.flip.anim) { active.flip = null; active.layout(); }
      drag = null; return;
    }
    drag = { x: e.clientX, y: e.clientY, moved: 0 };
    if (zoomed()) { drag.pan = true; cv.setPointerCapture(e.pointerId); return; }
    if (mode === 'read' && !busy && active && !active.flip) {
      var p = planeHit(e), L = active.L();
      if (p && Math.abs(p.z) < H / 2 && Math.abs(p.x) < W * 1.02) {
        if (p.x > W * 0.06 && L < active.maxL) drag.leaf = { leaf: L, dir: 1, gz: p.z / (H / 2) };
        else if (p.x < -W * 0.06 && L > 1) drag.leaf = { leaf: L - 1, dir: -1, gz: p.z / (H / 2) };
      } else drag.orbit = true;                          // fuori dalle pagine: si gira attorno al libro aperto
    }
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', function (e) {
    if (ptrs[e.pointerId]) { ptrs[e.pointerId].x = e.clientX; ptrs[e.pointerId].y = e.clientY; }
    if (pinch) { var ps = pinchState(); if (ps && pinch.d > 0) zoomAt(ps.x, ps.y, pinch.z * ps.d / pinch.d); return; }
    if (!drag) return;
    if (drag.pan) {
      var r = cv.getBoundingClientRect(), wpp = 2 * Math.tan(T3.MathUtils.degToRad(camera.fov / 2)) * (S.dist / S.zoom) / r.height;
      drag.moved += Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y);
      S.px -= (e.clientX - drag.x) * wpp; S.pz -= (e.clientY - drag.y) * wpp / Math.sin(S.el);
      clampPan(); drag.x = e.clientX; drag.y = e.clientY; dirty = true; return;
    }
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy);
    if (mode === 'stack' && !busy) {
      S.yaw += dx * 0.009; S.pitch = Math.max(-1.35, Math.min(1.45, S.pitch + dy * 0.007)); vel.yaw = dx * 0.009; vel.pitch = dy * 0.007;
    } else if (mode === 'read' && drag.orbit && !busy && drag.moved > 3) {
      S.az -= dx * 0.008; S.el = Math.max(0.12, Math.min(1.45, S.el + dy * 0.006));
    } else if (mode === 'read' && drag.leaf && drag.moved > 6 && active) {
      if (!active.flip) active.flip = { leaf: drag.leaf.leaf, theta: drag.leaf.dir > 0 ? 0 : Math.PI, grabZ: drag.leaf.gz };
      var p = planeHit(e);
      if (p && active.flip && !active.flip.anim) { active.flip.theta = Math.acos(Math.max(-1, Math.min(1, p.x / W))); active.flip.grabZ = drag.leaf.gz; active.layout(); }
    }
    idle = performance.now(); dirty = true; drag.x = e.clientX; drag.y = e.clientY;
  });
  function up(e) {
    delete ptrs[e.pointerId]; if (pinch) { if (Object.keys(ptrs).length < 2) pinch = null; return; }
    if (!drag) return; var d = drag; drag = null;
    if (d.pan && d.moved >= 6) return;
    if (d.moved < 6) {
      if (mode === 'stack') { toRead(); return; }
      if (mode === 'read' && active && !d.orbit) {
        if (active.flip && !active.flip.anim) { active.flip = null; active.layout(); }
        var p = planeHit(e); if (!p) return;
        if (clickT && e.timeStamp - clickT.t < 260) { clearTimeout(clickT.h); clickT = 0; dblZoom(e); return; }
        var me2 = { t: e.timeStamp, h: 0 };
        me2.h = setTimeout(function () { if (clickT === me2) clickT = 0; step(p.x >= 0 ? 1 : -1); }, 230); clickT = me2;
      }
      return;
    }
    if (mode === 'read' && active && active.flip && !active.flip.anim) active.animateFlip(active.flip.theta > Math.PI / 2 ? Math.PI : 0, 560);
  }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('dblclick', function (e) { e.preventDefault(); });
  function dblZoom(e) {
    if (mode !== 'read' || busy) return;
    var from = { zoom: S.zoom, px: S.px, pz: S.pz };
    zoomAt(e.clientX, e.clientY, S.zoom > 1.5 ? 1 : 2.6);
    var to = { zoom: S.zoom, px: S.px, pz: S.pz }; S.zoom = from.zoom; S.px = from.px; S.pz = from.pz;
    tween(to, 450);
  }
  cv.addEventListener('wheel', function (e) {
    if (busy) return; e.preventDefault();
    if (mode === 'read') { zoomAt(e.clientX, e.clientY, S.zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002))); return; }
    var base = distFor(mode); S.dist = Math.max(base * 0.35, Math.min(base * 1.5, S.dist * (1 + e.deltaY * 0.0012))); idle = performance.now(); dirty = true;
  }, { passive: false });
  var queued = 0;
  function step(dir) {
    if (mode !== 'read' || !active || busy) return;
    if (dir < 0 && active.L() <= 1) { closeRead(); return; }
    if (active.flip || active.wait) { queued = dir; return; }
    var b = active, wasEnd = b.L() > b.NL;
    if (wasEnd && dir < 0 && S.zoom <= 1.001) tween({ px: 0 }, 600);
    active.turn(dir, 820, function () {
      if (b === active && b.L() > b.NL && S.zoom <= 1.001) tween({ px: -W / 2 }, 600);
      if (queued) { var q = queued; queued = 0; requestAnimationFrame(function () { step(q); }); } });
  }

  /* ---------- controlli ---------- */
  var ctl = document.querySelector('.libro-ctl');
  var bp = ctl.querySelector('.libro-prev'), bn = ctl.querySelector('.libro-next'), lab = ctl.querySelector('.libro-n'), bo = ctl.querySelector('.libro-open'), bv = ctl.querySelector('.libro-vista');
  var hint = document.querySelector('.libro-hint');
  var sl = document.querySelector('.libro-scrub');
  var scrubTo = null, scrubbing = false;
  function pump() {
    if (mode !== 'read' || !active || busy || scrubTo === null) { scrubbing = false; return; }
    if (active.flip || active.wait) return;
    var L = active.L(), d = scrubTo - L;
    if (!d) { scrubbing = false; scrubTo = null; ui(); return; }
    var dir = d > 0 ? 1 : -1, n = Math.abs(d);
    if (n > 7) { active.goTo(scrubTo - dir * 7); ui(); n = 7; }
    scrubbing = true;
    if (!active.turn(dir, n > 3 ? 190 : (n > 1 ? 280 : 450), function () { requestAnimationFrame(pump); })) { scrubbing = false; scrubTo = null; }
  }
  sl.addEventListener('input', function () {
    if (mode !== 'read' || !active || busy) return;
    scrubTo = Math.max(1, Math.min(active.maxL, +sl.value)); lab.textContent = active.label();
    if (!scrubbing) pump();
  });
  function ui() {
    var reading = mode === 'read';
    lab.textContent = reading && active ? active.label() : D.name;
    bp.hidden = bn.hidden = bv.hidden = !reading;
    bp.disabled = !reading || busy; bn.disabled = !reading || (active && active.atEnd());
    bo.textContent = reading ? D.close : D.open;
    host.classList.toggle('is-open', reading); cv.style.touchAction = reading ? 'none' : 'pan-y';
    if (hint) hint.textContent = reading ? D.hintRead : D.hintStack;
    sl.hidden = !reading; if (reading && active) { sl.max = active.maxL; if (document.activeElement !== sl) sl.value = active.L(); }
  }
  bp.addEventListener('click', function () { step(-1); });
  bn.addEventListener('click', function () { step(1); });
  bo.addEventListener('click', function () { if (mode === 'stack') toRead(); else closeRead(); });
  bv.addEventListener('click', function () { if (mode === 'read') tween({ az: 0, el: EL_READ, zoom: 1, px: 0, pz: 0 }, 700, function () { host.classList.remove('is-zoom'); }); });
  addEventListener('keydown', function (e) {
    if (mode !== 'read') { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toRead(); } return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'Escape') closeRead();
  });
  function resize() {
    var w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (!tweens.length) S.dist = distFor(mode);
    dirty = true;
  }
  new ResizeObserver(resize).observe(host);

  /* ---------- ciclo ---------- */
  var last = performance.now();
  var lightK = 0;
  requestAnimationFrame(function frame(now) {
    var dt = Math.min(0.04, (now - last) / 1000); last = now;
    // da aperto la luce cala (somma sotto 1) e il riflesso quasi sparisce: i colori chiari delle pagine non si bruciano in bianco
    var lt = mode === 'read' ? 1 : 0;
    if (Math.abs(lt - lightK) > 0.002) {
      lightK += (lt - lightK) * Math.min(1, dt * 5);
      hemi.intensity = 0.55 + 0.02 * lightK; sun.intensity = 0.5 - 0.11 * lightK;
      gloss.intensity = 0.32 - 0.27 * lightK; fill.intensity = 0.12 - 0.04 * lightK; dirty = true;
    }
    if (tweens.length) { tweens = tweens.filter(function (f) { return !f(now); }); dirty = true; }
    if (libro.flip && libro.flip.anim) { libro.flip.anim(now); dirty = true; }
    // obiettivi della flessione: aperto sul tavolo il brossurato non sta mai del tutto piatto; chiuso si piega se lo si muove
    var fx = libro.flex;
    if (mode === 'read') {
      var rest = 0.028, end = libro.L() > libro.NL; fx.r.t = end ? 0 : rest; fx.l.t = end ? 0 : rest;
      var lf2 = libro.flip;

    }
    else {
      var bend = Math.max(-0.09, Math.min(0.09, -vel.pitch * 2.2 + Math.abs(vel.yaw) * 0.9));
      fx.r.t = 0.004 + bend; fx.l.t = 0;
      if (intro) {                                       // apertura della pagina: il brossurato si flette ad arco e torna, come il libro di ss16studio
        var it2 = Math.max(0, (now - intro.t0) / 1000);
        if (it2 >= intro.K[intro.K.length - 1][0]) { intro = null; idle = now; }
        else {
          var K = intro.K, a = K[0], b = K[1];
          for (var ki = 0; ki < K.length - 1; ki++) if (it2 >= K[ki][0] && it2 < K[ki + 1][0]) { a = K[ki]; b = K[ki + 1]; }
          var u = (it2 - a[0]) / (b[0] - a[0]), e2 = 0.5 - 0.5 * Math.cos(Math.PI * u);
          fx.r.t = a[1] + (b[1] - a[1]) * e2;
          var w = Math.min(1, it2 / 2.6), ew = 1 - Math.pow(1 - w, 3);
          S.yaw = intro.y0 + (0.75 - intro.y0) * ew; S.pitch = intro.p0 + (0.42 - intro.p0) * ew; S.dist = intro.d0 + (distFor('stack') - intro.d0) * ew;
        }
      }
    }
    if (libro.stepFlex(dt)) dirty = true;
    if (!drag && !tweens.length && mode !== 'read') {
      vel.yaw *= 0.92; vel.pitch *= 0.92;
      S.yaw += vel.yaw; S.pitch = Math.max(-1.35, Math.min(1.45, S.pitch + vel.pitch));
      if (!still && now - idle > 2500) S.yaw += 0.0018;
      dirty = true;
    }
    if (dirty) { place(); renderer.render(scene, camera); dirty = false; }
    requestAnimationFrame(frame);
  });
  resize(); S.dist = distFor('stack'); place(); ui();
  // la motion d'apertura: tempi in secondi e quanto si alza il taglio esterno (dm): su, giù, ancora su, poi la molla lo lascia andare
  var intro = null;
  function startIntro() {
    if (still || mode !== 'stack') return;
    intro = { t0: performance.now() + 250, y0: -0.35, p0: 0.12, d0: distFor('stack') * 0.92,
      K: [[0, 0], [0.55, 0.26], [1.15, -0.11], [1.7, 0.12], [2.2, -0.03], [2.6, 0.004]] };
    S.yaw = intro.y0; S.pitch = intro.p0; S.dist = intro.d0; dirty = true;
  }
  startIntro();
  window.__libro = { intro: startIntro, S: S, b: libro, read: toRead, close: closeRead, turn: step, mode: function () { return mode; }, state: function () { return { mode: mode, L: libro.L(), busy: busy, flex: libro.flex }; } };
})();
