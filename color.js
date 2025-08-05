let btn = document.querySelector("button");
let div = document.querySelector("div");
let h2 = document.querySelector("h1 span");
let r,g,b;

function gcolor(){
    r=Math.floor(Math.random()*255);
    g=Math.floor(Math.random()*255);
    b=Math.floor(Math.random()*255);
    let colors=`rgb(${r}, ${g}, ${b})`;
    return colors;
}
btn.addEventListener("click",function(){
    let colour=gcolor();
    div.style.backgroundColor=colour;
    h2.innerText=colour;
});
const span = document.querySelector("h1 span");

span.onclick = function() {
  document.execCommand("copy");
}

span.addEventListener("copy", function(event) {
  event.preventDefault();
  if (event.clipboardData) {
    event.clipboardData.setData("text/plain", span.textContent);
    console.log(event.clipboardData.getData("text"))
  }
});