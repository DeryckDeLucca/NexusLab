gsap.registerPlugin(ScrollTrigger);

        function updateClock() {
            const now = new Date();
            const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
            const options = { weekday: 'long', day: 'numeric', month: 'short' };
            document.getElementById('js-time').textContent = timeStr;
            document.getElementById('js-date').textContent = now.toLocaleDateString('pt-BR', options);
        }
        setInterval(updateClock, 1000); updateClock();

        const phoneWrap = document.querySelector('#phone-wrap');
        const phoneObj = document.querySelector('#phone-obj');
        const glitch = document.querySelector('#screen-glitch-overlay');
        const uiFixer = document.querySelector('#ui-fixer');
        const repairUi = document.querySelector('#repair-ui');
        const repairBar = document.querySelector('#repair-bar');
        const screenSys = document.querySelector('#screen-sys');
        const finalScreen = document.querySelector('#final-screen');

        // RE-INTRODUZINDO O EFEITO DE QUEBRAR (INTRO)
        const introTl = gsap.timeline({ delay: 0.5 });
        introTl.to(glitch, { opacity: 0.6, duration: 0.1, repeat: 3, yoyo: true })
               .to(glitch, { opacity: 1, duration: 0.05 })
               .to(glitch, { opacity: 0, duration: 0.4 })
               .to(phoneObj, { x: 5, y: 5, duration: 0.05, repeat: 5, yoyo: true }, "-=0.5")
               .set(glitch, { display: 'none' });

        const mainTl = gsap.timeline({
            scrollTrigger: {
                trigger: "main", start: "top top", end: "bottom bottom", scrub: 1.5
            }
        });

        // 1 -> 2: Análise
        mainTl.to(phoneWrap, { left: "50%", duration: 2, ease: "expo.inOut" })
        .to(phoneObj, { rotateY: 160, scale: 1.15, duration: 2 }, "-=2")
        .to(uiFixer, { rotateY: -160, duration: 2 }, "-=2")
        .to(repairUi, { opacity: 1, duration: 0.5 }, "-=1")
        .to(repairBar, { width: "100%", duration: 2, ease: "none" }, "-=1")
        .to(".tech-card", { opacity: 1, x: 0, stagger: 0.3, duration: 1.5 }, "-=1.5");

        // 2 -> 3: Check
        mainTl.to(".tech-card", { opacity: 0, x: -30, duration: 1 })
        .to(phoneWrap, { left: "25%", duration: 2, ease: "expo.inOut" })
        .to(phoneObj, { rotateY: 340, rotateX: 10, scale: 0.9, duration: 2 }, "-=2")
        .to(uiFixer, { rotateY: -340, duration: 2 }, "-=2")
        .to(repairUi, { opacity: 0, duration: 0.3 }, "-=2")
        .to(screenSys, { opacity: 1, duration: 0.5 }, "-=1");

        // 3 -> 4: FINAL (Restauração Completa)
        mainTl.to(phoneWrap, { left: "75%", scale: 1.1, duration: 2.5, ease: "power3.inOut" })
        .to(phoneObj, { rotateY: 360, rotateX: 0, duration: 2 }, "-=2.5")
        .to(uiFixer, { rotateY: -360, duration: 2 }, "-=2.5")
        .to(finalScreen, { opacity: 1, duration: 0.8 })
        .to(screenSys, { opacity: 0, duration: 0.5 }, "-=1.3");

        gsap.to(phoneObj, { y: "-=10", duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });

        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) - 0.5;
            const y = (e.clientY / window.innerHeight) - 0.5;
            gsap.to(phoneWrap, { rotationY: x * 15, rotationX: -y * 15, duration: 1.5 });
        });