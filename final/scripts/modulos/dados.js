export async function carregarCamisas() {
    try {
        const response = await fetch("dados/camisas.json");
        if (!response.ok) {
            throw new Error(`Não foi possível carregar os dados: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Erro ao carregar o catálogo:", error);
        throw error;
    }
}

export function obterFavoritos() {
    try {
        return JSON.parse(localStorage.getItem("fabets-favoritos")) || [];
    } catch (error) {
        console.error("Não foi possível ler os favoritos:", error);
        return [];
    }
}

export function salvarFavoritos(favoritos) {
    localStorage.setItem("fabets-favoritos", JSON.stringify(favoritos));
}
