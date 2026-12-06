const email = document.getElementById("email");

function verifier(champ, message) {
document.querySelector(`#err-${champ.id}`).textContent = message;
champ.setAttribute("aria-invalid", message ? "true" : "false");
return message === "";
}

const form = document.getElementById("connexion");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    if(email.value.trim().length < 2){
        verifier(email, "Le nom doit contenir au moins 2 caractères");
    } else{
        verifier(email, "");
    }
    
})