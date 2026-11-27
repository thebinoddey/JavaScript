const myForm = document.getElementById("myForm");
const formOutput = document.getElementById("formOutput");

// input
myForm.addEventListener("input", function (event) {
    formOutput.textContent = "Input changed in: " + event.target.id;
    logEvent("Input event: " + event.target.id);
});

// change
myForm.addEventListener("change", function (event) {
    formOutput.textContent = "Change event: " + event.target.value;
    logEvent("Change: " + event.target.id);
});

// focus
myForm.addEventListener("focusin", function (event) {
    logEvent("Focus: " + event.target.id);
});

// blur / focusout
myForm.addEventListener("focusout", function (event) {
    logEvent("Blur: " + event.target.id);
});

// submit
myForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name =
        document.getElementById("nameInput").value;
    const email =
        document.getElementById("emailInput").value;
    formOutput.textContent =
        "Hello " + name + "! Form submitted with " + email;
    logEvent("Form submitted");
});

// reset
myForm.addEventListener("reset", function () {
    formOutput.textContent = "Form reset!";
    logEvent("Form reset");
});