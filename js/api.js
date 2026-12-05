
export async function getPlants() {
    const divEmpty = document.getElementById("empty");
    try {
        divEmpty.innerHTML = "Chargement ...";
        const res = await fetch("./data/plants.json");
        if (res.status >= 500) throw new Error("Erro Server");
        if (res.status >= 400 && res.status <= 500) throw new Error("Chemin Not Found");
        if (res.status >= 300 && res.status <= 400) throw new Error("Not Found");
        if (!res.ok) throw new Error("Error Data", res.status);
        const data = await res.json();
        const plants = data.plants;
        console.log(plants);
        return plants;

    }
    catch (err) {
        divEmpty.innerHTML = err.message;
    }

}