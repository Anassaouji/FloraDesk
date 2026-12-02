
export function hideModal() {
    const modalAjout = document.getElementById("modalAjout");
    modalAjout.addEventListener("click", (e) => {
        const closeModal = e.target.closest("#closeModal");
        const annulerAjout = e.target.closest("#annulerAjout");
        const btn = closeModal || annulerAjout;
        if (btn) {
            modalAjout.classList.add("hidden");
            resetModal();
        }
    })
}

export function openModal() {
    const modalAjout = document.getElementById("modalAjout");
    const btnAjout = document.getElementById("btnAjout");
    btnAjout.addEventListener("click", () => {
        modalAjout.classList.remove("hidden");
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

    errName.textContent = "";
    errSciense.textContent = "";
    errCategory.textContent = "";
    errExposition.textContent = "";
    errWatering.textContent = "";
    errQuantity.textContent = "";
    errPrice.textContent = "";
    form.reset();
}

