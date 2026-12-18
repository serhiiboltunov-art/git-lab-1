const mainTitle = document.getElementById("mainTitle");
const changeTextBtn = document.getElementById("changeTextBtn");

const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const message = document.getElementById("message");
changeTextBtn.addEventListener("click", function() {
    mainTitle.textContent = "Текст успішно змінено!";
    mainTitle.style.color = "purple";
    mainTitle.style.fontSize = "30px";
});
greetBtn.addEventListener("click", function() {
const name = nameInput.value.trim();

if (name === "") {
    message.textContent = "Будь ласка, введіть своє ім'я!";
    message.style.color = "red";
} else {
    message.textContent = "Привіт, " + name + "!";
    message.style.color = "green";
}
});
clearBtn.addEventListener("click", function() {
    nameInput.value = "";
    message.textContent = "";
});