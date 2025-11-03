//lista de palavra do jogo                           ERRO: na linha 93 , não exibi a mensagem Voce Venceu!!
const listaPalavras = ["javascript", "html", "css"];

let palavraEscolhida;
let exibicaoPalavra;
let letrasChutadas;
let tentativasResentes;
let numerosErros;

//funçao para iniciar o jogo
function inicarJogo() {
  document.getElementById("botao-reniciar").style.display = "none";
  document.getElementById("botao-reniciar").desabled = false;

  //escolher uma palavra aleatoria da lista
  palavraEscolhida =
    listaPalavras[Math.floor(Math.random() * listaPalavras.length)];
  console.log(palavraEscolhida);

  //inicializar a exibiçao com undeliner
  exibicaoPalavra = Array(palavraEscolhida.length).fill("_");
  console.log(exibicaoPalavra);

  //inicializar a lista de palavras chutadas
  letrasChutadas = [];

  //definir o numero maximo de tentativas
  tentativasResentes = 7;

  //inicializa o numero de erros
  numerosErros = 0;

  atualizarExibiçao();
}

function atualizarExibiçao() {
  document.getElementById("exibicao-palavra").innerText =
    exibicaoPalavra.join(" ");
  (" ");
  document.getElementById("entrada-letra").innerText = `${letrasChutadas.join(
    ", "
  )}`;

  document.getElementById("mensagem").innerText = "";

  document.getElementById("imagem").src = `imagens/foca${numerosErros}.png`;

  //verifica se o jogo terminou
  if (tentativasResentes === 0) {
    encerrarJogo("voce morreu !!");
  } else if (!exibicaoPalavra.icludes("_")) {
    encerrarJogo("parabens voce venceu!!");
  }
}
function chutarLetra() {
  const entradaLetra = document.getElementById("entrada-letra");
  const letra = entradaLetra.value.toLocaleLowerCase();

  if (!letra.match(/[a-z`a-u`ç]/i)) {
    alert("por favor insira uma letra valida.");
    return;
  }

  if (letrasChutadas.includes(letra)) {
    alert("voce ja tentou esta lerta , tente outra");
    return;
  }

  letrasChutadas.push(letra);
  if (palavraEscolhida.includes(letra)) {
    for (let i = 0; i < palavraEscolhida.length; i++) {
      if (palavraEscolhida[i] === letra) {
        exibicaoPalavra[i] = letra;
      }
    }
  } else {
    tentativasResentes--;
    numerosErros++;
  }

  entradaLetra.value = "";

  atualizarExibiçao();
}

function encerrarJogo(mensagem) {
  //desabilita o campo de digitação
  document.getElementById("entrada-letra").disabled = false;

  //exibir a mensagem

  document.getElementById("mensagem").style.display = "block";
  document.getElementById("mensagem").innerText = mensagem;

  //exibir o botão reniciar
  document.getElementById("botao-reniciar").style.display = "block";
}

window.load = inicarJogo();
