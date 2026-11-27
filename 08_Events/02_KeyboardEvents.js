const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function (event) {
    document.getElementById("keyName").textContent =
        event.key;
    document.getElementById("keyCode").textContent =
        event.code;
    document.getElementById("keyEvent").textContent =
        event.type;
    document.getElementById("shiftStatus").textContent =
        event.shiftKey;
    document.getElementById("ctrlStatus").textContent =
        event.ctrlKey;
    logEvent("Keydown: " + event.key);
});

keyboardInput.addEventListener("keyup", function (event) {
    document.getElementById("keyEvent").textContent =
        event.type;
    logEvent("Keyup: " + event.key);
});
