"use strict";

// compte le nombre de succès débloqués
function nbSuccesDebloques() {
    let n = 0;
    for (let i = 0; i < listeSucces.length; i++) {
        if (listeSucces[i].debloque) {
            n = n + 1;
        }
    }
    return n;
}

// affiche la liste des succès et le compteur
function afficherSucces() {
    let bloc = document.getElementById("listeSucces");
    bloc.innerHTML = "";

    for (let i = 0; i < listeSucces.length; i++) {
        let s = listeSucces[i];
        let div = document.createElement("div");
        div.className = s.debloque ? "succes-item debloque" : "succes-item";

        let titre = document.createElement("strong");
        titre.textContent = s.nom;

        let desc = document.createElement("div");
        desc.textContent = s.desc;

        div.appendChild(titre);
        div.appendChild(desc);
        bloc.appendChild(div);
    }

    document.getElementById("compteurSucces").textContent = nbSuccesDebloques() + "/" + listeSucces.length;
}

// vérifie et débloque les nouveaux succès
function verifierSucces() {
    let changement = false;
    for (let i = 0; i < listeSucces.length; i++) {
        if (!listeSucces[i].debloque && listeSucces[i].test()) {
            listeSucces[i].debloque = true;
            changement = true;
        }
    }

    if (changement) {
        afficherSucces();
        majAffichage();
    }
}
