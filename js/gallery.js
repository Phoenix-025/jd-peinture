(function () {
  var dialog = document.getElementById("lightbox");
  if (!dialog) return;

  var img = dialog.querySelector("img");
  var caption = dialog.querySelector("p");
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  var index = 0;

  function show(next) {
    if (!shots.length) return;
    index = (next + shots.length) % shots.length;
    var source = shots[index].querySelector("img");
    img.src = source.currentSrc || source.src;
    img.alt = source.alt;
    caption.textContent = shots[index].getAttribute("data-caption") || source.alt;
    if (!dialog.open) dialog.showModal();
  }

  shots.forEach(function (shot, shotIndex) {
    shot.addEventListener("click", function () {
      show(shotIndex);
    });
  });

  dialog.querySelector("[data-close]").addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    }
  });
})();
