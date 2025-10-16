let homeScore = 0
let guestScore = 0

// fonction d'incrementation
function increment(team, points){
    if (team === "home"){
        homeScore += points
        document.getElementById("home-score").textContent = homeScore
    } else if (team === "guest"){
        guestScore += points
        document.getElementById("guest-score").textContent= guestScore
    }
}

// Relie les boutons à la fonction increment()
document.querySelectorAll('.btn[data-team][data-points]').forEach(btn => {
    btn.addEventListener('click', () => {
        const team = btn.dataset.team
        const points = parseInt(btn.dataset.points, 10)
        increment(team, points)
    })
})



//function timer
let timerSeconds = 0
let timerId = null

function renderTimer() {
    const mm = String(Math.floor(timerSeconds / 60)).padStart(2, '0')
    const ss = String(timerSeconds % 60).padStart(2, '0')
    document.getElementById('timer').textContent = `${mm}:${ss}`
}

function startGame() {
    if (timerId) return // éviter plusieurs timers
    timerId = setInterval(() => {
        timerSeconds += 1
        renderTimer()
    }, 1000)
}

function endGame() {
    if (timerId) {
        clearInterval(timerId)
        timerId = null
    }
}

// ➜ Relier les boutons Start / End
document.getElementById('start-game').addEventListener('click', startGame)
document.getElementById('end-game').addEventListener('click', endGame)

//function reset score
function resetGame() {
    homeScore = 0
    guestScore = 0
    document.getElementById("home-score").textContent = homeScore
    document.getElementById("guest-score").textContent = guestScore
}
document.getElementById("reset-game").addEventListener("click", resetGame)

//Reset Timer uniquement
function resetTimer() {
    timerSeconds = 0
    renderTimer()
    if (timerId) { 
        clearInterval(timerId)
        timerId = null
    }
}
document.getElementById("reset-timer").addEventListener("click", resetTimer)