
export function validName(name, msg) {
    const valid = /^[a-zA-Z]{3,30}(?: [a-zA-Z]{3,30})*$/;
    msg.textContent = "";
    if (name.value.trim() === "") {
        msg.textContent = "vous Povez remplir le champ";
        return;
    }
    if (!valid.test(name.value.trim())) {
        msg.textContent = "le nom est invalid doit etre un nom complet et pas de chifre";
        return;
    }
    return name.value.trim();

}

export function validSelection(select, msg) {
    msg.textContent = "";
    if (select.value === "") {
        msg.textContent = "veuillez selectioner un option";
        return;
    }
    return select.value;
}

export function validQuantite(number, msg) {
    msg.textContent = "";
    if (number.value.trim() === "") {
        msg.textContent = "veuillez remplir le champ";
        return;
    }
    if (!/^\d+(?:\d)?$/.test(Number(number.value.trim()))) {
        msg.textContent = "veuillez entrer un nombre positif pas de vergulle";
        return;
    }
    if (Number(number.value.trim()) < 0) {
        msg.textContent = "veuillez entrer un nombre positive ou null";
        return;
    }
    return Number(number.value.trim());
}

export function validPrice(number, msg) {
    msg.textContent = "";
    if (number.value.trim() === "") {
        msg.textContent = "veuillez remplir le champ";
        return;
    }
    if (!/^\d+(?:\.\d{1,2})?$/.test(Number(number.value.trim()))) {
        msg.textContent = "veuillez entrer un nombre positif";
        return;
    }
    if (Number(number.value.trim()) <= 0) {
        msg.textContent = "veuillez entrer un nombre positive n'est pas null ";
        return;
    }
    return Number(number.value.trim());
}

export function validImage(img, msg) {
    const valid = /^https?:\/\/[^\s/]+(?:\/\S*)?$/i;
    msg.textContent = "";
    if (img.value.trim() === "") {
        return "assets/images/defaultImage.avif";
    }
    if (!valid.test(img.value.trim())) {
        msg.textContent = "veuillez entrer un url valide";
        return;
    }
    return img.value.trim();
}