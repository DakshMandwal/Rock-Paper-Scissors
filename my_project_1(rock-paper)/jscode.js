let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

updateScoreElement();

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = '';

  if (playerMove === 'Scissors') {
    if (computerMove === 'Rock') {
      result = 'You lose.';
    } else if (computerMove === 'Paper') {
      result = 'You win.';
    } else if (computerMove === 'Scissors') {
      result = 'Tie.';
    }

  } else if (playerMove === 'Paper') {
    if (computerMove === 'Rock') {
      result = 'You win.';
    } else if (computerMove === 'Paper') {
      result = 'Tie.';
    } else if (computerMove === 'Scissors') {
      result = 'You lose.';
    }

  } else if (playerMove === 'Rock') {
    if (computerMove === 'Rock') {
      result = 'Tie.';
    } else if (computerMove === 'Paper') {
      result = 'You lose.';
    } else if (computerMove === 'Scissors') {
      result = 'You win.';
    }
  }

  if (result === 'You win.') {
    score.wins += 1;
  } else if (result === 'You lose.') {
    score.losses += 1;
  } else if (result === 'Tie.') {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score));

  updateScoreElement();

  
  showresult (result) ;

  document.querySelector('.js-moves')
    .innerHTML = `<p>You</p> <img src="${playerMove}.png" alt="icon"> 
  <img src="${computerMove}.png" alt="icon"> <p>Computer</p>`;
}

function updateScoreElement() {
  document.querySelector('.js-score')
    .innerHTML = `Wins: ${score.wins} , Losses: ${score.losses} , Ties: ${score.ties}`;
  document.querySelector('.js-moves').innerHTML = '';
  document.querySelector('.js-result').innerHTML = '';
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = 'Rock';
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = 'Paper';
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = 'Scissors';
  }

  return computerMove;
}
function resetscore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  stopautop();
  updateScoreElement();
}
let intval;
let play = true;
function autoplay() {
  if (play) {
    play = false;
    document.querySelector('.autop').innerHTML = 'Stop'
    intval = setInterval(() => {
      let pmove = pickComputerMove();
      playGame(pmove);
    }, 1000);
  }
  else {
    stopautop()
  }
}
function stopautop() {
  play = true;
  clearInterval(intval);
  document.querySelector('.autop').innerHTML = 'Auto Play';
}

document.body.addEventListener('keydown',(event) => {
  if (event.key === "r") {playGame('Rock')}
  else if (event.key === "p") {playGame('Paper')}
  else if (event.key === "s") {playGame('Scissors')}
  else {alert('invalid key press') ;}
})

let prev = "tie" ;
function showresult (result) {
  document.querySelector('.js-result').innerHTML = result;
  document.querySelector('.js-result').classList.remove(`${prev}`) ;  
  if (result === 'You win.') {
    document.querySelector('.js-result').classList.add(`win`) ;
    prev = 'win' ;
  }
  else if (result === 'You lose.') {
    document.querySelector('.js-result').classList.add(`lose`) ;
    prev = 'lose' ;
  } 
}
