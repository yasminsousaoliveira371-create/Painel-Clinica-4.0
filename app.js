// Nome: Yasmin Sousa Oliveira
// Prontuário: SP3200949
// Chave calculada: 0
// Link do vídeo explicativo: https://youtu.be/2KPnYYWg820

import Paciente from "./Paciente.js";
import PacienteConvenio from "./PacienteConvenio.js";
import PacienteParticular from "./PacienteParticular.js";

// ==========================================
// IDENTIFICAÇÃO E CÁLCULO DA CHAVE
// ==========================================

const nomeAluna = "Yasmin Sousa Oliveira";
const prontuario = "SP3200949";

function calcularChave(digitos) {
    let soma = 0;

    for (const digito of digitos) {
        soma += digito;
    }

    return soma % 9;
}

const digitosProntuario = [3, 2, 0, 0, 9, 4, 9];
const chave = calcularChave(digitosProntuario);

document.getElementById("chave-prontuario").textContent = chave;

// Chave par: ativa o modo escuro
if (chave % 2 === 0) {
    document.body.classList.add("dark-mode");
}

// ==========================================
// LISTA DE PACIENTES
// ==========================================

let listaPacientes = [

    new PacienteConvenio(
        "Ana Souza",
        1.65,
        62,
        "São Paulo/SP",
        "CONV001"
    ),

    new PacienteConvenio(
        "Carlos Lima",
        1.78,
        90,
        "Guarulhos/SP",
        "CONV002"
    ),

    new PacienteParticular(
        "Mariana Costa",
        1.60,
        55,
        "São Paulo/SP",
        180
    ),

    new PacienteParticular(
        "Pedro Santos",
        1.72,
        85,
        "Mairiporã/SP",
        200
    )

];

// ==========================================
// ELEMENTOS DO HTML
// ==========================================

const formulario = document.getElementById("form-paciente");
const tipo = document.getElementById("tipo");
const campoCarteirinha = document.getElementById("campo-carteirinha");
const campoValor = document.getElementById("campo-valor");
const cepInput = document.getElementById("cep");
const cidadeInput = document.getElementById("cidade");
const corpoTabela = document.getElementById("corpo-tabela");

// ==========================================
// MOSTRAR CAMPOS CONFORME O TIPO
// ==========================================

function atualizarCamposTipo() {

    if (tipo.value === "Convênio") {

        campoCarteirinha.hidden = false;
        campoValor.hidden = true;

    } else {

        campoCarteirinha.hidden = true;
        campoValor.hidden = false;

    }

}

tipo.addEventListener("change", atualizarCamposTipo);

// Atualiza os campos assim que o painel abre
atualizarCamposTipo();

// ==========================================
// BUSCA DE CEP - VIACEP
// ==========================================

cepInput.addEventListener("blur", async () => {

    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) {
        cidadeInput.value = "";
        return;
    }

    try {

        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {

            alert("CEP não encontrado.");
            cidadeInput.value = "";

        } else {

            cidadeInput.value = `${dados.localidade}/${dados.uf}`;

        }

    } catch (erro) {

        alert("Não foi possível consultar o CEP.");

    }

});

// ==========================================
// CADASTRAR PACIENTE
// ==========================================

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    try {

        const nome = document.getElementById("nome").value;
        const altura = Number(document.getElementById("altura").value);
        const peso = Number(document.getElementById("peso").value);
        const cidade = cidadeInput.value;

        let novoPaciente;

        if (tipo.value === "Convênio") {

            const carteirinha = document.getElementById("carteirinha").value;

            novoPaciente = new PacienteConvenio(
                nome,
                altura,
                peso,
                cidade,
                carteirinha
            );

        } else {

            const valorConsulta = Number(
                document.getElementById("valor-consulta").value
            );

            novoPaciente = new PacienteParticular(
                nome,
                altura,
                peso,
                cidade,
                valorConsulta
            );

        }

        listaPacientes.push(novoPaciente);

        atualizarTabela();
        atualizarEstatisticas();

        formulario.reset();

        campoCarteirinha.hidden = true;
        campoValor.hidden = true;

        alert("Paciente cadastrado com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

});

// ==========================================
// ATUALIZAR TABELA
// ==========================================

function atualizarTabela() {

    corpoTabela.innerHTML = "";

    listaPacientes.forEach((paciente) => {

        const linha = document.createElement("tr");

        const tipoPaciente = paciente instanceof PacienteConvenio
            ? "Convênio"
            : "Particular";

        const celulas = [

            paciente.getNome(),
            tipoPaciente,
            paciente.getCidade(),
            paciente.getAltura().toFixed(2) + " m",
            paciente.getPeso() + " kg",
            paciente.calcularIMC().toFixed(2),
            paciente.definirClassificacao(),
            paciente.gerarResumoAtendimento()

        ];

        celulas.forEach((valor) => {

            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);

        });

        corpoTabela.appendChild(linha);

    });

}

// ==========================================
// ATUALIZAR ESTATÍSTICAS
// ==========================================

function atualizarEstatisticas() {

    // Total de pacientes usando for tradicional
    let total = 0;

    for (let i = 0; i < listaPacientes.length; i++) {
        total++;
    }

    // Contagem usando filter
    const particulares = listaPacientes.filter(
        paciente => paciente instanceof PacienteParticular
    ).length;

    const convenios = listaPacientes.filter(
        paciente => paciente instanceof PacienteConvenio
    ).length;

    // Média de IMC usando for...of
    let somaIMC = 0;

    for (const paciente of listaPacientes) {
        somaIMC += paciente.calcularIMC();
    }

    const mediaIMC = total > 0 ? somaIMC / total : 0;

    document.getElementById("total-pacientes").textContent = total;

    document.getElementById("total-particulares").textContent = particulares;

    document.getElementById("total-convenios").textContent = convenios;

    document.getElementById("media-imc").textContent = mediaIMC.toFixed(2);

}

// ==========================================
// INICIALIZAÇÃO DO PAINEL
// ==========================================

atualizarTabela();
atualizarEstatisticas();

