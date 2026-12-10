const form = document.querySelector("#connexion, #inscription");
const nom = document.getElementById("nom");
const email = document.getElementById("email");
const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const motDePasse = document.getElementById("password");
const confirmationPassword = document.getElementById("confirmation-password");


function verifier(champ, message) {
document.querySelector(`#err-${champ.id}`).textContent = message;
champ.setAttribute("aria-invalid", message ? "true" : "false");
return message === "";
}

if(form){
form.addEventListener("submit", (event) => {
    event.preventDefault();
    let estValide = true;
   if (nom) {
            if (nom.value.trim().length < 2) {
                verifier(nom, "Le nom doit contenir au moins 2 caractères");
                estValide = false;
            } else {
                verifier(nom, "");
            }
        }

    if (email) {
            if (regex.test(email.value.trim())) {
                verifier(email, "");
            } else {
                verifier(email, "Adresse e-mail invalide");
                estValide = false;
            }
        }

    if(motDePasse){
        if(motDePasse.value.length < 8 || !/\d/.test(motDePasse.value)){
            verifier(motDePasse, "8 caractères minimum, dont un chiffre");
            estValide = false;
        }
        else{
            verifier(motDePasse, "");
        }
    }    

    if(confirmationPassword){
        if(confirmationPassword.value !== motDePasse.value){
            verifier(confirmationPassword, "Les mots de passe ne correspondent pas" );
            estValide = false;
        } 
        else{
            verifier(confirmationPassword, "");
        }
    }
if(estValide){
       window.location.href = "dashboard.html"
}
})


}
