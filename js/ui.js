import { deletePlant, updatPlant } from "./crud.js";

export function hideModal(etat) {
    const modalAjout = document.getElementById("modalAjout");
    modalAjout.addEventListener("click", (e) => {
        const closeModal = e.target.closest("#closeModal");
        const annulerAjout = e.target.closest("#annulerAjout");
        const btn = closeModal || annulerAjout;
        if (btn) {
            modalAjout.classList.add("hidden");
            resetModal();
            etat.idModifier = null;
        }
    })
}

export function openModal() {
    const modalAjout = document.getElementById("modalAjout");
    const btnAjout = document.getElementById("btnAjout");
    btnAjout.addEventListener("click", () => {
        modalAjout.classList.remove("hidden");
        const titreModal = document.getElementById("titreModal");
        const addPlant = document.getElementById("addPlant");
        titreModal.textContent = "Ajouter une plante";
        addPlant.textContent = "Ajouter la plante";


    })
}

export function nbrReference(plants) {
    const totalReferences = document.getElementById("totalReferences");
    const nplants = plants.filter(plant => plant.quantity > 0);
    totalReferences.textContent = nplants.length;
}

export function quantiteTotal(plants) {
    const totalQuantity = document.getElementById("totalQuantity");
    const total = plants.reduce((sum, val) => {
        return sum + val.quantity;
    }, 0);
    totalQuantity.textContent = `${total} UNITE`;
}

export function valeurFinanciere(plants) {
    const totalValue = document.getElementById("totalValue");
    const total = plants.reduce((sum, val) => {
        return sum + (val.quantity * val.price);
    }, 0);
    totalValue.textContent = `${total} DH`;

}


export function resetModal() {
    const form = document.getElementById("formAjout");
    const errName = document.getElementById("errName");
    const errSciense = document.getElementById("errSciense");
    const errCategory = document.getElementById("errCategory");
    const errExposition = document.getElementById("errExposition");
    const errWatering = document.getElementById("errWatering");
    const errQuantity = document.getElementById("errQuantity");
    const errPrice = document.getElementById("errPrice");
    const errImage = document.getElementById("errImage");

    errName.textContent = "";
    errSciense.textContent = "";
    errCategory.textContent = "";
    errExposition.textContent = "";
    errWatering.textContent = "";
    errQuantity.textContent = "";
    errPrice.textContent = "";
    errImage.textContent = "";
    form.reset();
}

export function alerteStock(plant) {
    if (plant.quantity <= 5) {
        return `<span class="text-red-600 bg-red-300 rounded-[10px] p-1">Stock critique</span>`
    }
    else {
        return `<span class=""></span>`
    }
}

export function detectEvent(plants, etat) {
    const article = document.getElementById("article");
    article.addEventListener("click", (e) => {
        const update = e.target.closest(".edit");
        const delet = e.target.closest(".delete");
        if (update) {
            const modalAjout = document.getElementById("modalAjout");
            const titreModal = document.getElementById("titreModal");
            const addPlant = document.getElementById("addPlant");
            modalAjout.classList.remove("hidden");
            titreModal.textContent = "Modifier une plante";
            addPlant.textContent = "Modifier la plante";
            etat.idModifier = updatPlant(plants, update);
        }
        if (delet) {
            const modalDelete = document.getElementById("modalDelete");
            modalDelete.classList.remove("hidden");
            const id = delet.closest(".cardP").dataset.id;
            const index = plants.findIndex(plant => plant.id === id);
            etat.idSuprime = index;

        }
    })
}

export function confirmDelete(plants, etat, etatFiltrage) {
    const modalDelete = document.getElementById("modalDelete");
    modalDelete.addEventListener("click", (e) => {
        const anulle = e.target.closest("#annulerDelete");
        const confirmerDelete = e.target.closest("#confirmerDelete");
        if (anulle) {
            modalDelete.classList.add("hidden");
            etat.idSuprime = null;
        }
        if (confirmerDelete && etat.idSuprime !== null) {
            deletePlant(plants, etat.idSuprime, etatFiltrage);
            etat.idSuprime = null;
        }
    })
}

export function emptyData(data) {
    if (data.length === 0) {
        const article = document.getElementById("article");
        article.innerHTML = `
        <div class="flex items-center justify-center bg-white border border-white w-full h-[360px] rounded-lg">
            <p class="font-bold">Aucune Plant Trouve</p>
        </div>`
    }
}