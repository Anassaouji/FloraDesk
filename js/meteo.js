import { getMeteo } from "./meteoAPI.js";
import { getWatering, setWatering } from "./storage.js";
import { validSearch } from "./validation.js";



export function recherchVille() {
    const btnbtnsearch = document.getElementById("btnsearch");
    btnbtnsearch.addEventListener("click", async () => {
        const cherch = document.getElementById("cherch");
        let cherchvalue = validSearch(cherch);
        if (!cherchvalue) return;
        localStorage.setItem("lastCity", cherchvalue);
        const meteo = await getMeteo(cherchvalue);
        if (!meteo) return
        afficherMeteo(meteo);
    })
}

export function conseilTempo(current) {
    const temperature = current.temperature_2m;
    const vitesse = current.wind_speed_10m;
    const precipation = current.precipitation;
    if (precipation > 0) return "Réduisez l'arrosage extérieur";
    else if (temperature >= 30) return "Forte chaleur : surveillez l'hydratation des plantes";
    else if (temperature <= 5) return "Protégez les plantes sensibles au froid";
    else if (vitesse >= 40) return "Protégez les plantes exposées au vent";
    else return "Conditions favorables : maintenez un arrosage adapté aux besoins des plantes";
}


export async function afficherMeteo(meteo) {
    const current = meteo.current;
    const city = meteo.city;
    const villeParent = document.getElementById("parentVille");
    villeParent.innerHTML = `
        <h2 id="city" class="text-center text-xl font-bold"> ${city.name}, ${city.country}</h2>
        <div class="text-center py-4">
            <p id="temperature" class="text-4xl font-bold mt-3">
                ${current.temperature_2m} °C
            </p>
            <p class="text-gray-400 text-sm mt-1">Température actuelle </p>
        </div>
        <div class="grid grid-cols-2 gap-3">
            <div class="bg-[#15383D] rounded-lg p-3 text-center">
                <p class="text-gray-300 text-sm mt-2">Vitesse du vent</p>
                <p id="vitesse" class="font-bold mt-1"> ${current.wind_speed_10m} km/h </p>
            </div>
            <div class="bg-[#15383D] rounded-lg p-3 text-center">
                <p class="text-gray-300 text-sm mt-2">Précipitations </p>
                <p id="precipation" class="font-bold mt-1">${current.precipitation} mm </p>
            </div>
        </div>
        <div class="bg-[#2A835F] rounded-lg p-4">
            <h3 class="font-bold mb-2">Conseil d'entretien </h3>
            <p id="conseil" class="text-sm leading-relaxed">
                ${conseilTempo(current)}
            </p>

        </div>
    `;
}