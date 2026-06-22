/*------------------------ Cached Element References ------------------------*/
const numberElement = document.querySelectorAll('.number')
const opretorElement = document.querySelectorAll('.operator')
const equalsElement = document.querySelector('.equals')
const displayElement = document.querySelector('.display')
/*-------------------------------- Constants --------------------------------*/

console.log(numberElement)
console.log(opretorElement)
console.log(equalsElement)
console.log(displayElement)

let number1 = null
let number2 = null
let opretor = null
let result = null

/*-------------------------------- Functions --------------------------------*/
function handleNumber(event) {
    console.log(`clicked on ${event.target.textContent}`)
    if (!number1 && !number2 && !opretor) {
        number1 = event.target.textContent
        displayElement.textContent = number1

    }
    else if (number1 && !number2 && !opretor) {
        number1 = number1 + event.target.textContent
        displayElement.textContent = number1

    }
    if (number1 && !number2 && opretor) {
        number2 = event.target.textContent
        displayElement.textContent = number2

    }
    else if (number1 && number2 && opretor) {
        number2 = number2 + event.target.textContent
        displayElement.textContent = number2

    }
}
function handleOretor(event) {
    console.log(`clicked on ${event.target.textContent}`)
    if (number1 && !opretor && !number2) {
        opretor = event.target.textContent
        displayElement.textContent = opretor
    }
    else if (number1 && opretor && !number2) {
        opretor = event.target.textContent
        displayElement.textContent = opretor

    }
    if (event.target.textContent === 'C') {
        number1 = null
        number2 = null
        opretor = null
        result = null
        displayElement.textContent = ''
        return
    }
    console.log('number1:${number1}')
    console.log('number2:${number2}')
    console.log('opreator:${opreator}')
}
function handleEquals(event) {
    console.log(`clicked on ${event.target.textContent}`)

    console.log('equals is clicked')

    if (opretor === '*') {
        result = Number(number1) * Number(number2)
    }

    if (opretor === '/') {
        result = Number(number1) / Number(number2)
    }

    if (opretor === '-') {
        result = Number(number1) - Number(number2)
    }

    if (opretor === '+') {
        result = Number(number1) + Number(number2)
    }
    displayElement.textContent = result


}

/*-------------------------------- Variables --------------------------------*/
/*----------------------------- Event Listeners -----------------------------*/
equalsElement.addEventListener('click', handleEquals)

for (let oneNumberElement of numberElement) {
    oneNumberElement.addEventListener('click', handleNumber)
}
for (let oneOperator of opretorElement) {
    oneOperator.addEventListener('click', handleOretor)
}



