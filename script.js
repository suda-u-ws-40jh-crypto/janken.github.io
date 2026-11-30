import { winLose } from "./winLose.js";

const buttons = document.querySelectorAll(".playerHand button");
let clicking = false;

buttons.forEach((button) => {
    button.addEventListener("click",async () => {
        if (clicking === false){
            clicking = true;
            await winLose(button);
            clicking = false;
        }
    });
});
