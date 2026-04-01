const elLista = document.getElementById("lista");
const elMissao = document.getElementById("missao");
const elStreak = document.getElementById("streak");
const canvas = document.getElementById("grafico");

// RANDOM
function random(min,max){
  return Math.floor(Math.random()*(max-min))+min;
}

// VOZ
function falar(t){
  const m=new SpeechSynthesisUtterance(t);
  m.lang="pt-BR";
  speechSynthesis.speak(m);
}

// MISSÃO
function gerarMissao(){
  const m=[
    "Treine hoje",
    "Faça 3 exercícios",
    "Não quebre sua sequência",
    "Supere seu limite"
  ];
  elMissao.innerText="🎯 "+m[random(0,m.length)];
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
  } else streak=1;

  localStorage.setItem("ultimoTreino",hoje);
  localStorage.setItem("streak",streak);

  elStreak.innerText="🔥 Streak: "+streak;
}

// IA TREINO
function gerarTreino(){
  let nivel=parseInt(localStorage.getItem("nivel"))||1;

  const banco=[
    ["Agachamento","3x10"],
    ["Prancha","20s"],
    ["Burpee","3x12"],
    ["Abdominal","3x20"],
    ["Mountain climber","30"],
    ["Afundo","3x10"],
    ["Flexão","3x10"],
    ["Polichinelo","40"]
  ];

  let treino=[];

  while(treino.length<nivel+2){
    const ex=banco[random(0,banco.length)];
    if(!treino.includes(ex)) treino.push(ex);
  }

  return treino;
}

// MOSTRAR
function mostrar(){
  elLista.innerHTML="";
  gerarMissao();

  const treino=gerarTreino();

  treino.forEach(t=>{
    const li=document.createElement("li");
    li.innerHTML=`<b>${t[0]}</b><br><small>${t[1]}</small>`;

    li.onclick=()=>{
      li.classList.toggle("concluido");
    };

    elLista.appendChild(li);
  });

  atualizar();
}

// CONCLUIR
function concluir(){
  document.querySelectorAll("li").forEach(li=>li.classList.add("concluido"));

  let feitos=parseInt(localStorage.getItem("feitos"))||0;
  feitos++;

  localStorage.setItem("feitos",feitos);

  let nivel=parseInt(localStorage.getItem("nivel"))||1;
  if(feitos%3===0) nivel++;

  localStorage.setItem("nivel",nivel);

  atualizarStreak();
  falar("Treino concluído");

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

// GRAFICO
function desenharGrafico(){
  const ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,300,150);

  let feitos=parseInt(localStorage.getItem("feitos"))||0;

  for(let i=0;i<feitos;i++){
    ctx.fillStyle="#00c6ff";
    ctx.fillRect(i*25,150-100,20,100);
  }
}

// RESET
function resetar(){
  if(confirm("Apagar todo progresso?")){
    localStorage.clear();

    const ctx=canvas.getContext("2d");
    ctx.clearRect(0,0,300,150);

    document.getElementById("ring").style.setProperty("--progress","0%");
    document.getElementById("ringText").innerText="0%";

    elStreak.innerText="🔥 Streak: 0";

    mostrar();
  }
}

// EVENTOS
document.getElementById("btnNovo").onclick=mostrar;
document.getElementById("btnConcluir").onclick=concluir;
document.getElementById("btnReset").onclick=resetar;

// START
mostrar();