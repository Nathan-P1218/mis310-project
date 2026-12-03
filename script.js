const button = document.querySelector("#tip-button");
const message = document.querySelector("#tip-message");

button.addEventListener("click", function () {
    message.textContent = "Before visiting a golf course, check if it is public or private and look at tee-time availability on the course's official website.";

    tipButton.textContent = "Tip Shown";
});

