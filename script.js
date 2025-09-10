let boxes = document.querySelectorAll(".box");
let msg=document.querySelector(".msg");
let msgContainer=document.querySelector(".msg-container");
let newGameBtn=document.querySelector("#new-btn");
let resetBtn=document.querySelector("#reset-btn");

let turnO=true;
let count=0;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
         box.disabled=true;
         count++;
       let isWin =  checkWinner();
         if(count===9 && !isWin ){
                gameDraw();
         }
    });
});

const resetGame=()=>{
    turnO=true;
     count=0;
     enabledBoxes();
     msgContainer.classList.add("hide");
};

const winPatterns= [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6],
     ];

 const gameDraw=()=>{
        msg.innerText=`OoPs! Game is Draw.`;
        msgContainer.classList.remove("hide");
        disabledBoxes();
  };
const disabledBoxes=()=>{
      for(let box of boxes){
        box.disabled=true;
      }
};
const enabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
      }
};
const showWinner=(winner)=>{
    msg.innerText=`Winner is "${winner}"`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};
const checkWinner=()=>{
    for(let pattern of winPatterns){
      let position1 =boxes[pattern[0]].innerText;
      let position2 =boxes[pattern[1]].innerText;
      let position3 =boxes[pattern[2]].innerText;
    if(position1 !=""&& position2!=""&& position3!="")
    {
        if(position1===position2 && position2===position3)
        {
            showWinner(position1);
            return true;
        }
    }
   }
};
 
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);