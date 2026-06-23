let numero = "";
let modo = "";
let limite = 2;

const beep = new Audio("beep.mp3");
const somConfirmar = new Audio("confirm.mp3");

/*
  Banco de candidatos
  (sim, aqui mora a “democracia fake” do projeto 😭)
*/
const candidatos = {
  "13": { nome: "Candidato A", foto: "https://via.placeholder.com/80" },
  "22": { nome: "Candidato B", foto: "https://via.placeholder.com/80" },
  "101": { nome: "Candidato C", foto: "https://via.placeholder.com/80" },
  "245": { nome: "Candidato D", foto: "https://via.placeholder.com/80" }
};

/* escolhe o modo da eleição */
function selecionarModo(tipo) {
  modo = tipo;
  limite = (tipo === "presidencial") ? 2 : 3;

  document.getElementById("tela-inicial").style.display = "none";
  document.getElementById("urna").style.display = "block";
}

/* digitar número na urna */
function digitar(n) {
  if (numero.length < limite) {
    numero += n;

    // beep porque até urna precisa de ASMR eleitoral
    beep.currentTime = 0;
    beep.play();

    atualizarTela();
  }
}

/* atualiza a tela com candidato ou voto nulo */
function atualizarTela() {
  const tela = document.querySelector(".tela");

  tela.classList.add("fade");

  setTimeout(() => {
    document.getElementById("numero").innerText = numero;

    if (candidatos[numero]) {
      document.getElementById("nome").innerText = candidatos[numero].nome;
      document.getElementById("foto").src = candidatos[numero].foto;
    } else if (numero === "") {
      document.getElementById("nome").innerText = "";
      document.getElementById("foto").src = "";
    } else {
      document.getElementById("nome").innerText = "VOTO NULO 💀";
      document.getElementById("foto").src = "";
    }

    tela.classList.remove("fade");
  }, 120);
}

/* corrige (aka: botão do arrependimento) */
function corrigir() {
  numero = "";
  document.getElementById("numero").innerText = "---";
  document.getElementById("nome").innerText = "";
  document.getElementById("foto").src = "";
}

/* voto em branco (quando você não quer escolher sofrimento político) */
function branco() {
  numero = "BRANCO";
  document.getElementById("numero").innerText = "BRANCO";
  document.getElementById("nome").innerText = "VOTO EM BRANCO 🤍";
  document.getElementById("foto").src = "";
}

/* confirmação final */
function confirmar() {
  somConfirmar.currentTime = 0;
  somConfirmar.play();

  const tela = document.querySelector(".tela");

  // piscadinha dramática porque democracia é emoção
  tela.style.background = "#b6ffb6";

  setTimeout(() => {
    tela.style.background = "#eee";
    corrigir();
  }, 900);
}