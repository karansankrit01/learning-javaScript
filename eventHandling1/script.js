// let main=document.querySelector('#main');
// window.addEventListener('keydown',function(e){
//     if(e.key===" "){
//         main.textContent="Space";
//     }else{
//         main.textContent=e.key;

//     }
// })


let btn = document.querySelector('#btn');
let fileinp = document.querySelector('#fileinp');
btn.addEventListener("click",function(){
    fileinp.click();
   
})
fileinp.addEventListener("change",function(e){
    const file=e.target.files[0];
    if(file){
        btn.textContent=file.name;
    }
})