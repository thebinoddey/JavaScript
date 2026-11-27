const mouseBox = document.getElementById("mouseBox");
const mouseOutput = document.getElementById("mouseOutput");

// click
document.getElementById("clickBtn").addEventListener("click", function () {
    mouseOutput.textContent = "click event triggered!";
    logEvent("Mouse click");
});

// dblclick
document.getElementById("doubleBtn").addEventListener("dblclick", function () {
    mouseOutput.textContent = "dblclick event triggered!";
    logEvent("Mouse double click");
});

// mouseover
mouseBox.addEventListener("mouseover", function () {
    mouseBox.classList.add("highlight");
    mouseOutput.textContent = "mouseover event triggered!";
    logEvent("Mouse over");
});

// mouseout
mouseBox.addEventListener("mouseout", function () {
    mouseBox.classList.remove("highlight");
    mouseOutput.textContent = "mouseout event triggered!";
    logEvent("Mouse out");
});

// mouseenter
mouseBox.addEventListener("mouseenter", function () {
    logEvent("Mouse enter");
});

// mouseleave
mouseBox.addEventListener("mouseleave", function () {
    logEvent("Mouse leave");
});

// mousedown
mouseBox.addEventListener("mousedown", function () {
    mouseOutput.textContent = "mousedown event triggered!";
    logEvent("Mouse down");
});

// mouseup
mouseBox.addEventListener("mouseup", function () {
    mouseOutput.textContent = "mouseup event triggered!";
    logEvent("Mouse up");
});

// contextmenu
mouseBox.addEventListener("contextmenu", function (event) {
    event.preventDefault();
    mouseOutput.textContent = "Right-click detected!";
    logEvent("Context menu prevented");
});

