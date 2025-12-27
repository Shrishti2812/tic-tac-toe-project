let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let popup=document.querySelector(".pop-up");
let popupMessage=document.querySelector(".popup-message");
let playagain=document.querySelector(".play-again");
let turnO=true;
let moves=0;
const winningPattern=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];
const disablebtn=()=>{
   for(let box of boxes){
box.disabled=true;
    }
    };
const enablebtn=()=>{
   for(let box of boxes){
box.disabled=false;
box.innerText="";
    }
    }; 
const resetGame=()=>{
    turnO=true;
    moves=0;
enablebtn();
};
const showPopup=(message)=>{
    popup.style.visibility="visible";
    popupMessage.innerHTML=message;
    popup.style.display="flex";
 };

 playagain.addEventListener("click",()=>{
popup.style.display="none";
resetGame();
 });
 const checkWinner=()=>{
for (let pattern of winningPattern){
   let post1val=boxes[pattern[0]].innerText;
    let post2val=boxes[pattern[1]].innerText;
    let post3val=boxes[pattern[2]].innerText;
    if (post1val !="" && post2val!="" && post3val!=""){
        if (post1val==post2val && post2val==post3val){
         showPopup(`Congratulations,Winner is ${post1val}`);
            disablebtn();
     
        } }
      
}
};
const draw=()=>{
    console.log("draw");
      showPopup("It's a draw");  
      disablebtn();
    
};
boxes.forEach((box) => {
    box.addEventListener("click",()=>{     
        if(turnO){
            box.innerText="O";
            box.style.color="green";
            turnO=false;
        }else{
            box.innerText="X";
            box.style.color="red";
            turnO=true;
        }
         
        box.disabled=true;
    
        moves++;
checkWinner();
       if( moves===9) {
        draw();}
    });
});
 
resetbtn.addEventListener("click",resetGame );