//*lista de palavra para o jogo
const listaPalavras = ["html", "javascript", "css", "yootube"];
let palavraEscolida;
let exibiçaoPalavra;
let letrasChutadas;
let tentativasRestante;
let numeroErros;
let chutarLetra;

//*funçao para iniciar o jogo
function iniciarJogo() {
  //escolhe uma palavra aleatoria da lista
  palavraEscolida =
    listaPalavras[Math.floor(Math.random() * listaPalavras.length)];
  console.log(listaPalavras);

  //inicializar a exibiçao com underscores "_"
  exibiçaoPalavra = Array(palavraEscolida.length).fill("_");
  console.log(exibiçaoPalavra);

  //inicializar a lista de palavras chutadas
  letrasChutadas = [];

  //definir o numero maximo de tentativas
  tentativasRestante = 7;

  // inicializar o numero de erros
  numeroErros = 0;
  atualizarExibiçao();

  function atualizarExibiçao() {
    document.getElementById("exibir").innerHTML = exibiçaoPalavra.join(" ");
    document.getElementById(
      "letras-chutadas"
    ).innerHTML = `${letrasChutadas.join(", ")}`;

    document.getElementById("imagem").src = `imagens/foca${numeroErros}.png`;

    //verifica se o jogo terminou
    if (tentativasRestante === 0) {
      encerrarJogo("voce foi eliminado");
    } else if (!exibiçaoPalavra.includes("_")) {
      encerrarJogo("parabens! voce venceu");
    }
  }

  //funçao para chuta letra
  function chutarLetra() {
    const entradaLetra = document.getElementById("entrada-letra");
    const letra = entradaLetra.Value.toLocaleLowerCase();

    if (!letra.math(/[a-z`a-u`ç]/i)) {
      alert("por favor, insira uma letra valida");
      return;
    }
    if (letrasChutadas.includes(letra)) {
      alert("voce ja tentou esta letra tente outra");
      return;
    }
  }

  letrasChutadas.push(letra);
  if (palavraEscolida.includes(letra)) {
    for (let i = 0; i < palavraEscolida.length; i++) {
      if (palavraEscolida[i] === letra) {
        exibiçaoPalavra[i] = letra;
      }
    }
  } else {
    tentativasRestante--;
    numeroErros++;
  }

  entradaLetra.value = "";
  atualizarExibiçao();

  function encerrarJogo(mensagem) {
    //desabilitar o campo de abilitação
    document.getElementById("entrada-letra").Disabled = true;
    //exibir mensagem
    document.getElementById("mensagem").innerHTML = mensagem;

    //exibir o botão o reniciar
    document.getElementById("botao-reniciar").style.display = " block";
  }
}

window.load = iniciarJogo();
