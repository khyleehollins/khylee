// Khylee Hollins-Greene | portfolio
// 1) Puts the current year in the footer.
// 2) Click any photo (a button with class "zoom") to see it larger. Press Esc or click Close to leave.

(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var bigImg = document.getElementById('lb-img');
  var caption = document.getElementById('lb-cap');
  var closeBtn = document.getElementById('lb-close');

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button.zoom');
    if (btn) {
      var img = btn.querySelector('img');
      var fig = btn.closest('figure');
      var cap = fig ? fig.querySelector('figcaption') : null;
      bigImg.src = img.getAttribute('src');
      bigImg.alt = img.getAttribute('alt') || '';
      caption.textContent = cap ? cap.textContent : '';
      dialog.showModal();
      return;
    }
    // clicking the dark area around the picture, or the Close button, closes it
    if (e.target === dialog || e.target === closeBtn) dialog.close();
  });
})();
