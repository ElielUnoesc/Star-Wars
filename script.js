async function buscarCategorias() {

    let url = "https://swapi.dev/api/";
    let resposta = await fetch(url);
    let dadosCategorias = await resposta.json();
    let tagID = document.getElementById("ulCategorias");
    let childs = '';

    for (let categoria in dadosCategorias) {
        childs += `
            <li class="list-group-item list-group-item-action"
                onclick="buscarItens('${categoria}', '${dadosCategorias[categoria]}')">
                ${categoria.toUpperCase()}
            </li>
        `;
    }

    tagID.innerHTML = childs;
}

async function buscarItens(categoria, url) {

    let resposta = await fetch(url);
    let dados = await resposta.json();
    let divCards = document.getElementById("divCards");
    let cards = '';

    let lista = dados.results ? dados.results : [dados];

    for (let i = 0; i < lista.length; i++) {
        let item = lista[i];
        let nome = item.name || item.title || "Desconhecido";

        cards += `
            <div class="col-lg-4 col-md-6 mb-3">
                <div class="card h-100" onclick="abrirDetalhes('${categoria}', '${nome.replace(/'/g, "\\'")}', '${item.url}')">
                    <div class="card-body">
                        <h5 class="card-title">${nome}</h5>
                    </div>
                </div>
            </div>
        `;
    }

    divCards.innerHTML = cards;
}

async function abrirDetalhes(categoria, nome, url) {
    let resposta = await fetch(url);
    let dados = await resposta.json();

    let detalhes = '';
    for (let chave in dados) {
        if (typeof dados[chave] === 'string' && !dados[chave].includes("http")) {
            detalhes += `<p><strong>${chave}:</strong> ${dados[chave]}</p>`;
        }
    }

    document.getElementById("divCards").innerHTML = `
        <div class="col-12">
            <div class="card">
                <div class="card-body">
                    <h4>${nome}</h4>
                    ${detalhes}
                    <button class="btn btn-secondary mt-3" onclick="buscarItens('${categoria}', 'https://swapi.dev/api/${categoria}/')">Voltar</button>
                </div>
            </div>
        </div>
    `;
}
