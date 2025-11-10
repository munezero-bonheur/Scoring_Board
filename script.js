let displayel = document.getElementById("display-home")
let displayelGuest = document.getElementById("display-guest")
let point = 0
let pointGuest = 0
function homeScore1 () {
    point += 1 
    displayel.textContent = point
}

function homeScore2 () {
    point = point + 2
    displayel.textContent = point
}
function homeScore3 () {
    point += 3
    displayel.textContent = point
}
function guestScore1 () {
    pointGuest += 1
    displayelGuest.textContent = pointGuest
}

function guestScore2 () {
    pointGuest = pointGuest + 2
    displayelGuest.textContent = pointGuest
}

function guestScore3 () {
    pointGuest = pointGuest + 3
    displayelGuest.textContent = pointGuest
}