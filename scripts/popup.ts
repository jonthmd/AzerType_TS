/*********************************************************************************
 *
 * Ce fichier contient toutes les fonctions nécessaires à l'affichage et à la
 * fermeture de la popup de partage.
 *
 *********************************************************************************/


/**
 * Cette fonction affiche la popup pour partager son score.
 */
function afficherPopup(): void {
    let popupBackground = document.querySelector(".popupBackground")! // "!" si élément toujours présent
    // La popup est masquée par défaut (display:none), ajouter la classe "active"
    // va changer son display et la rendre visible.
    popupBackground.classList.add("active")
}

/**
 * Cette fonction cache la popup pour partager son score.
 */
function cacherPopup(): void {
    let popupBackground = document.querySelector(".popupBackground")
    // La popup est masquée par défaut (display:none), supprimer la classe "active"
    // va rétablir cet affichage par défaut.
    if (popupBackground) { // vérification que l'élément existe (safe)
        popupBackground.classList.remove("active")
    }
}


/**
 * Cette fonction initialise les écouteurs d'événements qui concernent
 * l'affichage de la popup.
 */
export function initAddEventListenerPopup(): void {
    // On écoute le click sur le bouton "partager"
    let btnPartage = document.querySelector<HTMLButtonElement>(".zonePartage button") //générique pour avoir accès à "disable" et "value". best move.
    let popupBackground = document.querySelector<HTMLDivElement>(".popupBackground")
    if (btnPartage) { // générique + vérification élément
        btnPartage.addEventListener("click", () => {
            // Quand on a cliqué sur le bouton partagé, on affiche la popup
            afficherPopup()
        })
    }

    if (popupBackground) {
        // On écoute le click sur la div "popupBackground"
        popupBackground.addEventListener("click", (event) => {
            // Si on a cliqué précisément sur la popupBackground
            // (et pas un autre élément qui se trouve dedant)
            if (event.target === popupBackground) {
                // Alors on cache la popup
                cacherPopup()
            }
        })
    }
}