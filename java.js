let num1 = document.getElementById("input1")
let num2 = document.getElementById("input2")
let bot = document.getElementById("boton1")
let bot2 = document.getElementById("boton2")
let  bot3 = document.getElementById("boton3")
let bot4 = document.getElementById("boton4")
let resultado
let tex= document.getElementById("parrafo")

bot.addEventListener("click",suma)


function suma () {
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)

    resultado = n1 + n2 


    tex.textContent = resultado
}


bot2.addEventListener("click",resta)

function resta () {
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)

    resultado = n1 - n2 


    tex.textContent = resultado
}

bot3.addEventListener("click",multiplicar)

function multiplicar () {
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)

    resultado = n1 * n2 


    tex.textContent = resultado
}


bot4.addEventListener("click",dividir)

function dividir () {
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)

    resultado = n1 / n2 


    tex.textContent = resultado
}

