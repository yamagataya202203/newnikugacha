const scenes = [
  document.getElementById("scene1"),
  document.getElementById("scene2"),
  document.getElementById("scene3"),
  document.getElementById("scene4"),
  document.getElementById("scene5")
];

const flash = document.getElementById("flash");
const white = document.getElementById("white");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const gacha = [
  ["本日の会計\n5,000円割引",0.05,"LR"],
  ["本日の会計\n3,000円割引",0.3,"UR"],
  ["本日のお会計\n1,000円割引",7,"SSR"],
  ["次回来店時\n商品券\n10,000円",0.05,"LR"],
  ["次回来店時\n商品券\n5,000円",0.3,"UR"],
  ["次回来店時\n商品券\n3,000円",6,"SSR"],
  ["次回来店時\n特選5種盛り\n or \n赤身5種盛り\nプレゼント",0.3,"UR"],
  ["次回来店時\n特選3種盛り\n or \n赤身3種盛り\nプレゼント",2,"SSR"],
  ["次回来店時\n和牛ハラミ\n or \n特上ロース\n or \n特上カルビ\nプレゼント",3,"SSR"],
  ["次回来店時\n和牛ハラミ 炙り刺し\n or \n特上ロース炙り刺し\n or \n特上カルビ 炙り刺し\nプレゼント",3,"SSR"],
  ["次回来店時\n柔らか上タン\n or \n上ロース\n or \n上カルビ\nプレゼント",16,"N"],
  ["次回来店時\n飲める炙りユッケ\n or \n赤身（薄切り）炙りユッケ\nプレゼント",30,"N"],
  ["次回来店時\n炙り赤身刺し\n or \n炙り赤身たたき\nプレゼント",16,"N"],
  ["次回来店時\n和牛上赤身炙り刺し\nプレゼント",16,"N"],
];

function draw(){
  let sum = 0;
  const r = Math.random()*100;
  for(let i=0;i<gacha.length;i++){
    sum += gacha[i][1];
    if(r <= sum) return gacha[i];
  }
}

function show(n){
  scenes.forEach(s=>s.classList.remove("show"));
  scenes[n].classList.add("show");
}

function getRank(text){
  if(text.includes("5,000円割引") || text.includes("10,000円")) return "LR";
  if(text.includes("3,000円割引") || text.includes("5,000円")|| text.includes("特選5種盛り")) return "UR";
  if(text.includes("3,000円") || text.includes("1,000円割引")|| text.includes("特選3種盛り")|| text.includes("和牛ハラミ")) return "SSR";
  return "NORMAL";
}

function setFlash(rank){
  flash.className = "";

  if(rank === "LR") flash.classList.add("flash-rainbow");
  else if(rank === "UR") flash.classList.add("flash-gold");
  else if(rank === "SSR") flash.classList.add("flash-red");
  else flash.classList.add("flash-white");

  flash.classList.add("flash-active");
}

btn.onclick = () => {

  // ★押した瞬間に強発光
  btn.classList.add("btn-press");

  btn.style.display = "none";

  const resultData = draw();
  const text = resultData[0];
  const rank = getRank(text);

  show(1);
  setTimeout(()=>show(2),1800);
  setTimeout(()=>show(3),3500);

  setTimeout(()=>setFlash(rank),4200);
  setTimeout(()=>white.classList.add("white-active"),4700);

  setTimeout(()=>{
    white.style.opacity = "0";
  },5800);

  setTimeout(()=>{
    show(4);
    result.textContent = text;
  },6200);
};