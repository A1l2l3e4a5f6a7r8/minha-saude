function mostrar(secao){

document.querySelectorAll(".card").forEach(c=>{
c.classList.add("hidden")
})

document.getElementById(secao).classList.remove("hidden")

}

let copos = 0

function atualizarBarra(){
let porcentagem = (copos/8)*100
document.getElementById("barra").style.width = porcentagem + "%"
}

function criarCopos(){

let area = document.getElementById("copos")

for(let i=1;i<=8;i++){

let btn = document.createElement("button")

btn.innerText="Copo "+i

btn.onclick = function(){

if(copos < 8){
copos++
atualizarBarra()
}

}

area.appendChild(btn)

}

}

function dormi(){
document.getElementById("resultadoSono").innerText="Perfeito! Seu corpo agradece 💖"
}

function naoDormi(){
document.getElementById("resultadoSono").innerText="Tente descansar mais hoje 😴"
}

criarCopos()