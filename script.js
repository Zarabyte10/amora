const previewButton = document.getElementById("previewButton");

const letterInput = document.getElementById("letterInput");

const letterPreview = document.getElementById("letterPreview");

const previewText = document.getElementById("previewText");


previewButton.addEventListener("click", function () {

    const letter = letterInput.value.trim();

    if (letter === "") {
        alert("Please write something first ♡");
        return;
    }

    previewText.textContent = letter;

    letterPreview.style.display = "block";

});