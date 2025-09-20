let rand = parseInt(Math.random() * 100 + 1);

const submitbutton = document.querySelector('#subt');
const userinput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const lastResult = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const resultParas = document.querySelector('.resultParas');


const p = document.createElement('p');

let prevguess = [];
let numOfGuesses = 1;
let playGame = true;

if (playGame) {
    submitbutton.addEventListener('click', function (e){
        e.preventDefault()
        const guess  = parseInt(userinput.value)
        validateguess(guess)
    })
}

function validateguess(guess){
   if (isNaN(guess)) {
    alert("Please Enter A valid Number")
   }
   else if(guess < 1){
    alert("Please Enter a number more than 1")
   }
   else if(guess > 100){
    alert("Please Enter a number less than 100")
   }
   else{
    prevguess.push(guess)
    if (numOfGuesses === 11) {
        guessdisplay(guess);
        displaymsg(`Game Is Over. Random number was ${rand}`);
        endgame();
    }
    else{
        guessdisplay(guess);
        checkguess(guess);
    }
   }
}

function checkguess(guess){
     if (guess === rand) {
        displaymsg(`You Guessed it Right`);
        endgame()
     }
     else if(guess < rand)
     {
        displaymsg(`You Guessed is too low`);
     }
     else if (guess > rand) {
        displaymsg(`You Guessed is too high`);
     }
     
}

function guessdisplay(guess){
    userinput.value = '';
    guessSlot.innerHTML += `${guess},  `   ;
    numOfGuesses++  ;
    lastResult.innerHTML = `${11 - numOfGuesses}`  ;
}

function displaymsg(msg){
    lowOrHi.innerHTML = `<h2> ${msg} </h2>`
}

function endgame(){
    userinput.value = '';
    userinput.setAttribute('disabled', '');
    p.classList.add('button');
    p.innerHTML = `<h3 id = 'newgame'>Start New Game</h3>`;
    resultParas.appendChild(p)
    playGame = false
    newgame()
}

function newgame(){
    const newgamebutton= document.querySelector('#newGame')
    newgamebutton.addEventListener('click' , function(e){
        rand = parseInt(Math.random() * 100 + 1);
        prevguess=[]
        numOfGuesses = 1
        guessSlot.innerHTML = '' 
        lastResult.innerHTML = `${11 - numOfGuesses}`  ;
        userinput.removeAttribute('disabled')
        resultParas.removeChild('p')
        playGame = true
    })
}

