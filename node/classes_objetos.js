/*const cadeira1 = {
  nome: "cadeira gamer Hashtag",
  modelo: "gamer",
  ajustavel: true,
  ergonomiza: true,
  alturaMinimaRecomenda: 150,
  subirAltura: function () {
    console.log("Cadeira aumentou seu tamanho");
  },
};

const cadeira2 = {
  nome: "cadeira de escritório Hashtag",
  modelo: "office",
  ajustavel: true,
  ergonomiza: true,
  alturaMinimaRecomenda: 140,
  subirAltura: function () {
    console.log("Cadeira aumentou seu tamanho");
  },
};

const cadeira3 = {
  nome: "cadeira de escritório com encosto Hashtag",
  modelo: "office",
  ajustavel: true,
  ergonomiza: true,
  alturaMinimaRecomenda: 140,
  subirAltura: function () {
    console.log("Cadeira aumentou seu tamanho");
  },
};

const cadeira4 = {
  nome: "cadeira de escritório",
  modelo: "office",
  ajustavel: true,
  ergonomiza: true,
  alturaMinimaRecomenda: 130,
  subirAltura: function () {
    console.log("Cadeira aumentou seu tamanho");
  },
};*/

class CadeiraHashtag {
  contructor(nome, modelo, ajustavel, ergonomica, alturaMinimaRecomendada) {
    this.nome = nome;
    this.modelo = modelo;
    this.ajustavel = ajustavel;
    this.ergonomica = ergonomica;
    this.alturaMinimaRecomenda = alturaMinimaRecomenda;
  }

  subirAltura() {
    console.log("Cadeira aumentou seu tamanho");
  }
}
