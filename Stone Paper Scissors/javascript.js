let userScore=0;
let comScore=0;

let choice=document.querySelectorAll(".choice");
let mesg=document.querySelector("#mesg");
let resetBtn=document.querySelector("#re");

let userScorePara=document.querySelector("#you");
let comScorePara=document.querySelector("#com");

let draw=()=>{
    mesg.innerText="Game Draw!,Play again";
    mesg.style.backgroundColor="#2f3e46";
}
let comGenChoice=()=>{
    let choice=["stone","paper","scissors"];
    let random=Math.floor(Math.random(choice)*3);
    return choice[random];
}

let showWinner=(userWin,userChoice,comChoice)=>{
    if(userWin==true)
    {
        userScore++;
        userScorePara.innerText=userScore;
        mesg.innerText=`You Win! Your ${userChoice} beat ${comChoice}`;
        mesg.style.backgroundColor="green";
    }
    else{
        comScore++;
        comScorePara.innerText=comScore;
        mesg.innerText=`You Loss! ${comChoice} beat your ${userChoice}`;
        mesg.style.backgroundColor="red";
    }
}
let playGame=(userChoice)=>{
    let comChoice=comGenChoice();

    if(userChoice===comChoice)
    {
        draw();
    }
    else{
        let userWin=true;
        if(userChoice==="stone")
        {
            userWin= comChoice==="paper"? false:true;
        }
        else if(userChoice==="paper")
        {
            userWin= comChoice==="scissors"? false:true;
        }
        else{
            userWin= comChoice==="stone"? false:true;
        }
        showWinner(userWin,userChoice,comChoice);
    } 

}

choice.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});

let reset=()=>{
    userScore=0;
    comScore=0;
    mesg.innerText="Play again!";
    userScorePara.innerText=0;
    comScorePara.innerText=0;
}
resetBtn.addEventListener("click",reset);