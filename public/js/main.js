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

// New Year scene on the home page
(function () {
  const SCENE_ENDS = new Date(2027, 1, 1); // hidden from 1 Feb 2027, local time

  if (new Date() >= SCENE_ENDS) {
    document.querySelector(".ny-hero")?.classList.remove("ny-hero");
  }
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
