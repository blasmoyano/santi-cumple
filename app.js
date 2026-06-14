// ==========================================================================
// CONFIGURATION & SETUP
// ==========================================================================
const PARTY_DATE = new Date("2026-09-06T12:00:00-03:00"); // GMT-3 Argentina/Uruguay
const WHATSAPP_PHONE = "5491123456789"; // Example number, user can replace

// ==========================================================================
// COUNTDOWN TIMER
// ==========================================================================
function updateCountdown() {
    const now = new Date().getTime();
    const target = PARTY_DATE.getTime();
    const distance = target - now;

    const daysBox = document.getElementById("days-box");
    const hoursBox = document.getElementById("hours-box");
    const minutesBox = document.getElementById("minutes-box");
    const secondsBox = document.getElementById("seconds-box");

    if (!daysBox || !hoursBox || !minutesBox || !secondsBox) return;

    if (distance < 0) {
        // Event has started
        daysBox.innerText = "00";
        hoursBox.innerText = "00";
        minutesBox.innerText = "00";
        secondsBox.innerText = "00";
        document.querySelector(".countdown-section h2").innerText = "¡La fiesta ya empezó! 🎉";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const padZero = (num) => String(num).padStart(2, '0');

    // Update contents and add a subtle bounce if value changed
    updateValue(daysBox, padZero(days));
    updateValue(hoursBox, padZero(hours));
    updateValue(minutesBox, padZero(minutes));
    updateValue(secondsBox, padZero(seconds));
}

function updateValue(element, newValue) {
    if (element.innerText !== newValue) {
        element.innerText = newValue;
        element.classList.remove("pulse");
        void element.offsetWidth; // Trigger reflow
        element.classList.add("pulse");
    }
}

// Start Countdown Interval
setInterval(updateCountdown, 1000);
updateCountdown();

// ==========================================================================
// SYNTHETIC BIRD SOUNDS (Web Audio API)
// ==========================================================================
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playBirdChirp() {
    initAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    
    // Create oscillator and gain nodes for a friendly "Lorito Pepe" note pattern
    // Melody: A quick happy bird whistle sequence (Pío Pío!)
    const notes = [
        { time: 0.0, duration: 0.15, startFreq: 880, endFreq: 1760 },  // C6 to C7 sweep
        { time: 0.2, duration: 0.15, startFreq: 987, endFreq: 1975 },  // B5 to B6 sweep
        { time: 0.4, duration: 0.3, startFreq: 1320, endFreq: 1560 }   // Whistle hold
    ];

    notes.forEach(note => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'triangle'; // Smooth, warm tone (flute/whistle like)
        
        // Pitch sweep
        osc.frequency.setValueAtTime(note.startFreq, now + note.time);
        osc.frequency.exponentialRampToValueAtTime(note.endFreq, now + note.time + note.duration);
        
        // Envelope
        gainNode.gain.setValueAtTime(0.01, now + note.time);
        gainNode.gain.linearRampToValueAtTime(0.15, now + note.time + 0.05); // Fade in
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + note.time + note.duration); // Fade out
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start(now + note.time);
        osc.stop(now + note.time + note.duration);
    });
}

const pepeImage = document.getElementById("pepe-interactive");
const speechBubble = document.getElementById("speech-bubble");

if (pepeImage && speechBubble) {
    pepeImage.addEventListener("click", () => {
        playBirdChirp();
        
        // Change speech bubble text temporarily
        const originalText = speechBubble.innerText;
        const expressions = [
            "¡Pío pío! 🦜🎵",
            "¡La granja es genial!",
            "¡Cumplo dos! 🎂",
            "¡A bailar, Santi!",
            "¡Lorito Pepe canta! 🎶"
        ];
        const randomExpr = expressions[Math.floor(Math.random() * expressions.length)];
        
        speechBubble.innerText = randomExpr;
        
        // Add a wiggling effect
        pepeImage.style.transform = "scale(1.1) rotate(15deg)";
        
        setTimeout(() => {
            pepeImage.style.transform = "";
        }, 300);
        
        setTimeout(() => {
            speechBubble.innerText = originalText;
        }, 3000);
    });
}

// ==========================================================================
// FALLING LEAVES & FEATHERS BACKGROUND
// ==========================================================================
const leavesContainer = document.getElementById("leaves-container");

function spawnFallingElement() {
    if (!leavesContainer) return;
    
    // Max particles on screen to avoid performance issues
    if (leavesContainer.childElementCount > 25) return;

    const el = document.createElement("div");
    const isFeather = Math.random() > 0.4;
    
    el.className = isFeather ? "feather" : "leaf";
    
    // Random styling properties
    const size = Math.floor(Math.random() * 16) + 12; // 12px to 28px
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.left = `${Math.random() * 100}vw`;
    
    // Choose colors matching the theme
    let color;
    if (isFeather) {
        // Red or yellow feathers
        color = Math.random() > 0.5 ? "var(--color-pepe-red)" : "var(--color-yellow)";
    } else {
        // Green leaves
        color = Math.random() > 0.5 ? "var(--color-green-primary)" : "var(--color-green-light)";
    }
    
    // Draw leaves/feathers using inline SVG
    if (isFeather) {
        el.innerHTML = `
            <svg viewBox="0 0 24 24" fill="${color}">
                <path d="M2.8 21.2c-.4-.4-.4-1 0-1.4l15.6-15.6c.4-.4 1-.4 1.4 0s.4 1 0 1.4L4.2 21.2c-.4.4-1 .4-1.4 0zm8.5-8.5l-4.2 1.4M15.6 7l-2.8 1.4m5.6-4.2a3 3 0 0 0-4.2 4.2"/>
            </svg>
        `;
    } else {
        el.innerHTML = `
            <svg viewBox="0 0 24 24" fill="${color}">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5V12h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1V8.5c0-.28.22-.5.5-.5s.5.22.5.5V11h1c.28 0 .5.22.5.5s-.22.5-.5.5h-1v4.5z" style="display:none;"/>
                <path d="M17 8c-3.5 0-7 2-8.5 5.5S8 20.5 8 20.5s6.5.5 8.5-3S17 11.5 17 8z"/>
            </svg>
        `;
    }

    const duration = Math.random() * 6 + 6; // 6s to 12s
    el.style.animationDuration = `${duration}s`;
    
    leavesContainer.appendChild(el);

    // Remove element when animation ends
    setTimeout(() => {
        el.remove();
    }, duration * 1000);
}

// Spawn timer
setInterval(spawnFallingElement, 800);

// ==========================================================================
// CONFETTI EXPLOSION SYSTEM
// ==========================================================================
function triggerConfetti() {
    const colors = [
        'var(--color-pepe-red)',
        'var(--color-yellow)',
        'var(--color-sky-blue)',
        'var(--color-green-primary)',
        '#FF69B4', // Pink
        '#8A2BE2'  // Purple
    ];
    
    const count = 120;
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'confetti-particle';
        
        // Spawn from center-bottom of screen (or click relative)
        particle.style.left = '50%';
        particle.style.top = '70%';
        
        // Random destination offsets
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 300 + 100; // Speed distance
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity - 200; // Add upward bias
        
        particle.style.setProperty('--x', `${x}px`);
        particle.style.setProperty('--y', `${y}px`);
        
        // Design characteristics
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.floor(Math.random() * 10) + 6; // 6px to 16px
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random border radius for different shapes
        if (Math.random() > 0.5) {
            particle.style.borderRadius = '0px'; // squares
        } else if (Math.random() > 0.5) {
            particle.style.borderRadius = '50%'; // circles
        } else {
            particle.style.borderRadius = '3px'; // rectangles
        }
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1500);
    }
}

// ==========================================================================
// UTILITIES: ADD TO CALENDAR (Google Calendar Link)
// ==========================================================================
const btnAddCalendar = document.getElementById("add-to-calendar");

if (btnAddCalendar) {
    btnAddCalendar.addEventListener("click", () => {
        // Format properties for Google Calendar URL template
        const title = encodeURIComponent("¡El Cumple de Santi! 🦜🎈");
        const details = encodeURIComponent("Acompáñanos a celebrar el segundo cumpleaños de Santi en la granja con el Lorito Pepe.");
        const location = encodeURIComponent("De las Boleadoras 3058, Ituzaingó");
        
        // 2026-09-06 12:00 to 15:00 (GMT-3) => UTC: 2026-09-06 15:00 to 18:00
        const dates = "20260906T150000Z/20260906T180000Z";
        
        const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
        
        window.open(googleCalendarUrl, "_blank");
    });
}

// ==========================================================================
// PASSWORD LOCK SYSTEM
// ==========================================================================
const LOCK_KEY = "CASLA";
const lockScreen = document.getElementById("lock-screen");
const lockInput = document.getElementById("lock-input");
const lockSubmit = document.getElementById("lock-submit");
const lockError = document.getElementById("lock-error");

// In-memory fallback for environments where localStorage is blocked (e.g. file:// in some browsers)
let sessionUnlocked = false;

function isPageUnlocked() {
    try {
        return localStorage.getItem("santi_invite_unlocked") === "true";
    } catch (e) {
        console.warn("localStorage block detected, falling back to session memory.", e);
        return sessionUnlocked;
    }
}

function setPageUnlocked(unlocked) {
    try {
        localStorage.setItem("santi_invite_unlocked", unlocked ? "true" : "false");
    } catch (e) {
        sessionUnlocked = unlocked;
    }
}

function checkUnlock() {
    if (isPageUnlocked()) {
        if (lockScreen) {
            lockScreen.classList.add("hidden");
        }
        document.body.classList.add("unlocked");
        document.body.style.overflow = ""; // Allow scrolling
        return true;
    }
    
    // Disable scrolling while locked
    document.body.classList.remove("unlocked");
    document.body.style.overflow = "hidden";
    return false;
}

// Perform check on load
const isUnlocked = checkUnlock();

if (!isUnlocked && lockSubmit && lockInput) {
    const handleLoginSubmit = () => {
        const value = lockInput.value.trim().toUpperCase();
        if (value === LOCK_KEY) {
            setPageUnlocked(true);
            if (lockScreen) {
                lockScreen.classList.add("hidden");
            }
            document.body.classList.add("unlocked");
            document.body.style.overflow = ""; // Restore scrolling
            
            // Trigger a happy audio & confetti check
            setTimeout(() => {
                triggerConfetti();
                playBirdChirp();
            }, 300);
        } else {
            // Show error
            if (lockError) lockError.style.display = "block";
            lockInput.classList.add("input-error");
            
            // Reset animations
            lockInput.style.animation = 'none';
            if (lockError) lockError.style.animation = 'none';
            void lockInput.offsetWidth; // Trigger reflow
            if (lockError) void lockError.offsetWidth; // Trigger reflow
            lockInput.style.animation = 'shake 0.4s ease-in-out';
            if (lockError) lockError.style.animation = 'shake 0.4s ease-in-out';
            
            lockInput.value = "";
            lockInput.focus();
        }
    };

    lockSubmit.addEventListener("click", handleLoginSubmit);
    lockInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            handleLoginSubmit();
        }
    });

    // Clear error style when user typing
    lockInput.addEventListener("input", () => {
        lockInput.classList.remove("input-error");
        if (lockError) lockError.style.display = "none";
    });
}
