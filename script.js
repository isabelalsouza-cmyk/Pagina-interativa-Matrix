
function updateClock(){

  const now = new Date();

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  const date = now.toLocaleDateString('pt-BR');

  document.getElementById("clock").innerHTML =
    `${hours}:${minutes}:${seconds}`;

  document.getElementById("date").innerHTML =
    `Data: ${date}`;
}


// relogio
setInterval(updateClock, 1000);

updateClock();


// addEventListener()
//  EVENTO click

const button = document.getElementById("matrixButton");

button.addEventListener("click", function(){

  document.getElementById("title").innerHTML =
    "Bem-Vindo a Matrix";

  document.getElementById("description").innerHTML =
    "Você desbloqueou o acesso ao sistema principal.";

  document.body.style.background = "#001100";
});


// ===============================
// BARRA DE PROGRESSO AUTOMÁTICA
// setInterval()
// Manipulação HTML/CSS
// ===============================

const progressBar = document.getElementById("progress");
const statusText = document.getElementById("statusText");

let progressValue = 0;

setInterval(function(){

  progressValue += 1;

  progressBar.style.width = progressValue + "%";

  // Mudança de texto dinâmica
  if(progressValue < 30){

    statusText.innerHTML =
      "Inicializando sistema...";

  }else if(progressValue < 60){

    statusText.innerHTML =
      "Conectando à Matrix...";

  }else if(progressValue < 90){

    statusText.innerHTML =
      "Carregando arquivos secretos...";

  }else{

    statusText.innerHTML =
      "Sistema totalmente conectado.";
  }

  // Reinicia a barra
  if(progressValue >= 100){
    progressValue = 0;
  }

}, 120);



// mouseover / mouseout

const card = document.getElementById("card");

card.addEventListener("mouseover", function(){

  card.style.background = "rgba(0,255,0,0.15)";

  document.getElementById("statusText").innerHTML =
    "Escaneando sistema...";
});

card.addEventListener("mouseout", function(){

  card.style.background = "rgba(0,0,0,0.6)";

  document.getElementById("statusText").innerHTML =
    "Sistema seguro...";
});


// mousedown / mouseup

button.addEventListener("mousedown", function(){

  button.style.transform = "scale(0.9)";
});

button.addEventListener("mouseup", function(){

  button.style.transform = "scale(1)";
});


// focus e blur

const input = document.getElementById("nameInput");

input.addEventListener("focus", function(){

  document.getElementById("inputMessage").innerHTML =
    "Digite seu nome para acessar o sistema...";
});

input.addEventListener("blur", function(){

  if(input.value === ""){

    document.getElementById("inputMessage").innerHTML =
      "Identificação não encontrada.";

  }else{

    document.getElementById("inputMessage").innerHTML =
      `Bem-vindo(a), ${input.value}`;
  }
});



// chuva matrix


const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
  "アァイィウヴエオカキクケコサシスセソタチツテト0123456789";

const matrix = letters.split("");

const fontSize = 16;

const columns = canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){
  drops[i] = 1;
}

function drawMatrix(){

  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00FF00";
  ctx.font = fontSize + "px monospace";

  for(let i = 0; i < drops.length; i++){

    const text =
      matrix[Math.floor(Math.random() * matrix.length)];

    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if(
      drops[i] * fontSize > canvas.height
      &&
      Math.random() > 0.975
    ){
      drops[i] = 0;
    }

    drops[i]++;
  }
}


// setInterval()
// animação Matrix


setInterval(drawMatrix, 35);


// responsivo
window.addEventListener("resize", function(){

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});