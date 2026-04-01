const elLista = document.getElementById("lista");
const elMissao = document.getElementById("missao");
const elStreak = document.getElementById("streak");
const canvas = document.getElementById("grafico");

// VOZ
function falar(t){
  const m=new SpeechSynthesisUtterance(t);
  m.lang="pt-BR";
  speechSynthesis.speak(m);
}

// SOM
function som(){
  const a=new Audio("https://www.soundjay.com/buttons/sounds/button-09.mp3");
  a.play();
}

// MISSÃO
function gerarMissao(){
  const m=[
    "Treine hoje",
    "Faça 3 exercícios",
    "Não quebre sua sequência"
  ];
  elMissao.innerText="🎯 "+m[Math.floor(Math.random()*m.length)];
}

// STREAK
function atualizarStreak(){
  const hoje=new Date().toDateString();
  let ultimo=localStorage.getItem("ultimoTreino");
  let streak=parseInt(localStorage.getItem("streak"))||0;

  if(ultimo){
    const diff=(new Date(hoje)-new Date(ultimo))/(1000*60*60*24);
    if(diff===1) streak++;
    else if(diff>1) streak=1;
  }else streak=1;

  localStorage.setItem("ultimoTreino",hoje);
  localStorage.setItem("streak",streak);

  elStreak.innerText="🔥 Streak: "+streak;
}

// IA
function gerarTreino(){
  let nivel=parseInt(localStorage.getItem("nivel"))||1;

  const base=[
    ["Agachamento","3x10"],
    ["Prancha","20s"],
    ["Burpee","3x12"],
    ["Abdominal","3x20"]
  ];

  return base.slice(0,nivel+2);
}

// MOSTRAR
function mostrar(){
  elLista.innerHTML="";
  gerarMissao();

  gerarTreino().forEach(t=>{
    const li=document.createElement("li");
    li.innerHTML=`<b>${t[0]}</b><br><small>${t[1]}</small>`;

    li.onclick=()=>{
      li.classList.toggle("concluido");
      som();
    };

    elLista.appendChild(li);
  });

  atualizar();
}

// CONCLUIR
function concluir(){
  document.querySelectorAll("li").forEach(l=>l.classList.add("concluido"));

  let feitos=parseInt(localStorage.getItem("feitos"))||0;
  feitos++;

  localStorage.setItem("feitos",feitos);

  atualizarStreak();
  falar("Treino completo");

  atualizar();
}

// ANEL
function atualizar(){
  let feitos=parseInt(localStorage.getItem("feitos"))||0;
  let p=Math.min(feitos*10,100);

  document.getElementById("ring").style.setProperty("--progress",p+"%");
  document.getElementById("ringText").innerText=p+"%";

  desenharGrafico();
}

// GRÁFICO
function desenharGrafico(){
  const ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,300,150);

  let feitos=parseInt(localStorage.getItem("feitos"))||0;

  for(let i=0;i<feitos;i++){
    ctx.fillRect(i*25,150-100,20,100);
  }
}

// INSTALAR APP
let deferredPrompt;
window.addEventListener("beforeinstallprompt",(e)=>{
  e.preventDefault();
  deferredPrompt=e;

  const btn=document.createElement("button");
  btn.innerText="📲 Instalar App";

  btn.onclick=()=>deferredPrompt.prompt();

  document.body.appendChild(btn);
});

// EVENTOS
document.getElementById("btnNovo").onclick=mostrar;
document.getElementById("btnConcluir").onclick=concluir;

// START
mostrar();