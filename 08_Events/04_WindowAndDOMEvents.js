// resize
function updateWindowSize() {
    document.getElementById("windowWidth").textContent = window.innerWidth;
    document.getElementById("windowHeight").textContent = window.innerHeight;
}
window.addEventListener("resize", function () {
    updateWindowSize();
    logEvent("Window resized");
});

updateWindowSize();

// scroll
window.addEventListener("scroll", function () {
    document.getElementById("scrollPosition").textContent = Math.round(window.scrollY);
});

// online
window.addEventListener("online", function () {
    document.getElementById("networkStatus").textContent = "Online";
    logEvent("Network online");
});

// offline
window.addEventListener("offline", function () {
    document.getElementById("networkStatus").textContent = "Offline";
    logEvent("Network offline");
});

// initial network status
document.getElementById("networkStatus").textContent =
    navigator.onLine ? "Online" : "Offline";


// ============================================
// 5. DOM EVENTS
// ============================================

// DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("domStatus").textContent = "DOM Loaded Successfully!";
    logEvent("DOMContentLoaded");
});

// visibilitychange
document.addEventListener("visibilitychange", function () {
    const status = document.visibilityState;
    document.getElementById("visibilityStatus").textContent = status;
    logEvent("Visibility changed: " + status);
});

// click event for background color
document.getElementById("colorBtn").addEventListener("click", function () {
    const colors = [
        "#fef3c7",
        "#dbeafe",
        "#dcfce7",
        "#fce7f3"
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.background = randomColor;
    document.getElementById("domOutput").textContent = "Background color changed!";
    logEvent("DOM background updated");
});

// fullscreen
document.getElementById("fullscreenBtn").addEventListener("click", async function () {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        document.getElementById("domOutput").textContent = "Fullscreen unavailable: " + error.message;
    }
});

document.addEventListener("fullscreenchange", function () {
    logEvent(
        document.fullscreenElement ? "Entered fullscreen" : "Exited fullscreen"
    );
});

