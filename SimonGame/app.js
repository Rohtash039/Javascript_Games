let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "purple", "green", "red"];

let start=false;
let level=0;
let Highest_Score=0;

document.addEventListener('keypress', function(){
    if(start==false){
        console.log("game is started");
        start = true;

        levelup();

    }
})

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);
}

let h2 = document.querySelector('h2');

function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randcolor = btns[randIdx];
    let randbtn  = document.querySelector(`.${randcolor}`);
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameflash(randbtn);
}


function checkans(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length == gameSeq.length) setTimeout(levelup, 1000);
    }
    else{
        if(level>Highest_Score) Highest_Score = level;
        h2.innerHTML = `Game over! Your score was <b>${level}</b> <br> Highest Score is ${Highest_Score}  <br> Press any key to start`;
        document.querySelector('body').style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = "white";
        }, 150)
        reset();
    }
}

function btnprees(){
    // console.log("button was pressed");
    // console.log(this);
    userflash(this)
    let btn = this;
    let usercolor = this.getAttribute('id');
    userSeq.push(usercolor);
    // console.log("userseq arr is :", userSeq);
    checkans(userSeq.length-1);
}

let allbtns = document.querySelectorAll('.btn');

for(btn of allbtns){
    btn.addEventListener('click', btnprees);
}


function reset(){
    start = false;
    level=0;
    gameSeq= [];
}