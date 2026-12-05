import { getPlants } from "./api.js";
import { afichPlants, ajouterPlants, filterPlants } from "./crud.js";
import { afficherMeteo, recherchVille } from "./meteo.js";
import { getMeteo } from "./meteoAPI.js";
import { confirmDelete, detectEvent, hideModal, nbrReference, openModal, quantiteTotal, valeurFinanciere } from "./ui.js";

const etat = {
    idModifier: null,
    idSuprime: null,
}

const plants = await getPlants();
let copyPlants = [...plants];
afichPlants(copyPlants)

filterPlants(copyPlants)
hideModal();
openModal();
nbrReference(copyPlants);
quantiteTotal(copyPlants);
valeurFinanciere(copyPlants);
ajouterPlants(copyPlants, etat);
detectEvent(copyPlants, etat);
confirmDelete(copyPlants, etat);

recherchVille();
const lastCity = localStorage.getItem("lastCity");
if (lastCity) {
    const cherch = document.getElementById("cherch");
    cherch.value = lastCity;
    const meteo = await getMeteo(lastCity);
    if (meteo) afficherMeteo(meteo);
}