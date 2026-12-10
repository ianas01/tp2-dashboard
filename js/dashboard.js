const ctxInscriptions = document.querySelector("#graph-inscriptions");

if (ctxInscriptions) {
    new Chart(ctxInscriptions, {
        type: "line",
        data: {
            labels: ["Sept.", "Oct.", "Nov.", "Déc."],
            datasets: [
                {
                    label: "Inscriptions",
                    data: [32, 45, 28, 19]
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
                    data: [54, 42, 28]
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}