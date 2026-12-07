
export async function getCity(ville) {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=10&language=fr&format=json`);
    if (!res.ok) throw new Error("impossible de recuperer la ville");
    const data = await res.json();
    if (!data.results?.length) throw new Error("Ville introuvable");
    return data.results[0];

}

export async function getCordonne(latitude, longitude) {
    const API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Impossible de recuperer la meteo");
    const data = await res.json();
    if (!data?.current) throw new Error("Données meteorologiques indisponibles");
    return data.current;
}


export async function getMeteo(ville) {
    const parentVille = document.getElementById("parentVille");
    const btnbtnsearch = document.getElementById("btnsearch");
    try {
        btnbtnsearch.disabled = true;
        btnbtnsearch.textContent = "Chargement";
        btnbtnsearch.classList.add("cursor-not-allowed");
        parentVille.innerHTML = "Chargement";
        const city = await getCity(ville);
        const current = await getCordonne(city.latitude, city.longitude);
        console.log(current);

        return { current, city };
    }
    catch (err) {
        parentVille.textContent = err.message;
    }
    finally {
        btnbtnsearch.disabled = false;
        btnbtnsearch.textContent = "Chercher";
        btnbtnsearch.classList.remove("cursor-not-allowed");
    }

}