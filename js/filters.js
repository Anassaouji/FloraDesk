import { afichPlants } from "./crud.js";


export function filterPlants(plants, etat) {
    const plant = document.getElementById("plant");
    plant.addEventListener("input", () => {
        etat.search = plant.value;
        afichPlants(plants, etat)
    })

    const filter = document.getElementById("filter");
    filter.addEventListener("change", () => {
        etat.filter = filter.value;
        afichPlants(plants, etat)
    })

    const tri = document.getElementById("tri");

    tri.addEventListener("change", () => {
        etat.tri = tri.value;
        afichPlants(plants, etat)
    })
}


export function sorting(plants, etat) {
    if (etat.tri === "a-z") {
        plants.sort((a, b) => a.name.localeCompare(b.name, "fr"));
    }
    else if (etat.tri === "z-a") {
        plants.sort((a, b) => b.name.localeCompare(a.name, "fr"));
    }
    else if (etat.tri === "croissant") {
        plants.sort((a, b) => a.price - b.price);
    }
    else if (etat.tri === "décroissant") {
        plants.sort((a, b) => b.price - a.price);
    }
    else if (etat.tri === "quantite") {
        plants.sort((a, b) => b.quantity - a.quantity);
    }

    return plants;
}