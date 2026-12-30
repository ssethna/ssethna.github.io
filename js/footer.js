(() => {
    const slot = document.getElementById("footer-slot");
    if (!slot) return;

    const year = Math.max(2024, new Date().getFullYear());
    const footer = document.createElement("footer");
    footer.id = "main-footer";

    const container = document.createElement("div");
    container.className = "container";

    const text = document.createElement("p");
    text.textContent = `\u00a9 ${year} - ssethna`;

    container.appendChild(text);
    footer.appendChild(container);
    slot.replaceWith(footer);
})();

