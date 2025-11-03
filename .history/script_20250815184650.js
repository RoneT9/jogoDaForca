//lista de palavra do jogo
const listaPalavras = ["javascript", "html", "css"];

let palavrasEscolhida;
let exibicaoPalavra;
let letrasChutadas;
let tentativasResentes;
let numerosErros;

//funçao para iniciar o jogo
function inicarJogo() {
  //escolher uma palavra aleatoria da lista
  palavrasEscolhida =
    listaPalavras[Math.floor(Math.random() * listaPalavras.length)];

  //inicializar a exibiçao com undeliner
  exibicaoPalavra = Array([palavrasEscolhida.length]).fill("_");
}
