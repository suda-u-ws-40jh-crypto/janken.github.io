import { winLose } from "./winLose.js";

const buttons = document.querySelectorAll(".playerHand button");
let clicking = false;
const sleep = (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms));
};

buttons.forEach((button) => {
    button.addEventListener("click",async () => {
        if (clicking === false){
            clicking = true;
            await winLose(button);
            clicking = false;
        }
    });
});
