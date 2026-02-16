
const score = document.querySelector('.score')

const humanResult = document.querySelector('#human-result')
const machineResult = document.querySelector('#machine-result')

let humanresultValue = 0
let machineresultValue = 0


function resetGame() {
    humanScore = 0;
    machineScore = 0;

    humanResult.innerHTML = 0;
    machineResult.innerHTML = 0;

    document.querySelector(".score").innerHTML = "  ";
}

const playHuman = (humanChoice) => {



    playTheGame(humanChoice, playMachine())
}



const playMachine = () => {
    const choices = ['pedra', 'papel', 'tesoura']
    const randonNumber = Math.floor(Math.random() * 3)


    return choices[randonNumber]
}


const playTheGame = (human, machine) => {

    console.log('Jogador:' + human + ' Máquina:' + machine)

    if (human === machine) {
        score.innerHTML = 'Deu Empate! &#x1F612;'
    }

    else if (human === 'papel' && machine === 'pedra'
        || human === 'pedra' && machine === 'tesoura'
        || human === 'tesoura' && machine === 'papel') {

        humanresultValue++
        humanResult.innerHTML = humanresultValue
        score.innerHTML = 'Você Ganhou! &#x1F604;'
    }
    else {

        machineresultValue++
        machineResult.innerHTML = machineresultValue
        score.innerHTML = 'Você Perdeu! &#x1F62D;'
    }

}
