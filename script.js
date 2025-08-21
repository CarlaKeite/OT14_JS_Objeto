// Objeto pessoa declarado com propriedades iniciais
const pessoa = {
  nome: "Maria",
  sobrenome: "Silva",
  sexo: "Feminino",
  idade: 25,
  altura: 1.68,
  peso: 62,
  andando: false,
  caminhouQuantosMetros: 0,

  fazerAniversario() {
    this.idade++;
  },

  andar(metros) {
    this.caminhouQuantosMetros += metros;
    this.andando = true;
  },

  parar() {
    this.andando = false;
  },

  nomeCompleto() {
    return `Olá! Meu nome é ${this.nome} ${this.sobrenome}!`;
  },

  mostrarIdade() {
    return `Olá, eu tenho ${this.idade} anos!`;
  },

  mostrarPeso() {
    return `Eu peso ${this.peso}Kg.`;
  },

  mostrarAltura() {
    return `Minha altura é ${this.altura}m.`;
  },

  apresentacao() {
    const artigo = this.sexo === "Feminino" ? "a" : "o";
    const unidadeIdade = this.idade === 1 ? "ano" : "anos";
    const unidadeDistancia = this.caminhouQuantosMetros === 1 ? "metro" : "metros";

    return `Olá, eu sou ${artigo} ${this.nome} ${this.sobrenome}, tenho ${this.idade} ${unidadeIdade}, ${this.altura}m, meu peso é ${this.peso}Kg e, só hoje, eu já caminhei ${this.caminhouQuantosMetros} ${unidadeDistancia}!`;
  }
};

// Métodos para interagir via HTML
function executarAniversarios() {
  pessoa.fazerAniversario();
  pessoa.fazerAniversario();
  pessoa.fazerAniversario();
  exibir("3 aniversários celebrados!");
}

function andarMultiplos() {
  pessoa.andar(10);
  pessoa.andar(5);
  pessoa.andar(3);
  exibir("Caminhou 3 vezes com diferentes distâncias.");
}

function verificarAndando() {
  exibir(`Pessoa está andando? ${pessoa.andando}`);
}

function forcarParar() {
  pessoa.parar();
  exibir("Pessoa parou de andar.");
}

function mostrarMetros() {
  exibir(`A pessoa andou ${pessoa.caminhouQuantosMetros} metros.`);
}

function apresentarPessoa() {
  exibir(pessoa.apresentacao());
}

function mostrarNome() {
  exibir(pessoa.nomeCompleto());
}

function mostrarIdade() {
  exibir(pessoa.mostrarIdade());
}

function mostrarPeso() {
  exibir(pessoa.mostrarPeso());
}

function mostrarAltura() {
  exibir(pessoa.mostrarAltura());
}

function exibir(msg) {
  document.getElementById("saida").textContent = msg;
}
