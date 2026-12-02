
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

export function validNumber(number, msg) {
    msg.textContent = "";
    if (number.value.trim() === "") {
        msg.textContent = "veuillez remplir le champ";
        return;
    }
    if (typeof Number(number.value.trim()) !== "number") {
        msg.textContent = "veuillez entrer un nombre";
        return
    }
    if (Number(number.value.trim()) < 0) {
        msg.textContent = "veuillez entrer un nombre positive";
        return;
    }
    return Number(number.value.trim());
}