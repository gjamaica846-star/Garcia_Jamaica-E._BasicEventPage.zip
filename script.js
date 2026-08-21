const nameInput = document.getElementById("nameInput");
const greetingButton = document.getElementById("greetingButton");
const backgroundButton = document.getElementById("backgroundButton");
const resetButton = document.getElementById("resetButton");
const messageArea = document.getElementById("messageArea");

greetingButton.addEventListener("click", function () {
    const name = nameInput.value.trim();

    if (name === "") {
        messageArea.textContent = "Please enter your name.";
    } else {
        messageArea.textContent =
            "Hello, " + name + "! Welcome to my webpage!";
    }
});

backgroundButton.addEventListener("click", function () {
    document.body.style.backgroundColor = "lightblue";
});

resetButton.addEventListener("click", function () {
    nameInput.value = "";
    messageArea.textContent = "";
    document.body.style.backgroundColor = "";
});