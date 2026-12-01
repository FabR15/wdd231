import { carregarCamisas, obterFavoritos, salvarFavoritos } from "./modulos/dados.js";

const grid = document.querySelector("#shirts-grid");
const searchInput = document.querySelector("#search-shirts");
const categoryFilter = document.querySelector("#category-filter");
const resultsCount = document.querySelector("#results-count");
const dialog = document.querySelector("#shirt-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeDialog = document.querySelector(".dialog-close");

let camisas = [];
let favoritos = obterFavoritos();

function criarCard(camisa) {
    const favorito = favoritos.includes(camisa.id);
    return `
        <article class="product-card">
            <img src="${camisa.imagem}" alt="Ilustração da ${camisa.nome}" width="480" height="520" loading="lazy">
            <h2>${camisa.nome}</h2>
            <p class="product-meta">País: ${camisa.pais}</p>
            <p class="product-meta">Temporada: ${camisa.temporada}</p>
            <p class="product-meta">Categoria: ${camisa.categoria}</p>
            <p class="product-price">${camisa.preco}</p>
            <div class="card-actions">
                <button class="secondary-button" type="button" data-details="${camisa.id}">Detalhes</button>
                <button class="secondary-button favorite-button" type="button" data-favorite="${camisa.id}" aria-pressed="${favorito}">${favorito ? "♥ Salvo" : "♡ Favoritar"}</button>
            </div>
        </article>`;
}

function renderizarCamisas(lista) {
    resultsCount.textContent = `${lista.length} camisa(s) encontrada(s). ${favoritos.length} favorita(s) salva(s).`;
    grid.innerHTML = lista.length
        ? lista.map(criarCard).join("")
        : '<p class="empty-state">Nenhuma camisa encontrada. Tente outra busca ou categoria.</p>';
}

function filtrarCamisas() {
    const termo = searchInput.value.trim().toLocaleLowerCase("pt-BR");
    const categoria = categoryFilter.value;
    const filtradas = camisas.filter((camisa) => {
        const correspondeTexto = `${camisa.nome} ${camisa.clube} ${camisa.pais}`.toLocaleLowerCase("pt-BR").includes(termo);
        const correspondeCategoria = categoria === "todos" || camisa.categoria === categoria;
        return correspondeTexto && correspondeCategoria;
    });
    renderizarCamisas(filtradas);
}

function abrirDetalhes(id) {
    const camisa = camisas.find((item) => item.id === Number(id));
    if (!camisa) return;
    dialogContent.innerHTML = `
        <div class="dialog-product">
            <img src="${camisa.imagem}" alt="Ilustração da ${camisa.nome}" width="480" height="520">
            <div>
                <p class="eyebrow">DETALHES DO PRODUTO</p>
                <h2 id="dialog-title">${camisa.nome}</h2>
                <p>${camisa.descricao}</p>
                <p><strong>País:</strong> ${camisa.pais}</p>
                <p><strong>Temporada:</strong> ${camisa.temporada}</p>
                <p><strong>Categoria:</strong> ${camisa.categoria}</p>
                <p><strong>Preço demonstrativo:</strong> ${camisa.preco}</p>
            </div>
        </div>`;
    dialog.showModal();
}

grid.addEventListener("click", (event) => {
    const detailsButton = event.target.closest("[data-details]");
    const favoriteButton = event.target.closest("[data-favorite]");

    if (detailsButton) abrirDetalhes(detailsButton.dataset.details);

    if (favoriteButton) {
        const id = Number(favoriteButton.dataset.favorite);
        favoritos = favoritos.includes(id)
            ? favoritos.filter((favoriteId) => favoriteId !== id)
            : [...favoritos, id];
        salvarFavoritos(favoritos);
        filtrarCamisas();
    }
});

searchInput.addEventListener("input", filtrarCamisas);
categoryFilter.addEventListener("change", filtrarCamisas);
closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});

try {
    camisas = await carregarCamisas();
    renderizarCamisas(camisas);
} catch (error) {
    grid.innerHTML = '<p class="empty-state">Não foi possível carregar o catálogo. Atualize a página ou tente novamente mais tarde.</p>';
    resultsCount.textContent = "Erro ao carregar os dados.";
}
