const params = new URLSearchParams(window.location.search);
const output = document.querySelector("#submitted-data");
const fields = [
    ["Nome", "nome"],
    ["E-mail", "email"],
    ["Assunto", "assunto"],
    ["Mensagem", "mensagem"]
];

const entries = fields.map(([label, key]) => {
    const value = params.get(key);
    return `<p><strong>${label}:</strong> ${value ? escapeHTML(value) : "Não informado"}</p>`;
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[character]);
}

output.innerHTML = entries.join("");
