const button=document.getElementById("increaseNumber");
 let num=document.getElementById("number");
   var sum=0;
function increaseNumber(){
    sum++;
    num.textContent=sum;
}
button.addEventListener("click",increaseNumber);


const button1=document.getElementById("decreaseNumber");
  function decreaseNumber(){
    sum--;
    num.textContent=sum;
  }
button1.addEventListener("click",decreaseNumber);