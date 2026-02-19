function sortear() {
  let qty = parseInt(document.getElementById("quantidade").value);
  let min = parseInt(document.getElementById("de").value);
  let max = parseInt(document.getElementById("ate").value);

  let numerosSorteados = [];
  let numero;
  
  if(!validarValores(min, max, qty)) {
    reiniciar();
    return;
  }

  for(let i = 0; i < qty; i++) {
    numero = obterNumeroAleatorio(min, max);
    
    // Verificar se o número já foi sorteado
    while(numerosSorteados.includes(numero)) {
      numero = obterNumeroAleatorio(min, max);
    }

    numerosSorteados.push(numero);
  }

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `
  <label class="texto__paragrafo">Números sorteados: ${numerosSorteados.join(", ")}</label>
  `;

  habilitarBotaoReiniciar(true);
}

function obterNumeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function validarValores(min, max, qty) {
  if(min >= max) {
    alert("O valor mínimo deve ser menor ao valor máximo. Por favor, ajuste os valores.");
    return false;
  }
  
  let totalDisponivel = max - min + 1;
  
  if(qty > totalDisponivel) {
    alert("A quantidade de números a serem sorteados é maior do que o intervalo disponível. Por favor, ajuste os valores.");
    return false;
  }
  
  return true;
}

function reiniciar() {
  document.getElementById("quantidade").value = "";
  document.getElementById("de").value = "";
  document.getElementById("ate").value = "";

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `
    <label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>
  `;

  habilitarBotaoReiniciar(false);
}

function habilitarBotaoReiniciar(habilitar) {
  let btnReiniciar = document.getElementById("btn-reiniciar");

  if(habilitar) {
    btnReiniciar.classList.remove("container__botao-desabilitado");
    btnReiniciar.classList.add("container__botao");
  } else {
    btnReiniciar.classList.remove("container__botao");
    btnReiniciar.classList.add("container__botao-desabilitado");
  }
}