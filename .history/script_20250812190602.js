//*lista de palavra para o jogo
const listaPalavras = ["html", "javascript", "css", "yootube"];
let palavraEscolida;
let exibiçaoPalavra;
let ltrasChutadas;
let tentativasRestante;
let numeroErros;

//*funçao para iniciar o jogo
function iniciarJogo() {
  //escolhe uma palavra aleatoria da lista
  palavraEscolida =
    listaPalavras[Math.floor(Math.random() * listaPalavras.length)];
  console.log(palavraEscolida);

  //inicializar a exibiçao com underscores "_"
  exibiçaoPalavra = Array(palavraEscolida.length).fill("_");
  console.log(exibiçaoPalavra);
}

window.load = iniciarJogo;
