const count = document.querySelector('.count');
const countdown = document.querySelector('.countdown');
const pausa = document.querySelector('.pausa');
const reset = document.querySelector('.reset');

let interval;

countdown.addEventListener('click', ()=>{
    clearInterval(interval);
    interval = setInterval(()=>{
        if (count.value > 0){
            count.value--;
        } else {
            clearInterval(interval);
        }
    }, 1000);
});

pausa.addEventListener('click', ()=>{
    clearInterval(interval);
});

reset.addEventListener('click', ()=>{
    clearInterval(interval);
    count.value = '';
});