// Inputs
const inputName = document.getElementById("inputName");
const inputClass = document.getElementById("inputClass");
const inputRoll = document.getElementById("inputRoll");
const inputDob = document.getElementById("inputDob");
const inputBlood = document.getElementById("inputBlood");
const inputPhone = document.getElementById("inputPhone");
const inputAddress = document.getElementById("inputAddress");
const inputPhoto = document.getElementById("inputPhoto");

// Card Elements
const cardName = document.getElementById("cardName");
const cardClass = document.getElementById("cardClass");
const cardRoll = document.getElementById("cardRoll");
const cardDob = document.getElementById("cardDob");
const cardBlood = document.getElementById("cardBlood");
const cardPhone = document.getElementById("cardPhone");
const cardAddress = document.getElementById("cardAddress");
const cardPhoto = document.getElementById("cardPhoto");

// Function - Type karte hi Card me Update hoga
function updateCard() {
    cardName.textContent = inputName.value || "Your Name";
    cardClass.textContent = inputClass.value || "-";
    cardRoll.textContent = inputRoll.value || "-";
    cardDob.textContent = inputDob.value || "-";
    cardBlood.textContent = inputBlood.value || "-";
    cardPhone.textContent = inputPhone.value || "-";
    cardAddress.textContent = inputAddress.value || "-";
}

// Har Input pe Live Update
[inputName, inputClass, inputRoll, inputDob, inputBlood, inputPhone, inputAddress].forEach(input => {
    input.addEventListener("input", updateCard);
});

// Photo Change
inputPhoto.addEventListener("change", function() {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        cardPhoto.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

// Download / Print
function downloadCard() {
    window.print();
}