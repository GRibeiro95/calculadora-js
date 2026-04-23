let display = document.getElementById("display");
let historico = document.getElementById("lista-historico");

function numero(num) {
  display.value += num;
}

function operador(op) {
  display.value += op;
}

function limpar() {
  display.value = "";
}

function calcular() {
  try {
    let resultado = eval(display.value);

    adicionarHistorico(display.value + " = " + resultado);

    display.value = resultado;
  } catch {
    display.value = "Erro";
  }
}

function adicionarHistorico(item) {
  let li = document.createElement("li");
  li.textContent = item;
  historico.appendChild(li);
}

function limparHistorico() {
  historico.innerHTML = "";
}

document.addEventListener("keydown", function(event) {
  if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
    display.value += event.key;
  }

  if (event.key === "Enter") {
    calcular();
  }

  if (event.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }
});