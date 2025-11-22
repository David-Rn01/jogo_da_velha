const cellElement = document.querySelectorAll("[data-cell]")
const board = document.querySelector("[data-board]")
const winningMessageTextElement = document.querySelector("[data-winning-message-text]")
const winningMessage = document.querySelector("[data-winning-message]")
const restartButton = document.querySelector("[data-restart-button]")

let isCircleTurn;

//lista de posições dos elementos para definir a vitória
winningCombinations = [
    [0, 1, 2], // linha cima
    [6, 7, 8], // linha baixo
    [3, 4, 5], // linha do meio
    [0, 3, 6], // coluna esquerda
    [1, 4, 7], // coluna central
    [2, 5, 8], // coluna direita
    [0, 4, 8], // diagonal \
    [2, 4, 6]  // diagonal /
]

//definir os valores padrões do jogo e começar
const startGame = () => {
    for (const cell of cellElement){
        board.classList.remove("circle")
        cell.classList.remove("circle"); //remove a classe circle das células sempre que o jogo inicia
        cell.classList.remove("x"); //remove a classe x das células sempre que o jogo inicia
        cell.removeEventListener("click", handleClick)
        cell.addEventListener('click', handleClick, {once: true});
    }

    isCircleTurn = false;
    board.classList.add("x")
    winningMessage.classList.remove("show-winning-message"); //remove a tela de end game sempre que o jogo inicia
}

//Chama a tela de fim de jogo
const endGame = (isDraw) => { //recebe se será empate ou vitória
    //confere se é empate
    if (isDraw){
        winningMessageTextElement.innerText = 'Empate!'; //muda o texto para Empate
    } else{ //caso alguém tenha vencido
        winningMessageTextElement.innerText = isCircleTurn ? "O Venceu!" : "X Venceu!"; //confere de quem é o turno e muda a mensagem para Vitória
    }

    //Ativa a tela de end game
    winningMessage.classList.add("show-winning-message");
}

//método para checar vitória
const checkForWin = (currentPlayer ) => { //current player refenrencia a classe atual do board (x ou circle)
    //Chega todas as combinações
    return winningCombinations.some((combination => {
        //pega o index de cada combinação
        return combination.every((index) => {
            //checa se todos os elementos da combinação tem o mesmo index identificado no currentPlayer
            return cellElement[index].classList.contains(currentPlayer);
        });
    }));
}

//Método para checar empate
const CheckForDraw = () => {
    return [... cellElement].every((cell) => { //verifica se todas as células já possuem a classe x ou circle
        return cell.classList.contains('circle') || cell.classList.contains('x');
    })
}

//cria uma função para adicionar o elemento X ou O na cell
const Jogar = (cell, classToAdd) => {
    cell.classList.add(classToAdd);
}

//cria uma função para mudar o turno
const mudarTurno = () => {
    isCircleTurn = !isCircleTurn;

    //evita que seja empilhado classes no elemento html
    board.classList.remove('x');
    board.classList.remove('circle');

    //adiciona a classe ao bloco, também mudando os ícones
    if (isCircleTurn){
        board.classList.add('circle')
    } else{
        board.classList.add('x')
    }
}

const handleClick = (e) => {
    //colocar a marca X ou circle
    const cell = e.target;
    //se for o turno do circulo adiciona a classe circle, caso contrário adiciona o x
    const classToAdd = isCircleTurn ? 'circle' : 'x';

    Jogar(cell, classToAdd);

    //Checar por vitória
    const isWin = checkForWin(classToAdd);
    //Verificar por empate
    const isDraw = CheckForDraw();
    if (isWin){
        endGame(false);
    } else if (isDraw){
        endGame(true);
    } else{
        //Mudar Símbolo
        mudarTurno();
    }

}

startGame();

restartButton.addEventListener("click", startGame);