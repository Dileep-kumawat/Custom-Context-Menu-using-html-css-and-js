let context = document.querySelector("#Context");
let menu = document.querySelector("#menu");
document.addEventListener("contextmenu", function (event) {
    event.preventDefault();
    context.style.display = "block";
    menu.style.top = event.clientY + "px";
    menu.style.left = event.clientX + "px";
});
context.addEventListener("click", () => {
    context.style.display = "none";
});
menu.addEventListener("click", (e) => {
    e.stopPropagation();
});