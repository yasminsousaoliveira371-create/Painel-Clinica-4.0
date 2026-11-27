// Superclasse: representa todos os pacientes da clínica.

class Paciente {

    // Atributos privados
    #nome;
    #altura;
    #peso;
    #cidade;

    constructor(nome, altura, peso, cidade) {
        this.setNome(nome);
        this.setAltura(altura);
        this.setPeso(peso);
        this.setCidade(cidade);
    }

    // Getter e Setter do nome
    getNome() {
        return this.#nome;
    }

    setNome(nome) {
        if (!nome || nome.trim() === "") {
            throw new Error("O nome não pode ficar vazio.");
        }

        this.#nome = nome.trim();
    }

    // Getter e Setter da altura
    getAltura() {
        return this.#altura;
    }

    setAltura(altura) {
        if (!Number.isFinite(altura) || altura <= 0) {
            throw new Error("A altura deve ser maior que zero.");
        }

        this.#altura = altura;
    }

    // Getter e Setter do peso
    getPeso() {
        return this.#peso;
    }

    setPeso(peso) {
        if (!Number.isFinite(peso) || peso <= 0) {
            throw new Error("O peso deve ser maior que zero.");
        }

        this.#peso = peso;
    }

    // Getter e Setter da cidade
    getCidade() {
        return this.#cidade;
    }

    setCidade(cidade) {
        if (!cidade || cidade.trim() === "") {
            throw new Error("A cidade não pode ficar vazia.");
        }

        this.#cidade = cidade.trim();
    }

    // Calcula o IMC
    calcularIMC() {
        return this.#peso / (this.#altura * this.#altura);
    }

    // Define a classificação do IMC
    definirClassificacao() {
        const imc = this.calcularIMC();

        if (imc < 18.5) {
            return "Abaixo do peso";

        } else if (imc < 25) {
            return "Peso normal";

        } else if (imc < 30) {
            return "Sobrepeso";

        } else {
            return "Obesidade";
        }
    }

    // Método base para o polimorfismo
    gerarResumoAtendimento() {
        return "Paciente: " + this.#nome + " - " + this.definirClassificacao();
}
}

export default Paciente;
