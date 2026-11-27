// Classe filha: representa pacientes atendidos por convênio.

import Paciente from "./Paciente.js";

class PacienteConvenio extends Paciente {

    // Atributo privado
    #carteirinha;

    constructor(nome, altura, peso, cidade, carteirinha) {

        // Envia os dados principais para a classe Pai
        super(nome, altura, peso, cidade);

        this.setCarteirinha(carteirinha);
    }

    // Getter da carteirinha
    getCarteirinha() {
        return this.#carteirinha;
    }

    // Setter da carteirinha com validação
    setCarteirinha(carteirinha) {

        if (!carteirinha || carteirinha.trim() === "") {
            throw new Error("O número da carteirinha não pode ficar vazio.");
        }

        this.#carteirinha = carteirinha.trim();
    }

    // Sobrescrita do método da classe Pai
    gerarResumoAtendimento() {
        return `Convênio (Carteirinha: ${this.#carteirinha}) - Cobertura Total`;
    }
}

export default PacienteConvenio;
