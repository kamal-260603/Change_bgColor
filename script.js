const start = document.querySelector('#start');
const stop = document.querySelector('#stop');

function generateRandomColor(){
    let a = Math.ceil(0 + Math.random()*(255-0));
    let b = Math.ceil(0 + Math.random()*(255-0));
    let c = Math.ceil(0 + Math.random()*(255-0));
    return `rgb(${a},${b},${c})`;
}
let interval = null;
start.addEventListener('click',()=>{
    console.log("start clicked");
    if(!interval){
    interval  = setInterval(()=>{
        document.querySelector('body').style.backgroundColor = generateRandomColor();
    },1000);    
    }
});

stop.addEventListener('click',()=>{
    console.log('Stop clicked'); 
    clearInterval(interval);
    interval=null; 
});