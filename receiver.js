
const mailboxButton = document.getElementById("openMailbox");
const envelopeContainer = document.getElementById("envelope-container");
const letterOverlay = document.getElementById("letterOverlay");
const closeLetter = document.getElementById("closeLetter");
const gardenCaption = document.getElementById("gardenCaption");

const envelopeColors = [
    "#e9a4a8",
    "#f3d49b",
    "#d9b5dc",
    "#a9c6a2",
    "#e7b9a0",
    "#f4c5d2",
    "#c5d2e8",
    "#f0d8a9"
];

let mailboxOpened = false;

mailboxButton.addEventListener("click", () => {

    if (mailboxOpened) return;

    mailboxOpened = true;
    mailboxButton.disabled = true;
    gardenCaption.style.opacity = "0";

    const totalEnvelopes = 12;

    for (let i = 0; i < totalEnvelopes; i++) {

        const envelope = document.createElement("div");

        envelope.classList.add("envelope");
        envelope.textContent = "♥";

        envelope.style.background =
            envelopeColors[i % envelopeColors.length];

        envelope.style.setProperty(
            "--move-x",
            `${(Math.random() - 0.5) * 550}px`
        );

        envelope.style.setProperty(
            "--move-y",
            `${150 + Math.random() * 260}px`
        );

        envelope.style.setProperty(
            "--rotation",
            `${Math.random() * 90 - 45}deg`
        );

        envelope.style.animationDelay = `${i * 0.09}s`;

        envelopeContainer.appendChild(envelope);
    }

    // One special envelope stays floating

    setTimeout(() => {

        envelopeContainer.innerHTML = "";

        const specialEnvelope = document.createElement("button");

        specialEnvelope.classList.add(
            "envelope",
            "final-envelope"
        );

        specialEnvelope.innerHTML = "♥";
        specialEnvelope.style.background = "#e9a4a8";
        specialEnvelope.style.left = "50%";
        specialEnvelope.style.top = "62%";
        specialEnvelope.style.border = "1px solid white";

        specialEnvelope.setAttribute(
            "aria-label",
            "Open your letter"
        );

        envelopeContainer.appendChild(specialEnvelope);

        specialEnvelope.addEventListener("click", () => {
            letterOverlay.classList.add("show");
        });

    }, 2700);
});

closeLetter.addEventListener("click", () => {
    letterOverlay.classList.remove("show");
});
