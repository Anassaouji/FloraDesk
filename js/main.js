import { getPlants } from "./api.js";
import { afichPlants, ajouterPlants, filterPlants } from "./crud.js";
import { hideModal, nbrReference, openModal, quantiteTotal, valeurFinanciere } from "./ui.js";

const plants = await getPlants();
let copyPlants = [...plants];
afichPlants(copyPlants)

filterPlants(copyPlants)
hideModal();
openModal();
nbrReference(copyPlants);
quantiteTotal(copyPlants);
valeurFinanciere(copyPlants);
ajouterPlants(copyPlants);