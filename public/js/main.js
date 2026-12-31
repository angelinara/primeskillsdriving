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

// Google Ads enquiries: ad clicks arrive with an ID in the address. Pass a plain
// marker along our own links (no cookies or storage) and add it to the contact
// form, so the enquiry email says the visitor came from an ad.
(function () {
  const params = new window.URL(location.href).searchParams;
  const fromAd =
    params.get("from") === "google-ads" ||
    ["gclid", "gbraid", "wbraid"].some((id) => params.has(id));
  if (!fromAd) return;

  const form = document.querySelector(".contact-us form");
  if (form) {
    const field = document.createElement("input");
    field.type = "hidden";
    field.name = "cameFrom";
    field.value = "Google Ads";
    form.append(field);
  }

  const markLink = (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    const url = new window.URL(link.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) {
      return;
    }
    url.searchParams.set("from", "google-ads");
    link.href = url.href;
  };
  document.addEventListener("click", markLink, true);
  document.addEventListener("auxclick", markLink, true); // middle-click
})();
