const btnTheme = document.querySelector("#changer-theme");
const cleTheme = "tp2-theme";

function appliquerTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    if (btnTheme) {
        btnTheme.textContent = theme === "dark" ? "Thème clair" : "Thème sombre";
    }
}

const themeSauvegarde = localStorage.getItem(cleTheme) || "light";
appliquerTheme(themeSauvegarde);

if (btnTheme) {
    btnTheme.addEventListener("click", () => {
        const nouveauTheme = document.body.classList.contains("dark") ? "light" : "dark";
        localStorage.setItem(cleTheme, nouveauTheme);
        appliquerTheme(nouveauTheme);
    });
}

const ctxInscriptions = document.querySelector("#graph-inscriptions");

if (ctxInscriptions) {
    new Chart(ctxInscriptions, {
        type: "line",
        data: {
            labels: ["Sept.", "Oct.", "Nov.", "Déc."],
            datasets: [
                {
                    label: "Inscriptions",
                    data: [32, 45, 28, 19],
                    borderColor: "#1d4ed8",
                    backgroundColor: "rgba(29, 78, 216, 0.15)",
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

const ctxFilieres = document.querySelector("#graph-filieres");

if (ctxFilieres) {
    new Chart(ctxFilieres, {
        type: "doughnut",
        data: {
            labels: ["DMN", "Génie Informatique", "Réseaux"],
            datasets: [
                {
                    label: "Répartition par filière",
                    data: [54, 42, 28],
                    backgroundColor: ["#1d4ed8", "#10b981", "#f59e0b"]
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}