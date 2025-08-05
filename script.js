const choices = document.querySelectorAll(".choice")
const userScore = document.querySelector("#user-score")
const compScore = document.querySelector("#comp-score")
const msg = document.querySelector(".msg")
const whoWin = document.querySelector("#whoWin")
const userMove = document.querySelector("#user-move")
const compMove = document.querySelector("#comp-move")



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        compGame(userChoice)
        console.log(userChoice)
    })
})


const genCompChoice = () => {
    const choose = ["Rock", "Paper", "Scissors"]
    const randomOne = Math.floor(Math.random() * 3);
    return choose[randomOne]
}


const compGame = (userChoice) => {
    const compChoice = genCompChoice();
    if (userChoice === compChoice) {
        drawGame(userChoice, compChoice);
    }
    else {
        let userWin = true;
        if (userChoice === "Rock") {
            userWin = compChoice == "Paper" ? false : true;
        } else if (userChoice === "Paper") {
            userWin = compChoice == "Scissors" ? false : true;
        } else {
            userWin = compChoice == "Rock" ? false : true;
        }
        showWinner(userChoice, compChoice, userWin)
    }
}

let user_Score = 0;
let comp_score = 0;

const showWinner = (userChoice, compChoice, userWin) => {
    if (userWin) {
        user_Score++;
        userScore.innerText = user_Score;
        msg.innerText = "You won the Game"
        // msg.style.color = "green"
        msg.classList.add("green")
        msg.classList.remove("red")
        msg.classList.remove("blue")
        whoWin.classList.remove("hide")
        whoWin.classList.add("unhide")
        whoWin.innerText = `Your: ${userChoice} beats the Comp: ${compChoice}`;
        userMove.innerText = `${userChoice}`
        compMove.innerText = `${compChoice}`
    }
    else {
        comp_score++
        compScore.innerText = comp_score;
        msg.innerText = "You lose the Game";
        // msg.style.color = "red";
        msg.classList.add("red")
        msg.classList.remove("blue")
        msg.classList.remove("green")
        whoWin.classList.remove("hide");
        whoWin.classList.add("unhide");
        whoWin.innerText = `Your: ${userChoice} Beaten by Comp: ${compChoice}`;
        userMove.innerText = `${userChoice}`
        compMove.innerText = `${compChoice}`
    }
}


const drawGame = (userChoice, compChoice) => {
    msg.innerText = `Game was Draw`;
    // msg.style.color = "blue";
    msg.classList.add("blue")
    msg.classList.remove("red")
    msg.classList.remove("green")
    whoWin.innerText = `You and Comp Choose Same : ${userChoice}`;
    whoWin.classList.remove("hide");
    whoWin.classList.add("unhide");
    userMove.innerText = `${userChoice}`
    compMove.innerText = `${compChoice}`
}



