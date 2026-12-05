export function setPepiniere(key, plants) {
    localStorage.setItem(key, JSON.stringify(plants));
}

export function getPepiniere(key) {
    const plants = JSON.parse(localStorage.getItem(key));
    return plants;
}