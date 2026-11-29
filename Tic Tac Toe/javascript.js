let mesgcon=document.querySelector(".mesg-con");
let mesg=document.querySelector(".mesg");
let newbut=document.querySelector(".newbut");
let box=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");

let turnO=true;
let count=0;
let winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const disableBox=()=>{
    for(let i of box)
    {
        i.disabled=true;
    }
};
const enableBox=()=>{
    for(let i of box)
    {
        i.disabled=false;
        i.innerText="";
        i.style.color="";
    }
}



const showWinner=(winner)=>{
    mesg.innerText=`Congratulation, the winner is ${winner}`;
    mesg.style.color=(winner==='X')? "red":"";
    mesgcon.classList.remove("hide");
    disableBox();
}

const showDraw=()=>{
    mesg.innerText="Game Draw!,Play again!";
    mesg.style.color="Yellow";
    mesgcon.classList.remove("hide");
    disableBox();
}
const checkWinner=()=>{
    for(let i of winPattern)
    {
        let pos1=box[i[0]].innerText;
        let pos2=box[i[1]].innerText;
        let pos3=box[i[2]].innerText;

        if(pos1 != ""&&pos2 != ""&&pos3 != "")
        {
            if(pos1==pos2 && pos2==pos3)
            {
                showWinner(pos1);
                return true;
            }
        }
        
    }
    return false;
};

const resetgame=()=>{
    turnO=true;
    count=0;
    enableBox();
    mesgcon.classList.add("hide");
}

box.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO==true)
        {
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            box.style.color="red";
            turnO=true;        
        }
        box.disabled=true;

        count++;
        let isWinner=checkWinner();
        if(count===9 && !isWinner)
        {
            showDraw();
        }
    });
});



newbut.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);