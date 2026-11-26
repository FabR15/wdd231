import { interesses } from "../dados/interesses.mjs";

const container = document.querySelector("#interest-grid");
const visitMessage = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();
const oneDay = 24 * 60 * 60 * 1000;

if (!lastVisit) {
    visitMessage.textContent =
        "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
} else {
    const difference = currentVisit - Number(lastVisit);

    if (difference >= 0 && difference < oneDay) {
        visitMessage.textContent = "Já voltou? Que legal!";
    } else {
        const days = Math.floor(difference / oneDay);

        visitMessage.textContent =
            `Seu último acesso foi há ${days} ${days === 1 ? "dia" : "dias"}.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);

interesses.forEach((item, index) => {
    const card = document.createElement("article");

    card.classList.add("interest-card", `area-${index + 1}`);

    card.innerHTML = `
        <h2>${item.nome}</h2>

        <figure>
            <img
                src="${item.imagem}"
                alt="${item.nome}"
                width="300"
                height="200"
                loading="lazy"
            >
        </figure>

        <address>${item.endereco}</address>

        <p>${item.descricao}</p>

        <button type="button" class="learn-more">
            Saiba mais
        </button>
    `;

    const button = card.querySelector(".learn-more");

    button.addEventListener("click", () => {
        const search = encodeURIComponent(`${item.nome} Sorocaba`);
        window.open(
            `https://www.google.com/maps/search/?api=1&query=${search}`,
            "_blank",
            "noopener,noreferrer"
        );
    });

    container.appendChild(card);
});