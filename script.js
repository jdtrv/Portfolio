const switchBtn = document.getElementById('switch');
const mode = document.querySelector('.mode');

switchBtn.addEventListener('change' , ()=>{

    if(switchBtn.checked){
        document.body.classList.add('light');
        mode.innerHTML='light'
    }else{
        document.body.classList.remove('light');
        mode.innerHTML='dark'
    } 
})
