document.addEventListener("DOMContentLoaded", () => {
  const navTriggers = document.querySelectorAll(".nav-item, .nav-center-slot");
  const pages = document.querySelectorAll(".app-page");
  const navWrapper = document.querySelector(".nav-wrapper");

  function switchTab(targetPageId) {
    // 1. Highlight matching nav button
    navTriggers.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("data-page") === targetPageId);
    });

    // 2. Display matching page section
    pages.forEach((page) => {
      page.classList.toggle("active", page.id === targetPageId);
    });

    // 3. Save current tab so refresh keeps you on the same screen
    localStorage.setItem("activeTab", targetPageId);

    // 4. Reset scroll to top
    window.scrollTo(0, 0);
  }

  // Attach click handlers to all 5 nav buttons
  navTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetPageId = trigger.getAttribute("data-page");
      switchTab(targetPageId);
    });
  });

  // Restore last active tab on page reload (defaults to me-page)
  const savedTab = localStorage.getItem("activeTab") || "me-page";
  if (document.getElementById(savedTab)) {
    switchTab(savedTab);
  }

  // Optional helper functions you can call anywhere in your app:
  // window.toggleNavBar(false) -> hides navbar on inner sub-screens
  // window.toggleNavBar(true)  -> shows navbar again
  window.toggleNavBar = (show) => {
    navWrapper.style.display = show ? "block" : "none";
  };
});