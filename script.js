// enerji.feridun.info — share row (X / WhatsApp / copy link).
// Plain links only: no third-party scripts, cookies or tracking.

(function () {
  var article = document.querySelector("article.post");
  var hero = document.querySelector(".hero");
  var main = document.querySelector("main");
  if (!main) return;

  var h = document.querySelector("h1");
  var title = h ? h.textContent.trim() : document.title;
  var url = location.href.split("#")[0].replace(/index\.html$/, "");

  var row = document.createElement("div");
  row.className = "share-row" + (article ? "" : " share-row-home");
  row.innerHTML =
    '<span class="share-label">Paylaş:</span>' +
    '<a class="share-btn share-x" target="_blank" rel="noopener" aria-label="X\'te paylaş">𝕏</a>' +
    '<a class="share-btn share-wa" target="_blank" rel="noopener">WhatsApp</a>' +
    '<button type="button" class="share-btn share-copy">Bağlantıyı kopyala</button>';

  row.querySelector(".share-x").href =
    "https://x.com/intent/post?text=" + encodeURIComponent(title) +
    "&url=" + encodeURIComponent(url) + "&hashtags=TokyoEvEnerjisi";
  row.querySelector(".share-wa").href =
    "https://wa.me/?text=" + encodeURIComponent(title + " " + url);

  var copyBtn = row.querySelector(".share-copy");
  copyBtn.addEventListener("click", function () {
    function done() {
      var original = copyBtn.textContent;
      copyBtn.textContent = "Kopyalandı ✓";
      setTimeout(function () { copyBtn.textContent = original; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta);
      ta.select(); try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      document.body.removeChild(ta); done();
    }
  });

  if (article) {
    article.insertBefore(row, article.querySelector(".back-link"));
  } else {
    main.appendChild(row);
  }
})();
