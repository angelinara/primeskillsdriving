// prompt to specify location on contact page
function showOtherLocation() {
  const select = document.getElementById("location");
  const otherBox = document.getElementById("otherLocationBox");
  const otherInput = document.getElementById("otherLocation");

  if (select.value === "Other") {
    otherBox.style.display = "block";
    otherInput.required = true;
  } else {
    otherBox.style.display = "none";
    otherInput.required = false;
    otherInput.value = "";
  }
}

// Christmas promo banner (lives in header.html, which is fetched after this runs)
(function () {
  const PROMO_ENDS = new Date(2026, 11, 31); // hidden from 31 Dec 2026, local time

  if (new Date() >= PROMO_ENDS) {
    document.documentElement.classList.add("promo-hidden");
    return;
  }

  document.addEventListener("click", (event) => {
    const code = event.target.closest(".promo-code");
    if (!code) return;
    const original = code.dataset.code;
    const done = () => {
      code.textContent = "Copied!";
      setTimeout(() => (code.textContent = original), 1500);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(original).then(done, () => {});
    }
  });
})();

// Copyright year (lives in footer.html, which is fetched separately; scripts
// inside fetched HTML don't run, so fill it in here once the footer arrives)
(function () {
  const footer = document.getElementById("footer");
  if (!footer) return;

  const setYear = () => {
    const year = document.getElementById("year");
    if (!year) return false;
    year.textContent = new Date().getFullYear();
    return true;
  };

  if (setYear()) return;
  const observer = new MutationObserver(() => {
    if (setYear()) observer.disconnect();
  });
  observer.observe(footer, { childList: true });
})();
