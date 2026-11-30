export const winLose = async (button) => {
    let computerHandImageFile = ("./images/waiting.png");
    let playerHandImageFile = ("./images/waiting.png");
    let playerHandImageArea = document.querySelector("#playerhand img");
    let computerHandImageArea = document.querySelector("#computerhand img");
    computerHandImageArea.src = computerHandImageFile;
    playerHandImageArea.src = playerHandImageFile;
    const playerHand = button.value;
    const randomnumber = Math.floor(Math.random() * (2 + 1));
    const sleep = (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms));
    };
    let game = "";
    let computerHand = "";
    switch (randomnumber){
        case 0:
            computerHand = "rock";
            break;
        case 1:
            computerHand = "scissors";
            break;
        case 2:
            computerHand = "paper";
            break;
    }
    if (playerHand === "scissors"){
        if (computerHand === "paper"){
            game = "あなたの勝ち";
        }else if (computerHand === "rock"){
            game = "あなたの負け";
        }else{
            game = "あいこ";
        }
    }else if (playerHand === "paper"){
        if (computerHand === "rock"){
            game = "あなたの勝ち";
        }else if (computerHand === "scissors"){
            game = "あなたの負け";
        }else{
            game = "あいこ";
        }
    }else if(playerHand === "rock"){
        if (computerHand === "scissors"){
            game = "あなたの勝ち";
        }else if (computerHand === "paper"){
            game = "あなたの負け";
        }else{
            game = "あいこ";
        }
    }
    computerHandImageFile = ("./images/" + computerHand + ".png");
    playerHandImageFile = ("./images/" + playerHand + ".png");
    await sleep(750);
    document.getElementById("resultArea").textContent = game;
    playerHandImageArea = document.querySelector("#playerhand img");
    computerHandImageArea = document.querySelector("#computerhand img");
    computerHandImageArea.src = computerHandImageFile;
    playerHandImageArea.src = playerHandImageFile;
};
