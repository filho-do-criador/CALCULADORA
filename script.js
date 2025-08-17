const crimesPorCategoria = {
    "Crimes de Tráfico": [
        { nome: "Posse de Entorpecentes", pena: 50, artigo: "Art. 182" },
        { nome: "Venda de Entorpecentes", pena: 80, artigo: "Art. 183" },
        { nome: "Posse de Itens Ilegais", pena: 30, artigo: "Art. 184" },
        { nome: "Porte Ilegal de Armamento Leve", pena: 70, artigo: "Art. 185" },
        { nome: "Porte Ilegal de Armamento Pesado", pena: 90, artigo: "Art. 186" },
        { nome: "Fabricação de Drogas Sintéticas", pena: 150, artigo: "Art. 187" },
        { nome: "Aliciamento para o Tráfico", pena: 100, artigo: "Art. 188" },
        { nome: "Organização Criminosa", pena: 120, artigo: "Art. 189" },
        { nome: "Tentativa de Homicídio", pena: 200, artigo: "Art. 190" },
        { nome: "Homicídio", pena: 250, artigo: "Art. 191" },
        { nome: "Tráfico Interestadual", pena: 180, artigo: "Art. 192" },
        { nome: "Sequestro", pena: 300, artigo: "Art. 193" },
        { nome: "Extorsão", pena: 110, artigo: "Art. 194" },
        { nome: "Suborno", pena: 45, artigo: "Art. 195" },
        { nome: "Lavagem de Dinheiro", pena: 130, artigo: "Art. 196" },
        { nome: "Formação de Quadrilha", pena: 95, artigo: "Art. 197" },
        { nome: "Invasão de Propriedade Privada", pena: 60, artigo: "Art. 198" },
        { nome: "Agressão com Arma Branca", pena: 75, artigo: "Art. 199" },
        { nome: "Roubo com Restrição de Liberdade", pena: 160, artigo: "Art. 200" },
        { nome: "Atentado ao Pudor", pena: 180, artigo: "Art. 201" },
        { nome: "Falsificação de Documentos", pena: 85, artigo: "Art. 202" },
        { nome: "Fraude", pena: 55, artigo: "Art. 203" },
        { nome: "Posse de Itens Roubados", pena: 40, artigo: "Art. 204" },
        { nome: "Associação ao Crime", pena: 115, artigo: "Art. 205" },
        { nome: "Incitação ao Crime", pena: 65, artigo: "Art. 206" }
    ],
    "Infrações de Trânsito": [
        { nome: "Excesso de Velocidade", pena: 5, artigo: "Art. 1" },
        { nome: "Andar na Contramão", pena: 10, artigo: "Art. 2" },
        { nome: "Dirigir em Calçada", pena: 15, artigo: "Art. 3" },
        { nome: "Furto de Veículo", pena: 50, artigo: "Art. 4" },
        { nome: "Bater em Viatura Policial", pena: 30, artigo: "Art. 5" },
        { nome: "Fuga de Abordagem", pena: 60, artigo: "Art. 6" },
        { nome: "Dirigir Bêbado", pena: 45, artigo: "Art. 7" },
        { nome: "Dirigir Sem Cinto de Segurança", pena: 5, artigo: "Art. 8" },
        { nome: "Utilizar Celular no Volante", pena: 8, artigo: "Art. 9" },
        { nome: "Estacionar em Local Proibido", pena: 3, artigo: "Art. 10" },
        { nome: "Piloto Sem Capacete", pena: 7, artigo: "Art. 11" },
        { nome: "Dirigir Veículo Danificado", pena: 12, artigo: "Art. 12" },
        { nome: "Ultrapassagem Indevida", pena: 9, artigo: "Art. 13" },
        { nome: "Não Respeitar Sinal Vermelho", pena: 10, artigo: "Art. 14" },
        { nome: "Racha", pena: 40, artigo: "Art. 15" },
        { nome: "Dirigir Sem Habilitação", pena: 25, artigo: "Art. 16" },
        { nome: "Dirigir Sem Placa", pena: 20, artigo: "Art. 17" },
        { nome: "Alterar Características do Veículo", pena: 18, artigo: "Art. 18" },
        { nome: "Bloquear Vias", pena: 35, artigo: "Art. 19" },
        { nome: "Avançar Sinal de Pare", pena: 6, artigo: "Art. 20" },
        { nome: "Pilotar Moto em Uma Roda", pena: 15, artigo: "Art. 21" },
        { nome: "Veículo Com Som Alto", pena: 8, artigo: "Art. 22" },
        { nome: "Desobedecer a Ordem de Agente", pena: 13, artigo: "Art. 23" },
        { nome: "Atropelamento com Morte", pena: 150, artigo: "Art. 24" },
        { nome: "Atropelamento com Feridos", pena: 70, artigo: "Art. 25" }
    ],
    "Crimes Contra o Patrimônio": [
        { nome: "Furto Simples", pena: 20, artigo: "Art. 34" },
        { nome: "Roubo a Residência", pena: 40, artigo: "Art. 35" },
        { nome: "Roubo a Loja de Conveniência", pena: 50, artigo: "Art. 36" },
        { nome: "Roubo a Banco", pena: 100, artigo: "Art. 37" },
        { nome: "Roubo de Veículo", pena: 55, artigo: "Art. 38" },
        { nome: "Vandalismo", pena: 25, artigo: "Art. 39" },
        { nome: "Assalto a Cidadão", pena: 65, artigo: "Art. 40" },
        { nome: "Pichação de Patrimônio Público", pena: 15, artigo: "Art. 41" },
        { nome: "Arrombamento", pena: 35, artigo: "Art. 42" },
        { nome: "Destruição de Propriedade", pena: 75, artigo: "Art. 43" },
        { nome: "Invasão de Propriedade", pena: 28, artigo: "Art. 44" },
        { nome: "Furto Qualificado", pena: 45, artigo: "Art. 45" },
        { nome: "Extorsão Mediante Sequestro", pena: 180, artigo: "Art. 46" },
        { nome: "Apropriação Indébita", pena: 22, artigo: "Art. 47" },
        { nome: "Receptação", pena: 30, artigo: "Art. 48" },
        { nome: "Incêndio", pena: 100, artigo: "Art. 49" },
        { nome: "Dano ao Patrimônio Histórico", pena: 80, artigo: "Art. 50" },
        { nome: "Furto de Gado", pena: 60, artigo: "Art. 51" },
        { nome: "Estelionato", pena: 50, artigo: "Art. 52" },
        { nome: "Dano Simples", pena: 10, artigo: "Art. 53" },
        { nome: "Violação de Túmulo", pena: 90, artigo: "Art. 54" },
        { nome: "Fraude de Identidade", pena: 70, artigo: "Art. 55" },
        { nome: "Agressão ao Patrimônio", pena: 65, artigo: "Art. 56" },
        { nome: "Saque em Residência", pena: 35, artigo: "Art. 57" },
        { nome: "Assalto a Mão Armada", pena: 95, artigo: "Art. 58" }
    ]
};

const listaCrimesContainer = document.querySelector(".lista-crimes");
const calcularBtn = document.querySelector("#calcular-pena");
const copiarBtn = document.querySelector("#copiar-btn");
const penaTotalElemento = document.querySelector("#pena-total");
const fiancaTotalElemento = document.querySelector("#fianca-total");
const multaTotalElemento = document.querySelector("#multa-total");

const rgPresoInput = document.querySelector("#rg-preso");
const rgAdvogadoInput = document.querySelector("#rg-advogado");
const rgPoliciaisInput = document.querySelector("#rg-policiais");

const advogadoCheckbox = document.querySelector("#advogado-constituido");
const reuConfessoCheckbox = document.querySelector("#reu-confesso");
const reuPrimarioCheckbox = document.querySelector("#reu-primario");
const desacatoCheckbox = document.querySelector("#desacato");

// Gera a lista de crimes no HTML
for (const categoria in crimesPorCategoria) {
    const tituloCategoria = document.createElement("h3");
    tituloCategoria.textContent = categoria;
    listaCrimesContainer.appendChild(tituloCategoria);

    const crimesDaCategoria = crimesPorCategoria[categoria];
    crimesDaCategoria.forEach(crime => {
        const crimeDiv = document.createElement("div");
        crimeDiv.classList.add("crime");
        crimeDiv.innerHTML = `
            <label>
                <input type="checkbox" data-pena="${crime.pena}" data-nome-crime="${crime.nome}">
                <span>${crime.nome}</span>
            </label>
            <div class="info-crime">
                <span class="pena">${crime.pena} meses</span>
                <span class="artigo">${crime.artigo}</span>
            </div>
        `;
        listaCrimesContainer.appendChild(crimeDiv);
    });
}

calcularBtn.addEventListener("click", () => {
    let penaBase = 0;
    
    const checkboxesComPena = document.querySelectorAll('input[type="checkbox"][data-pena]');

    checkboxesComPena.forEach(checkbox => {
        if (checkbox.checked) {
            penaBase += parseInt(checkbox.dataset.pena);
        }
    });

    let penaTotalFinal = penaBase;
    
    if (advogadoCheckbox.checked) {
        penaTotalFinal -= penaBase * 0.30;
    }
    if (reuConfessoCheckbox.checked) {
        penaTotalFinal -= penaBase * 0.10;
    }
    if (reuPrimarioCheckbox.checked) {
        penaTotalFinal -= penaBase * 0.40;
    }
    
    if (penaTotalFinal < 0) {
        penaTotalFinal = 0;
    }

    let fianca = penaBase * 5000;
    const multa = penaBase * 1000;

    penaTotalElemento.textContent = `${Math.round(penaTotalFinal)} meses`;
    multaTotalElemento.textContent = `R$ ${multa.toLocaleString('pt-BR')}`;
    
    if (desacatoCheckbox.checked) {
        fiancaTotalElemento.textContent = "Inafiançável";
    } else {
        fiancaTotalElemento.textContent = `R$ ${fianca.toLocaleString('pt-BR')}`;
    }
});

copiarBtn.addEventListener("click", () => {
    const rgOficiais = rgPoliciaisInput.value || "Não informado";
    const rgAdvogado = rgAdvogadoInput.value || "Não informado";
    const rgPreso = rgPresoInput.value || "Não informado";

    const multa = multaTotalElemento.textContent;
    const fianca = fiancaTotalElemento.textContent;
    const pena = penaTotalElemento.textContent;

    // Constrói a string final no formato que você pediu
    let textoCopiado = `RG dos Oficiais: ${rgOficiais}
RG do Advogado: ${rgAdvogado}
RG do Preso: ${rgPreso}

Multa: ${multa}
Fiança: ${fianca}
Pena: ${pena}`;

    // Copia o texto para a área de transferência
    navigator.clipboard.writeText(textoCopiado)
        .then(() => {
            copiarBtn.textContent = "Copiado!";
            setTimeout(() => {
                copiarBtn.textContent = "Copiar Informações";
            }, 2000);
        })
        .catch(err => {
            console.error('Erro ao copiar: ', err);
            alert('Erro ao copiar o texto. Por favor, tente novamente.');
        });
});