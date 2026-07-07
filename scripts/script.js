import { listeMots, listePhrases } from "./config.js";
import { initAddEventListenerPopup } from "./popup.js";
function afficherProposition(proposition) {
    let zoneProposition = document.querySelector(".zoneProposition");
    if (zoneProposition) {
        zoneProposition.innerText = proposition;
    }
}
function afficherResultat(score, nbTotalMots) {
    let message = `${score} / ${nbTotalMots}`;
    let spanZoneScore = document.querySelector(".zoneScore Span");
    spanZoneScore.innerText = message;
}
function afficherMessageError(message) {
    let spanMessageError = document.getElementById("errorMessage");
    if (!spanMessageError) {
        let popup = document.querySelector(".popup");
        spanMessageError = document.createElement("span");
        spanMessageError.id = "errorMessage";
        if (popup) {
            popup.append(spanMessageError);
        }
    }
    spanMessageError.innerText = message;
}
function gererFormulaire(scoreEmail) {
    const nom = document.querySelector("#nom");
    const email = document.querySelector("#email");
    if (!nom || !email) {
        return;
    }
    try {
        validerNom(nom.value);
        validerEmail(email.value);
        afficherEmail(nom.value, email.value, scoreEmail);
    }
    catch (error) { //type unknown pour error
        if (error instanceof Error) {
            afficherMessageError(error.message);
        }
    }
}
function afficherEmail(nom, email, score) {
    let mailto = `mailto:${email}?subject=Partage du score Azertype&body=Salut, je suis ${nom} et je viens de réaliser le score ${score} sur le site d'Azertype !`;
    location.href = mailto;
}
/**
 *
 * @param nom
 */
function validerNom(nom) {
    if (nom.length < 2) {
        throw new Error(`Le nom est trop court.`);
    }
}
function validerEmail(email) {
    let regExp = new RegExp("[a-z0-9._-]+@[a-z0-9._-]+\\.[a-z0-9._-]+");
    if (!regExp.test(email)) {
        throw new Error(`L'email n'est pas valide.`);
    }
}
export function lancerJeu() {
    initAddEventListenerPopup();
    let score = 0;
    let i = 0;
    let listeProposition = listeMots;
    let btnValiderMot = document.querySelector("#btnValiderMot");
    let inputEcriture = document.querySelector("#inputEcriture");
    afficherProposition(listeProposition[i]);
    if (!btnValiderMot || !inputEcriture) {
        return;
    }
    btnValiderMot.addEventListener("click", () => {
        console.log(inputEcriture.value);
        console.log(listeProposition[i]);
        if (inputEcriture.value === listeProposition[i]) {
            score++;
        }
        i++;
        afficherResultat(score, i);
        inputEcriture.value = '';
        if (listeProposition[i] === undefined) {
            afficherProposition("Fin du jeu !");
            btnValiderMot.disabled = true;
        }
        else {
            afficherProposition(listeProposition[i]);
        }
    });
    let listeBtnRadio = document.querySelectorAll(".zoneOptions input");
    listeBtnRadio.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.value === "1") {
                listeProposition = listeMots;
            }
            else {
                afficherProposition(listeProposition[i]);
                listeProposition = listePhrases;
            }
            afficherProposition(listeProposition[i]);
        });
    });
    let form = document.querySelector("form");
    if (!form) {
        return;
    }
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let scoreEmail = `${score} / ${i}`;
        gererFormulaire(scoreEmail);
    });
    afficherResultat(score, i);
}
// let inputEcriture = document.getElementById("inputEcriture")
// console.log(inputEcriture)
//
// let btnValiderMot = document.getElementById("btnValiderMot")
// console.log(btnValiderMot)
//
// let divZoneProposition = document.querySelector(".zoneProposition")
// console.log(divZoneProposition)
//
// let spanZoneScore = document.querySelector(".zoneScore Span")
// console.log(spanZoneScore)
//
// let listeBtnRadio = document.querySelectorAll(".zoneOptions input")
// console.log(listeBtnRadio)
// for(let i = 0; i < listeBtnRadio.length; i++) {
//     console.log(listeBtnRadio[i])
// }
