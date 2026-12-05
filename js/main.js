import { getPlants } from "./api.js";
import { afichPlants, ajouterPlants } from "./crud.js";
import { filterPlants } from "./filters.js";
import { afficherMeteo, recherchVille } from "./meteo.js";
import { getMeteo } from "./meteoAPI.js";
import { getPepiniere } from "./storage.js";
import { confirmDelete, detectEvent, hideModal, openModal } from "./ui.js";

const etat = {
    idModifier: null,
    idSuprime: null,
}

const etatFiltrage = {
    search: "",
    filter: "tous",
    tri: "a-z"
}

const plants = getPepiniere("plants") ?? await getPlants();
let copyPlants = [...plants];
afichPlants(copyPlants, etatFiltrage)
filterPlants(copyPlants, etatFiltrage)

hideModal(etat);
openModal();
ajouterPlants(copyPlants, etat,etatFiltrage);
detectEvent(copyPlants, etat);
confirmDelete(copyPlants, etat,etatFiltrage);

recherchVille();
const lastCity = localStorage.getItem("lastCity");
if (lastCity) {
    const cherch = document.getElementById("cherch");
    cherch.value = lastCity;
    const meteo = await getMeteo(lastCity);
    if (meteo) afficherMeteo(meteo);
}