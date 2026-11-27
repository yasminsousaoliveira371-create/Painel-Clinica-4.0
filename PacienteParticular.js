// Classe filha: representa pacientes particulares.

import Paciente from "./Paciente.js";

class PacienteParticular extends Paciente {

    // Atributo privado
    #valorConsulta;

    constructor(nome, altura, peso, cidade, valorConsulta) {

        // Envia os dados principais para a classe Pai
        super(nome, altura, peso, cidade);

        this.setValorConsulta(valorConsulta);
    }

    // Getter do valor da consulta
    getValorConsulta() {
        return this.#valorConsulta;
    }

    // Setter do valor da consulta com validação
    setValorConsulta(valorConsulta) {

        if (!Number.isFinite(valorConsulta) || valorConsulta <= 0) {
            throw new Error("O valor da consulta deve ser maior que zero.");
        }

        this.#valorConsulta = valorConsulta;
    }

    // Sobrescrita do método da classe Pai
    gerarResumoAtendimento() {

        if (this.definirClassificacao() !== "Peso normal") {

            const valorComDesconto = this.#valorConsulta * 0.85;

            return `Particular - Retorno com 15% de desconto: ${valorComDesconto.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}`;

        } else {

            return `Particular - Consulta: ${this.#valorConsulta.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}`;
        }
    }
}

export default PacienteParticular;