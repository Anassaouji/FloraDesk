import { getPlants } from "./api.js";
import { afichPlants, filterPlants } from "./crud.js";

const plants = await getPlants();
afichPlants(plants)

filterPlants(plants)