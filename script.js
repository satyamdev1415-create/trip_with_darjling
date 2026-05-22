

window.addEventListener('load',()=>{

    setTimeout(()=>{
        document.getElementById('loader').style.display='none';
    },2000)

})


// Countdown

const targetDate = new Date("June 20, 2026 00:00:00").getTime();

setInterval(()=>{

    const now = new Date().getTime();

    const distance = targetDate - now;

    const days = Math.floor(distance / (1000*60*60*24));

    const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));

    const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));

    document.getElementById('days').innerHTML = days;
    document.getElementById('hours').innerHTML = hours;
    document.getElementById('minutes').innerHTML = minutes;

},1000)


// Dark Light Mode

const themeBtn = document.getElementById('themeBtn');

themeBtn.onclick = ()=>{
    document.body.classList.toggle('light-mode');
}


// Back To Top

const topBtn = document.getElementById('topBtn');

window.onscroll = ()=>{

    if(window.scrollY > 300){
        topBtn.style.display='block';
    }
    else{
        topBtn.style.display='none';
    }
}


topBtn.onclick = ()=>{

    window.scrollTo({
        top:0,
        behavior:'smooth'
    })
}


// Smooth Animation

const cards = document.querySelectorAll('.card,.place-card,.timeline-item');

window.addEventListener('scroll',()=>{

    cards.forEach(card=>{

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){
            card.style.opacity='1';
            card.style.transform='translateY(0px)';
        }

    })

})

cards.forEach(card=>{

    card.style.opacity='0';
    card.style.transform='translateY(50px)';
    card.style.transition='0.6s';

})
