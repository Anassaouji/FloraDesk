import { getPlants } from "./api.js";
import { afichPlants, filterPlants } from "./crud.js";

const plants = await getPlants();
let copyPlants = [...plants];
afichPlants(copyPlants)

filterPlants(copyPlants)
