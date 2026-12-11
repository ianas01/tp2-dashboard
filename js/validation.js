const form = document.querySelector("form");
const nom = document.querySelector("#nom");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmation-password");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function afficherErreur(champ, message) {
    let span = champ.nextElementSibling;
    if (!span || !span.classList.contains("erreur")) {
        span = document.createElement("span");
        span.className = "erreur";
        champ.insertAdjacentElement("afterend", span);
    }
    span.textContent = message;
    champ.setAttribute("aria-invalid", message ? "true" : "false");
}

function verifierChamp(champ) {
    const val = champ.value.trim();

    if (val === "") {
        afficherErreur(champ, "Ce champ est obligatoire.");
        return false;
    }

    if (champ === nom && val.length < 2) {
        afficherErreur(champ, "Le nom doit contenir au moins 2 caractères.");
        return false;
    }

    if (champ === email && !regexEmail.test(val)) {
        afficherErreur(champ, "Adresse email invalide.");
        return false;
    }

    if (champ === password && val.length < 6) {
        afficherErreur(champ, "6 caractères minimum.");
        return false;
    }

    if (champ === confirmPassword && password && val !== password.value.trim()) {
        afficherErreur(champ, "Les mots de passe ne correspondent pas.");
        return false;
    }

    afficherErreur(champ, "");
    return true;
}

if (form) {
    const champs = [nom, email, password, confirmPassword].filter(Boolean);

    champs.forEach((champ) => {
        champ.addEventListener("blur", () => {
            verifierChamp(champ);
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let ok = true;
        for (const champ of champs) {
            if (!verifierChamp(champ)) {
                ok = false;
            }
        }

        if (ok) {
            window.location.href = "dashboard.html";
        }
    });
}