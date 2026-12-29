/* SiteSaver Offline Runtime Shim */
(function () {
  if (window.__SITESAVER_SHIM_LOADED__) return;
  window.__SITESAVER_SHIM_LOADED__ = true;

  var scriptEl = document.currentScript || document.querySelector('script[data-sitesaver-shim]');
  var ROOT_PREFIX = (scriptEl && scriptEl.getAttribute('data-sitesaver-prefix')) || '';
  var ORIGIN = "https://kalurghat.vercel.app";
  var MAP = {"https://kalurghat.vercel.app/sitemap.xml":"sitemap.xml","/sitemap.xml":"sitemap.xml","https://kalurghat.vercel.app/robots.txt":"robots.txt","/robots.txt":"robots.txt","https://kalurghat.vercel.app/assets/film-yHUFzm8u.js":"assets/film-yHUFzm8u.js","/assets/film-yHUFzm8u.js":"assets/film-yHUFzm8u.js","https://kalurghat.vercel.app/models/man_a.glb":"models/man_a.glb","/models/man_a.glb":"models/man_a.glb","https://kalurghat.vercel.app/assets/baloo-da-2-bengali-500-normal-Gym2X7oX.woff2":"assets/baloo-da-2-bengali-500-normal-Gym2X7oX.woff2","/assets/baloo-da-2-bengali-500-normal-Gym2X7oX.woff2":"assets/baloo-da-2-bengali-500-normal-Gym2X7oX.woff2","https://kalurghat.vercel.app/assets/baloo-da-2-latin-500-normal-B4-_EhiN.woff2":"assets/baloo-da-2-latin-500-normal-B4-_EhiN.woff2","/assets/baloo-da-2-latin-500-normal-B4-_EhiN.woff2":"assets/baloo-da-2-latin-500-normal-B4-_EhiN.woff2","https://kalurghat.vercel.app/assets/index-gpQ1Lnie.css":"assets/index-gpQ1Lnie.css","/assets/index-gpQ1Lnie.css":"assets/index-gpQ1Lnie.css","https://kalurghat.vercel.app/manifest.webmanifest":"manifest.webmanifest","/manifest.webmanifest":"manifest.webmanifest","https://kalurghat.vercel.app/assets/ground-D2DYtWcV.webp":"assets/ground-D2DYtWcV.webp","/assets/ground-D2DYtWcV.webp":"assets/ground-D2DYtWcV.webp","https://kalurghat.vercel.app/cover.webp":"cover.webp","/cover.webp":"cover.webp","https://kalurghat.vercel.app/models/hero.glb":"models/hero.glb","/models/hero.glb":"models/hero.glb","https://kalurghat.vercel.app/assets/sky-Dk0VT0tW.webp":"assets/sky-Dk0VT0tW.webp","/assets/sky-Dk0VT0tW.webp":"assets/sky-Dk0VT0tW.webp","https://kalurghat.vercel.app/maker.webp":"maker.webp","/maker.webp":"maker.webp","https://kalurghat.vercel.app/assets/asphalt-CU5pc3L6.webp":"assets/asphalt-CU5pc3L6.webp","/assets/asphalt-CU5pc3L6.webp":"assets/asphalt-CU5pc3L6.webp","https://kalurghat.vercel.app/models/man_b.glb":"models/man_b.glb","/models/man_b.glb":"models/man_b.glb","https://kalurghat.vercel.app/models/man_c.glb":"models/man_c.glb","/models/man_c.glb":"models/man_c.glb","https://kalurghat.vercel.app/models/labour.glb":"models/labour.glb","/models/labour.glb":"models/labour.glb","https://kalurghat.vercel.app/models/police.glb":"models/police.glb","/models/police.glb":"models/police.glb","https://kalurghat.vercel.app/icon-192.png":"icon-192.png","/icon-192.png":"icon-192.png","https://kalurghat.vercel.app/assets/baloo-da-2-bengali-700-normal-BIKn7vJg.woff2":"assets/baloo-da-2-bengali-700-normal-BIKn7vJg.woff2","/assets/baloo-da-2-bengali-700-normal-BIKn7vJg.woff2":"assets/baloo-da-2-bengali-700-normal-BIKn7vJg.woff2","https://kalurghat.vercel.app/favicon.svg":"favicon.svg","/favicon.svg":"favicon.svg","https://kalurghat.vercel.app/models/man_d.glb":"models/man_d.glb","/models/man_d.glb":"models/man_d.glb","https://kalurghat.vercel.app/assets/kalurghat-BfL_aRQw.js":"assets/kalurghat-BfL_aRQw.js","/assets/kalurghat-BfL_aRQw.js":"assets/kalurghat-BfL_aRQw.js","https://kalurghat.vercel.app/_vercel/insights/script.js":"vercel/insights/script.js","/_vercel/insights/script.js":"vercel/insights/script.js","https://kalurghat.vercel.app/assets/baloo-da-2-bengali-800-normal-Brbwe3LM.woff2":"assets/baloo-da-2-bengali-800-normal-Brbwe3LM.woff2","/assets/baloo-da-2-bengali-800-normal-Brbwe3LM.woff2":"assets/baloo-da-2-bengali-800-normal-Brbwe3LM.woff2","https://kalurghat.vercel.app/assets/index-CXlRvEYw.js":"assets/index-CXlRvEYw.js","/assets/index-CXlRvEYw.js":"assets/index-CXlRvEYw.js","https://kalurghat.vercel.app/assets/rapier_wasm3d_bg-C6GCbKVJ.wasm":"assets/rapier_wasm3d_bg-C6GCbKVJ.wasm","/assets/rapier_wasm3d_bg-C6GCbKVJ.wasm":"assets/rapier_wasm3d_bg-C6GCbKVJ.wasm","https://kalurghat.vercel.app/podium/ride-bike.webp":"podium/ride-bike.webp","/podium/ride-bike.webp":"podium/ride-bike.webp","https://kalurghat.vercel.app/og.jpg":"og.jpg","/og.jpg":"og.jpg","https://kalurghat.vercel.app/podium/ride-police.webp":"podium/ride-police.webp","/podium/ride-police.webp":"podium/ride-police.webp","https://kalurghat.vercel.app/":"index.html","/":"index.html","https://kalurghat.vercel.app/icon-512.png":"icon-512.png","/icon-512.png":"icon-512.png","https://kalurghat.vercel.app/assets/noto-serif-bengali-latin-800-normal-CxwHqeIK.woff2":"assets/noto-serif-bengali-latin-800-normal-CxwHqeIK.woff2","/assets/noto-serif-bengali-latin-800-normal-CxwHqeIK.woff2":"assets/noto-serif-bengali-latin-800-normal-CxwHqeIK.woff2","https://kalurghat.vercel.app/assets/noto-serif-bengali-latin-400-normal-Dq28134V.woff2":"assets/noto-serif-bengali-latin-400-normal-Dq28134V.woff2","/assets/noto-serif-bengali-latin-400-normal-Dq28134V.woff2":"assets/noto-serif-bengali-latin-400-normal-Dq28134V.woff2","https://kalurghat.vercel.app/assets/noto-serif-bengali-bengali-400-normal-BAGxDDHA.woff2":"assets/noto-serif-bengali-bengali-400-normal-BAGxDDHA.woff2","/assets/noto-serif-bengali-bengali-400-normal-BAGxDDHA.woff2":"assets/noto-serif-bengali-bengali-400-normal-BAGxDDHA.woff2","https://kalurghat.vercel.app/assets/ferry-landed-lyS8n4uk.mp3":"assets/ferry-landed-lyS8n4uk.mp3","/assets/ferry-landed-lyS8n4uk.mp3":"assets/ferry-landed-lyS8n4uk.mp3","https://kalurghat.vercel.app/assets/ferry-soon-UcSvowZU.mp3":"assets/ferry-soon-UcSvowZU.mp3","/assets/ferry-soon-UcSvowZU.mp3":"assets/ferry-soon-UcSvowZU.mp3","https://kalurghat.vercel.app/assets/slapped-Bzn4U1B5.mp3":"assets/slapped-Bzn4U1B5.mp3","/assets/slapped-Bzn4U1B5.mp3":"assets/slapped-Bzn4U1B5.mp3","https://kalurghat.vercel.app/shots/bridge.webp":"shots/bridge.webp","/shots/bridge.webp":"shots/bridge.webp","https://kalurghat.vercel.app/shots/bahaddar.webp":"shots/bahaddar.webp","/shots/bahaddar.webp":"shots/bahaddar.webp","https://kalurghat.vercel.app/shots/city.webp":"shots/city.webp","/shots/city.webp":"shots/city.webp","https://kalurghat.vercel.app/shots/terminal.webp":"shots/terminal.webp","/shots/terminal.webp":"shots/terminal.webp","https://kalurghat.vercel.app/shots/complex.webp":"shots/complex.webp","/shots/complex.webp":"shots/complex.webp","https://kalurghat.vercel.app/shots/roof.webp":"shots/roof.webp","/shots/roof.webp":"shots/roof.webp","https://kalurghat.vercel.app/shots/railgate.webp":"shots/railgate.webp","/shots/railgate.webp":"shots/railgate.webp","https://kalurghat.vercel.app/shots/khal.webp":"shots/khal.webp","/shots/khal.webp":"shots/khal.webp","https://kalurghat.vercel.app/shots/toll.webp":"shots/toll.webp","/shots/toll.webp":"shots/toll.webp","https://kalurghat.vercel.app/shots/ferry.webp":"shots/ferry.webp","/shots/ferry.webp":"shots/ferry.webp","https://kalurghat.vercel.app/shots/cng.webp":"shots/cng.webp","/shots/cng.webp":"shots/cng.webp","https://kalurghat.vercel.app/shots/setu.webp":"shots/setu.webp","/shots/setu.webp":"shots/setu.webp","https://kalurghat.vercel.app/shots/char.webp":"shots/char.webp","/shots/char.webp":"shots/char.webp","https://kalurghat.vercel.app/assets/about-DST8NBrY.css":"assets/about-DST8NBrY.css","/assets/about-DST8NBrY.css":"assets/about-DST8NBrY.css","https://kalurghat.vercel.app/models/still.glb":"models/still.glb","/models/still.glb":"models/still.glb","https://kalurghat.vercel.app/shots/voice.webp":"shots/voice.webp","/shots/voice.webp":"shots/voice.webp","https://kalurghat.vercel.app/assets/noto-serif-bengali-bengali-800-normal-CDMys5-I.woff2":"assets/noto-serif-bengali-bengali-800-normal-CDMys5-I.woff2","/assets/noto-serif-bengali-bengali-800-normal-CDMys5-I.woff2":"assets/noto-serif-bengali-bengali-800-normal-CDMys5-I.woff2","https://kalurghat.vercel.app/shots/voice-lesson.mp4":"shots/voice-lesson.mp4","/shots/voice-lesson.mp4":"shots/voice-lesson.mp4","https://kalurghat.vercel.app/shots/bike.webp":"shots/bike.webp","/shots/bike.webp":"shots/bike.webp","https://kalurghat.vercel.app/assets/about-ObMqpPi3.js":"assets/about-ObMqpPi3.js","/assets/about-ObMqpPi3.js":"assets/about-ObMqpPi3.js","https://kalurghat.vercel.app/en/":"en/index-6fd44e4a.html","/en/":"en/index-6fd44e4a.html","https://kalurghat.vercel.app/assets/baloo-da-2-latin-800-normal-d04gjoQj.woff2":"assets/baloo-da-2-latin-800-normal-d04gjoQj.woff2","/assets/baloo-da-2-latin-800-normal-d04gjoQj.woff2":"assets/baloo-da-2-latin-800-normal-d04gjoQj.woff2","https://kalurghat.vercel.app/index.html":"index.html","/index.html":"index.html","https://kalurghat.vercel.app/index.htm":"index.html","/index.htm":"index.html","https://kalurghat.vercel.app/about":"about/index.html","/about":"about/index.html","https://kalurghat.vercel.app/en":"en/index.html","/en":"en/index.html"};

  function lookupLocal(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return rawUrl;
    var trimmed = rawUrl.trim();
    if (
      !trimmed ||
      trimmed.indexOf('data:') === 0 ||
      trimmed.indexOf('blob:') === 0 ||
      trimmed.indexOf('javascript:') === 0 ||
      trimmed.indexOf('mailto:') === 0 ||
      trimmed.indexOf('#') === 0
    ) {
      return rawUrl;
    }

    var noHash = trimmed.split('#')[0];
    if (MAP[noHash]) return ROOT_PREFIX + MAP[noHash];

    try {
      var u = new URL(trimmed, ORIGIN + '/');
      if (MAP[u.href.split('#')[0]]) return ROOT_PREFIX + MAP[u.href.split('#')[0]];
      if (u.origin === ORIGIN) {
        var rel = u.pathname + u.search;
        if (MAP[rel]) return ROOT_PREFIX + MAP[rel];
        if (MAP[u.pathname]) return ROOT_PREFIX + MAP[u.pathname];
        var stripped = u.pathname.replace(/^\/+/, '');
        if (MAP['/' + stripped]) return ROOT_PREFIX + MAP['/' + stripped];
      }
    } catch (e) {}

    return rawUrl;
  }

  window.__SITESAVER_RESOLVE__ = lookupLocal;

  if (typeof window.fetch === 'function') {
    var origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        if (typeof input === 'string') {
          input = lookupLocal(input);
        } else if (input && typeof input.url === 'string') {
          var mapped = lookupLocal(input.url);
          if (mapped !== input.url) {
            input = new Request(mapped, input);
          }
        }
      } catch (e) {}
      return origFetch(input, init);
    };
  }

  if (typeof window.XMLHttpRequest === 'function') {
    var origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      try {
        if (typeof url === 'string') {
          arguments[1] = lookupLocal(url);
        }
      } catch (e) {}
      return origOpen.apply(this, arguments);
    };
  }

  if (typeof window.Audio === 'function') {
    var OrigAudio = window.Audio;
    window.Audio = function (src) {
      return new OrigAudio(src ? lookupLocal(src) : src);
    };
    window.Audio.prototype = OrigAudio.prototype;
  }

  function wrapSrcDescriptor(proto) {
    if (!proto) return;
    var desc = Object.getOwnPropertyDescriptor(proto, 'src');
    if (desc && desc.set && desc.get) {
      Object.defineProperty(proto, 'src', {
        configurable: true,
        enumerable: desc.enumerable,
        get: function () { return desc.get.call(this); },
        set: function (val) { return desc.set.call(this, lookupLocal(val)); }
      });
    }
  }

  wrapSrcDescriptor(HTMLImageElement && HTMLImageElement.prototype);
  wrapSrcDescriptor(HTMLMediaElement && HTMLMediaElement.prototype);
  wrapSrcDescriptor(HTMLScriptElement && HTMLScriptElement.prototype);
})();
