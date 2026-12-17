(function () {
  var body = document.body;
  var btn = document.querySelector(".menu-btn");
  var side = document.getElementById("side-menu");
  var scrim = document.querySelector(".scrim");
  var closeBtn = document.querySelector(".menu-close");
  if (!btn || !side || !scrim) return;

  function setOpen(open) {
    body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    side.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) { (closeBtn || side.querySelector("a")).focus(); } else { btn.focus(); }
  }

  btn.addEventListener("click", function () { setOpen(!body.classList.contains("menu-open")); });
  scrim.addEventListener("click", function () { setOpen(false); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && body.classList.contains("menu-open")) setOpen(false);
  });
})();
