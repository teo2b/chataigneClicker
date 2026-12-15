"use strict";

// récupère et affiche le top 5 des joueurs
function chargerClassement() {
    fetch("classement.php")
        .then(function (res) {
            return res.json();
        })
        .then(function (top) {
            let liste = document.getElementById("listeClassement");
            liste.innerHTML = "";

            if (!top || top.length === 0) {
                liste.textContent = "Aucun joueur pour le moment.";
                return;
            }

            for (let i = 0; i < top.length; i++) {
                let joueur = top[i];
                let div = document.createElement("div");
                div.className = "classement-ligne";

                let gauche = document.createElement("span");
                gauche.textContent = (i + 1) + ". " + joueur.pseudo;

                let droite = document.createElement("strong");
                droite.textContent = formater(joueur.total) + " châtaignes";

                div.appendChild(gauche);
                div.appendChild(droite);
                liste.appendChild(div);
            }
        });
}
