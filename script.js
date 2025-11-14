

function unlock() {
    const input = document.getElementById("pass-input").value;
    const correctPassword = "1234";
    if (input === correctPassword) {
    document.getElementById("password-screen").style.display = "none";
    document.getElementById("content").style.display = "block";
    startTyping();
    createParticles();
    } else {
    alert("Wrong password!");
    }
    }
    
    
    // Love letter typing effect
    const message = "My love, you are the reason the world feels soft, safe, and meaningful. Every heartbeat, every breath of mine belongs to you.";
    let i = 0;
    function startTyping() {
    const letterElem = document.getElementById('love-letter');
    if(i < message.length){
    letterElem.innerHTML += message.charAt(i);
    i++;
    setTimeout(startTyping, 50);
    }
    }
    
    
    // Music toggle (optional)
    const bgMusic = document.getElementById('bg-music');
    function toggleMusic() {
    if(bgMusic.paused) bgMusic.play();
    else bgMusic.pause();
    }
    
    
    // Background particles
    function createParticles() {
    const hero = document.querySelector('.hero');
    for(let j=0;j<30;j++){
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random()*100 + 'vw';
    particle.style.width = particle.style.height = Math.random()*15+5+'px';
    particle.style.animationDuration = Math.random()*5+5 + 's';
    hero.appendChild(particle);
    }
    }