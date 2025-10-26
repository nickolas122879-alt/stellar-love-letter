
document.addEventListener('DOMContentLoaded', function() {
    const openLetterBtn = document.getElementById('openLetterBtn');
    const letterContainer = document.getElementById('letterContainer');
    const typedMessage = document.getElementById('typedMessage');
    const interactionBtn = document.getElementById('interactionBtn');
    const finalMessage = document.getElementById('finalMessage');
    const endingNote = document.createElement('div');
    endingNote.id = 'endingNote';
    endingNote.className = 'hidden mt-6 text-center text-sm text-gray-400 italic';
    endingNote.textContent = '“Talvez o amor comece assim — num clique que faz o coração sorrir.”';
    letterContainer.appendChild(endingNote);
    
    const message = `Oi, Chérie 💖

Eu podia só te mandar uma mensagem, mas preferi fazer algo que ficasse — igual ao que eu sinto por você.

Quando eu te conheci não estava esperando gostar de alguem muito menos me apaixonar, os dias ficaram mais leves, e o mundo parece mais bonito.  
Gosto de como tudo com você é simples até quando não é, amo nossoas momnetos sozinhos em que não falamos nada, acho que não deu pra perceber mas eu amo seus beijos, tanto os normais quanto os especiais kkkk, mesmo q vc não goste tanto.
Amo suas perfeições e seus 'defeitos' (que vc não tem mas pronto), por mim agente ficava das 9 da manha ate as 11 da noite abraçados igual na sexta.  

Que esse novo ciclo traga sorrisos, paz e muitos momentos incríveis — e que eu possa estar em alguns ou em todos eles. 💫

Com carinho,  
Nick`;

    // Audio element
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-happy-birthday-piano-1063.mp3');
    audio.volume = 0.3;
    openLetterBtn.addEventListener('click', function() {
        // Play background music
        audio.play();
        
        // Animate button
        gsap.to(openLetterBtn, {
            scale: 0.95,
            opacity: 0.8,
            duration: 0.2,
            onComplete: function() {
                openLetterBtn.classList.add('hidden');
                
                // Show letter container with animation
                letterContainer.classList.remove('hidden');
                gsap.from(letterContainer, {
                    opacity: 0,
                    y: 30,
                    duration: 1,
                    ease: "power2.out"
                });
                
                // Type message
                let i = 0;
                function typeWriter() {
                    if (i < message.length) {
                        typedMessage.textContent += message.charAt(i);
                        i++;
                        setTimeout(typeWriter, 50);
                    } else {
                        typedMessage.style.borderRight = 'none';
                        
                        // Show interaction button after delay
                        setTimeout(function() {
                            interactionBtn.classList.remove('hidden');
                            gsap.from(interactionBtn, {
                                y: 20,
                                opacity: 0,
                                duration: 0.5
                            });
                        }, 1000);
                    }
                }
                typeWriter();
            }
        });
    });
    interactionBtn.addEventListener('click', function() {
        // Cute touch effect before showing message
        gsap.to(interactionBtn, {
            scale: 0.95,
            duration: 0.2,
            onComplete: function() {
                // Heart burst animation
                for (let i = 0; i < 15; i++) {
                    setTimeout(() => {
                        createFloatingHeart();
                    }, i * 100);
                }
                
                // Play cute sound effect
                const cuteSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-jump-coin-216.mp3');
                cuteSound.volume = 0.3;
                cuteSound.play();

                // Hide button with bounce effect
                gsap.to(interactionBtn, {
                    scale: 1.1,
                    opacity: 0,
                    duration: 0.3,
                    ease: "back.out(1.7)",
                    onComplete: () => {
                        interactionBtn.classList.add('hidden');
                    }
                });

                // Show final message with cute animation
                setTimeout(() => {
                    finalMessage.classList.remove('hidden');
                    endingNote.classList.remove('hidden');
                    
                    gsap.from([finalMessage, endingNote], {
                        y: 20,
                        opacity: 0,
                        duration: 0.6,
                        ease: "elastic.out(1, 0.5)",
                        stagger: 0.2
                    });
                    
                    // Continuous floating hearts
                    setInterval(() => {
                        if (document.querySelectorAll('.animate-float').length < 10) {
                            createFloatingHeart();
                        }
                    }, 800);
                }, 300);
            }
        });
    });
function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '<i data-feather="heart" class="text-pink-400"></i>';
        heart.className = 'absolute text-xl animate-float';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.top = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${Math.random() * 3 + 2}s`;
        document.body.appendChild(heart);
        feather.replace();
        
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
    
    // Create animated stars
    function addStars() {
        const starfield = document.getElementById('starfield');
        for (let i = 0; i < 200; i++) {
            const star = document.createElement('div');
            star.className = 'star absolute rounded-full bg-white';
            star.style.width = `${Math.random() * 2 + 1}px`;
            star.style.height = star.style.width;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.opacity = Math.random() * 0.5 + 0.1;
            star.style.animation = `twinkle ${Math.random() * 5 + 2}s infinite ease-in-out`;
            star.style.animationDelay = `${Math.random() * 5}s`;
            starfield.appendChild(star);
        }
    }
    
    addStars();
    
    // Add glow effect to title
    const title = document.querySelector('h1');
    setInterval(() => {
        const hue = Math.floor(Math.random() * 60) + 290; // pink/purple range
        title.style.textShadow = `0 0 10px hsl(${hue}, 100%, 70%)`;
    }, 2000);
});