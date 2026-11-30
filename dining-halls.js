// Mohamed's Java Script Page
const accordions = document.querySelectorAll(".accordion");

accordions.forEach(button => {
    button.addEventListener("click", () => {

        const panel = button.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
            button.innerHTML = button.innerHTML.replace("▼", "▶");
        } else {
            panel.style.display = "block";
            button.innerHTML = button.innerHTML.replace("▶", "▼");
        }
    });
});