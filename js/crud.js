const etat = {
    search: "",
    filter: "tous",
    tri: "a-z"
}

export function filterPlants(plants) {
    const plant = document.getElementById("plant");
    plant.addEventListener("input", () => {
        etat.search = plant.value;
        afichPlants(plants)
    })

    const filter = document.getElementById("filter");
    filter.addEventListener("change", () => {
        etat.filter = filter.value;
        
        afichPlants(plants)
    })

    const tri = document.getElementById("tri");

    tri.addEventListener("change", () => {
        etat.tri = tri.value;
        afichPlants(plants)
    })
}



export function afichPlants(plants) {
    const article = document.getElementById('article');
    article.innerHTML = "";
    const nPlanets = plants.filter(plant => {
        return plant.name.toLowerCase().includes(etat.search.toLowerCase()) &&
            (etat.filter === "tous" || plant.category === etat.filter)
    })
    nPlanets.forEach(plant => {
        const div = afichPlant(plant);
        article.append(div);
    });
}

function afichPlant(plant) {
    const div = document.createElement("div");
    div.classList.add("w-[32%]", "rounded-lg", "bg-white", "p-2", "text-nowrap","max-sm:w-[80%]","mx-auto")
    div.innerHTML = `<img class="w-[100%] h-[150px] rounded-lg" src="${plant.image}" alt="${plant.name}">
                    <div class="">
                        <p>${plant.category}</p>
                        <h2 class="font-bold text-lg">${plant.name}</h2>
                        <p>${plant.scientificName}</p>
                        <p>Arrosage : ${plant.watering}</p>
                        <p>Stock : ${plant.quantity}</p>
                        <div class="flex justify-between items-center">
                            <p>Prix : ${plant.price} DH</p>
                            <div>
                                <button class="bg-[#092328] text-white p-2 rounded-lg">
                                    <img class="w-[20px] rounded-lg" src="./assets/images/edit.png" alt="edit">
                                </button>
                                <button class="bg-[#092328] text-white p-2 rounded-lg">
                                    <img class="w-[20px] rounded-lg" src="./assets/images/delete.png" alt="edit">
                                </button>
                            </div>
                        </div>
                    </div>
                    `
    return div;
}


