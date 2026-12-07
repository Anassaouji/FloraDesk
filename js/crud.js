import { sorting } from "./filters.js";
import { setPepiniere } from "./storage.js";
import { alerteStock, emptyData, nbrReference, quantiteTotal, valeurFinanciere } from "./ui.js";
import { validImage, validName, validPrice, validQuantite, validSelection } from "./validation.js";




export function afichPlants(plants, etat) {
    const article = document.getElementById('article');
    let sorted = [];
    article.innerHTML = "";
    const nPlanets = plants.filter(plant => {
        let recherche = etat.search.toLowerCase();
        return (plant.name.toLowerCase().includes(recherche) || plant.scientificName.toLowerCase().includes(recherche)) &&
            (etat.filter === "tous" || plant.category === etat.filter)
    })
    sorted = sorting(nPlanets, etat);
    sorted.forEach(plant => {
        const div = afichPlant(plant);
        article.append(div);
    });
    actualiserKPis(plants);
    emptyData(sorted);
}

function afichPlant(plant) {
    const div = document.createElement("div");
    div.classList.add("cardP", "w-[32%]", "rounded-lg", "bg-white", "p-2", "text-nowrap", "max-sm:w-[80%]", "mx-auto")
    div.dataset.id = plant.id;
    div.innerHTML = `<img class="w-[100%] h-[150px] rounded-lg" src="${plant.image}" alt="${plant.name}">
                    <div class="">
                            <div class="flex justify-between items-center">
                            <p>${plant.category}</p>
                            <p class="mt-2">${alerteStock(plant)}</p>
                            </div>
                        <h2 class="font-bold text-lg">${plant.name}</h2>
                        <p>${plant.scientificName}</p>
                        <p>Arrosage : ${plant.watering}</p>
                        <p>Stock : ${plant.quantity}</p>
                        <div class="flex justify-between items-center">
                            <p>Prix : ${plant.price} DH</p>
                            <div>
                                <button class="edit bg-[#092328] text-white p-2 rounded-lg">
                                    <img class="w-[20px] rounded-lg" src="./assets/images/edit.png" alt="edit">
                                </button>
                                <button class="delete bg-[#092328] text-white p-2 rounded-lg">
                                    <img class="w-[20px] rounded-lg" src="./assets/images/delete.png" alt="edit">
                                </button>
                            </div>
                        </div>
                    </div>
                    `
    return div;
}


export function ajouterPlants(plants, state, etat) {
    const name = document.getElementById("name");
    const scientificName = document.getElementById("scientificName");
    const categoryAjout = document.getElementById("categoryAjout");
    const exposition = document.getElementById("exposition");
    const watering = document.getElementById("watering");
    const quantity = document.getElementById("quantity");
    const price = document.getElementById("price");
    const image = document.getElementById("image");

    const modalAjout = document.getElementById("modalAjout");
    const formAjout = document.getElementById("formAjout");

    const errName = document.getElementById("errName");
    const errSciense = document.getElementById("errSciense");
    const errCategory = document.getElementById("errCategory");
    const errExposition = document.getElementById("errExposition");
    const errWatering = document.getElementById("errWatering");
    const errQuantity = document.getElementById("errQuantity");
    const errPrice = document.getElementById("errPrice");
    const errImage = document.getElementById("errImage");

    formAjout.addEventListener("submit", (e) => {
        e.preventDefault();

        let nom = validName(name, errName);
        let namScience = validName(scientificName, errSciense);
        let category = validSelection(categoryAjout, errCategory);
        let exposiotionValid = validSelection(exposition, errExposition);
        let arrosage = validSelection(watering, errWatering);
        let quantite = validQuantite(quantity, errQuantity);
        let prix = validPrice(price, errPrice);
        let img = validImage(image, errImage);

        if (!nom || !namScience || !category || !exposiotionValid || !arrosage || quantite === undefined || prix === undefined || !img) return;

        const plant = {
            id: Date.now().toLocaleString(),
            name: nom,
            scientificName: namScience,
            category: category,
            exposition: exposiotionValid,
            watering: arrosage,
            quantity: quantite,
            price: prix,
            image: img,
        }

        if (state.idModifier !== null) {
            const id = state.idModifier;
            plants[id] = { ...plant, id: plants[id].id };
            setPepiniere("plants", plants);
            state.idModifier = null
        }
        else {
            plants.push(plant);
            setPepiniere("plants", plants);
        }

        afichPlants(plants, etat);
        formAjout.reset();
        modalAjout.classList.add("hidden")
        nbrReference(plants);
        quantiteTotal(plants)
        valeurFinanciere(plants)
        console.log("ajouter avec susses", plants);
    })
}

export function updatPlant(plants, btn) {

    const name = document.getElementById("name");
    const scientificName = document.getElementById("scientificName");
    const categoryAjout = document.getElementById("categoryAjout");
    const exposition = document.getElementById("exposition");
    const watering = document.getElementById("watering");
    const quantity = document.getElementById("quantity");
    const price = document.getElementById("price");
    const image = document.getElementById("image");

    const parent = btn.closest(".cardP");
    const id = parent.dataset.id;
    const index = plants.findIndex(plant => plant.id === id);
    const plant = plants[index];

    name.value = plant.name;
    scientificName.value = plant.scientificName,
        categoryAjout.value = plant.category,
        exposition.value = plant.exposition,
        watering.value = plant.watering,
        quantity.value = plant.quantity,
        price.value = plant.price,
        image.value = plant.image === "assets/images/defaultImage.avif" ? "" : plant.image;

    return index;
}

export function deletePlant(plants, index, etat) {
    if (index < 0 || index >= plants.length) return;
    plants.splice(index, 1);
    setPepiniere("plants", plants);
    actualiserKPis(plants);
    afichPlants(plants, etat)
    const modalDelete = document.getElementById("modalDelete");
    modalDelete.classList.add("hidden");
}

export function actualiserKPis(plants) {
    nbrReference(plants);
    quantiteTotal(plants);
    valeurFinanciere(plants);
}