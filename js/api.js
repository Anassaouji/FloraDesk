
export async function getPlants() {
    try{
        const res = await fetch("./data/plants.json");
        if(!res.ok) throw new Error("Error de", res.status);
        const data = await res.json();
        const plants = data.plants;
        console.log(plants);
        return plants;
        
    }
    catch(err){
        console.log(err);
    }

}