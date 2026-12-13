(() => {
  const toggleButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navegacao-principal");

  if (!toggleButton || !nav) {
    return;
  }

  const navLinks = nav.querySelectorAll("a");

  function setMenuState(isOpen) {
    toggleButton.setAttribute("aria-expanded", String(isOpen));
    toggleButton.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
    nav.classList.toggle("is-open", isOpen);
  }

  toggleButton.addEventListener("click", () => {
    const isOpen = toggleButton.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenuState(false);
      toggleButton.focus();
    }
  });
})();
