/* ==========================================================================
   THE JOURNEY OF NAVEEN W.S. - JAVASCRIPT CONTROLLER
   Map Navigation, Pathfinding, SVG/Canvas Effects, and Web Audio Synth
   ========================================================================== */

// --- Region Data Configuration ---
const REGIONS = {
    1: {
        name: "Starter Village",
        description: "The beginning of Naveen's journey.",
        progress: "100%",
        achievement: "Adventurer Reborn",
        content: `
            <div class="village-about">
                <h4 class="font-cinzel" style="color: #702008; margin-bottom: 8px;">The Hero's Origins</h4>
                <p>Every legend has a beginning. Here in the Starter Village, <strong>Naveen W.S</strong> took his first steps into the vast world of technology.</p>
                <div class="scroll-quote" style="margin: 15px 0; padding: 10px; border-left: 3px solid #8b5a2b; font-style: italic; background: rgba(139,90,43,0.05);">
                    "Motivated B.Tech AI & Data Science student with solid programming fundamentals in Java and Python, and hands-on experience with Object-Oriented Programming and relational databases (MySQL). Eager to apply core Java skills in a real-world development environment, seeking a Java Development Internship to grow into a full-time role."
                </div>
                <p>Currently, Naveen is focused on building practical, real-world projects and continuously refining his technical skills through rigorous hands-on learning and exploration.</p>
            </div>
        `
    },
    2: {
        name: "Java & Python Woods",
        description: "The ancient forest where core programming skills were forged.",
        progress: "100%",
        achievement: "Core Coder",
        content: `
            <p>Deep within the winding roots of the Java & Python Woods, Naveen spent countless nights studying the syntax, structures, and libraries of Java and Python. Here, core algorithms and logical frameworks were engraved into his spellbook.</p>
            <h4 class="font-cinzel" style="color: #702008; margin: 15px 0 8px 0;">Unlocked Skills (Level Max)</h4>
            <div class="skills-grid">
                <div class="skill-badge">Java (Core)</div>
                <div class="skill-badge">Python Core</div>
                <div class="skill-badge">OOP Principles</div>
                <div class="skill-badge">Encapsulation</div>
                <div class="skill-badge">Inheritance</div>
                <div class="skill-badge">Polymorphism</div>
                <div class="skill-badge">Data Structures</div>
                <div class="skill-badge">Logic Building</div>
            </div>
        `
    },
    3: {
        name: "Automation Canyon",
        description: "A steampunk valley powered by automation scripts.",
        progress: "90%",
        achievement: "Automation Engineer",
        content: `
            <p>Through the wind-swept gorges of Automation Canyon, massive steam-powered gears perform tasks with perfect precision. Here, Naveen mastered the secrets of web automation and information harvesting.</p>
            <h4 class="font-cinzel" style="color: #702008; margin: 15px 0 8px 0;">Automation Mastery</h4>
            <div class="skills-grid">
                <div class="skill-badge">Python Scripts</div>
                <div class="skill-badge">File I/O</div>
                <div class="skill-badge">Data Processing</div>
                <div class="skill-badge">String Manipulation</div>
                <div class="skill-badge">Algorithmic Thinking</div>
                <div class="skill-badge">Workflow Automation</div>
            </div>
            <div class="achievement-row" style="margin-top: 15px;">
                <span class="achievement-icon">⚙️</span>
                <div>
                    <span class="achievement-name-text">Canyon Accomplishment</span>
                    <p style="font-size: 0.75rem; color: #5c3b1e; margin: 0;">Wrote multiple utility scripts in Python to automate repetitive file management and data processing tasks.</p>
                </div>
            </div>
        `
    },
    4: {
        name: "Data Kingdom",
        description: "The grand citadel of relational databases and structured insights.",
        progress: "85%",
        achievement: "Database Alchemist",
        content: `
            <p>From the towering archives of the Data Kingdom, vast repositories of data are organized, queried, and visualized. This kingdom represents Naveen's core strength in relational databases.</p>
            <h4 class="font-cinzel" style="color: #702008; margin: 15px 0 8px 0;">Database Relics</h4>
            <div class="skills-grid">
                <div class="skill-badge">MySQL</div>
                <div class="skill-badge">CRUD Operations</div>
                <div class="skill-badge">Joins & Queries</div>
                <div class="skill-badge">Schema Design</div>
                <div class="skill-badge">SQL Queries</div>
                <div class="skill-badge">Normalization</div>
                <div class="skill-badge">Indexing</div>
                <div class="skill-badge">Query Optimization</div>
            </div>
        `
    },
    5: {
        name: "Project Harbor",
        description: "A bustling harbor where every ship represents a completed project.",
        progress: "80%",
        achievement: "Fleet Commander",
        content: `
            <p>The docks of Project Harbor are filled with merchant galleons, each representing a fully implemented software project sent out to sail the digital oceans.</p>
            <h4 class="font-cinzel" style="color: #702008; margin: 15px 0 10px 0;">Naveen's Fleet (Completed Projects)</h4>
            <div class="projects-list">
                <div class="project-card">
                    <div class="project-header">
                        <span class="project-title">🚢 Student Record Management</span>
                        <span class="project-tech">Java • OOP • MySQL</span>
                    </div>
                    <p class="project-desc-text">Designed and built a console-based CRUD application to manage student records using Core Java and JDBC. Applied OOP principles (Encapsulation, Inheritance, Polymorphism) and implemented exception handling.</p>
                </div>
                <div class="project-card">
                    <div class="project-header">
                        <span class="project-title">🚢 Python Automation Scripts</span>
                        <span class="project-tech">Python • File I/O</span>
                    </div>
                    <p class="project-desc-text">Wrote utility scripts in Python to automate repetitive file management and data processing tasks. Used standard libraries for string manipulation and basic data analysis.</p>
                </div>
                <div class="project-card">
                    <div class="project-header">
                        <span class="project-title">🚢 Library Management System</span>
                        <span class="project-tech">MySQL • SQL Queries</span>
                    </div>
                    <p class="project-desc-text">Designed a normalized relational schema covering books, members, and borrow transactions. Wrote complex SQL queries involving Joins, Subqueries, and Aggregate functions.</p>
                </div>
            </div>
        `
    },
    6: {
        name: "Achievement Mountain",
        description: "A frozen mountain summit containing milestones and badges.",
        progress: "70%",
        achievement: "Peak Climber",
        content: `
            <p>At the peak of Achievement Mountain, glowing monuments commemorate the trials Naveen has overcome. Every stone tells a story of self-teaching and relentless problem-solving.</p>
            <h4 class="font-cinzel" style="color: #702008; margin: 15px 0 8px 0;">Unlocked Certifications</h4>
            <div class="achievements-grid">
                <div class="achievement-row">
                    <span class="achievement-icon">☕</span>
                    <span class="achievement-name-text">Java Programming Fundamentals</span>
                </div>
                <div class="achievement-row">
                    <span class="achievement-icon">🐍</span>
                    <span class="achievement-name-text">Python for Beginners</span>
                </div>
                <div class="achievement-row">
                    <span class="achievement-icon">🗄️</span>
                    <span class="achievement-name-text">MySQL Database Basics</span>
                </div>
                <div class="achievement-row">
                    <span class="achievement-icon">🐧</span>
                    <span class="achievement-name-text">Linux (Ubuntu) & Bash Scripts</span>
                </div>
                <div class="achievement-row">
                    <span class="achievement-icon">🐙</span>
                    <span class="achievement-name-text">Git & GitHub Version Control</span>
                </div>
            </div>
        `
    },
    7: {
        name: "AI Citadel",
        description: "A futuristic magical laboratory representing future ambitions.",
        progress: "60%",
        achievement: "Citadel Sage",
        content: `
            <p>Floating high in the clouds, the AI Citadel looks towards the horizon. Here, Naveen builds the intelligence of tomorrow.</p>
            <h4 class="font-cinzel" style="color: #702008; margin: 15px 0 8px 0;">Academic Foundation</h4>
            <div class="skills-grid" style="margin-bottom: 15px;">
                <div class="skill-badge" style="background: rgba(168,85,247,0.1); border-color: rgba(168,85,247,0.3);">B.Tech AI & Data Science</div>
                <div class="skill-badge" style="background: rgba(168,85,247,0.1); border-color: rgba(168,85,247,0.3);">Mahendra College</div>
                <div class="skill-badge" style="background: rgba(168,85,247,0.1); border-color: rgba(168,85,247,0.3);">3rd Year Studies</div>
                <div class="skill-badge" style="background: rgba(168,85,247,0.1); border-color: rgba(168,85,247,0.3);">Machine Learning</div>
                <div class="skill-badge" style="background: rgba(168,85,247,0.1); border-color: rgba(168,85,247,0.3);">Data Science Basics</div>
            </div>
            <h4 class="font-cinzel" style="color: #702008; margin-bottom: 8px;">Citadel Goals</h4>
            <ul style="padding-left: 20px; font-size: 0.85rem; color: #5c3b1e; line-height: 1.4;">
                <li>Secure a Java Development Internship to apply OOP concepts.</li>
                <li>Design robust AI-driven backends and database architectures.</li>
                <li>Develop state-of-the-art predictive solutions for complex systems.</li>
            </ul>
        `
    },
    8: {
        name: "Internship Portal",
        description: "A glowing blue gateway that leads to future collaborations.",
        progress: "50%",
        achievement: "Key Bearer",
        content: `
            <p>The Internship Portal pulses with dimensional energy, standing ready to transport Naveen into professional teams and environments. Step through to recruit this hero!</p>
            <h4 class="font-cinzel" style="color: #702008; margin: 15px 0 8px 0;">Hero Coordinates</h4>
            <ul class="contact-info-list">
                <li>✉️ <strong>Email:</strong> naveenws0606@gmail.com</li>
                <li>📞 <strong>Phone:</strong> +91-82705 74406</li>
                <li>🐙 <strong>GitHub:</strong> github.com/naveenws</li>
                <li>🔗 <strong>LinkedIn:</strong> linkedin.com/in/naveen-w-s-872903307</li>
                <li>📍 <strong>Location:</strong> Namakkal, Tamil Nadu, India</li>
            </ul>
            <div class="contact-layout">
                <div class="contact-buttons-grid">
                    <a href="mailto:naveenws0606@gmail.com"><button class="rpg-btn">Send Email</button></a>
                    <a href="https://github.com/naveenws" target="_blank"><button class="rpg-btn secondary">Open GitHub</button></a>
                    <a href="https://www.linkedin.com/in/naveen-w-s-872903307" target="_blank"><button class="rpg-btn secondary">Open LinkedIn</button></a>
                    <button class="rpg-btn" id="resume-download-btn">Download Resume</button>
                </div>
            </div>
        `
    }
};

// --- Node Position Map (Percentages on 1920x1200 image) ---
const NODE_COORDINATES = {
    1: { x: 18, y: 38 },
    2: { x: 35, y: 23 },
    3: { x: 56, y: 20 },
    4: { x: 80, y: 25 },
    5: { x: 48, y: 48 },
    6: { x: 18, y: 72 },
    7: { x: 46, y: 82 },
    8: { x: 82, y: 74 }
};

// --- Road Graph Connections for Pathfinding ---
const MAP_GRAPH = {
    1: [2, 5, 6],
    2: [1, 3, 5],
    3: [2, 4],
    4: [3, 5, 8],
    5: [1, 2, 4, 7],
    6: [1, 7],
    7: [5, 6, 8],
    8: [4, 7]
};

// --- Custom Edge Waypoints (Percentages to match road paths on map.png) ---
const EDGE_WAYPOINTS = {
    "1-2": [{ x: 18, y: 38 }, { x: 28, y: 30 }, { x: 35, y: 23 }],
    "2-1": [{ x: 35, y: 23 }, { x: 28, y: 30 }, { x: 18, y: 38 }],
    
    "1-5": [{ x: 18, y: 38 }, { x: 30, y: 42 }, { x: 48, y: 48 }],
    "5-1": [{ x: 48, y: 48 }, { x: 30, y: 42 }, { x: 18, y: 38 }],
    
    "1-6": [{ x: 18, y: 38 }, { x: 17, y: 54 }, { x: 18, y: 72 }],
    "6-1": [{ x: 18, y: 72 }, { x: 17, y: 54 }, { x: 18, y: 38 }],
    
    "2-3": [{ x: 35, y: 23 }, { x: 46, y: 24 }, { x: 56, y: 20 }],
    "3-2": [{ x: 56, y: 20 }, { x: 46, y: 24 }, { x: 35, y: 23 }],
    
    "2-5": [{ x: 35, y: 23 }, { x: 42, y: 36 }, { x: 48, y: 48 }],
    "5-2": [{ x: 48, y: 48 }, { x: 42, y: 36 }, { x: 35, y: 23 }],
    
    "3-4": [{ x: 56, y: 20 }, { x: 68, y: 22 }, { x: 80, y: 25 }],
    "4-3": [{ x: 80, y: 25 }, { x: 68, y: 22 }, { x: 56, y: 20 }],
    
    "4-5": [{ x: 80, y: 25 }, { x: 66, y: 44 }, { x: 48, y: 48 }],
    "5-4": [{ x: 48, y: 48 }, { x: 66, y: 44 }, { x: 80, y: 25 }],
    
    "4-8": [{ x: 80, y: 25 }, { x: 82, y: 50 }, { x: 82, y: 74 }],
    "8-4": [{ x: 82, y: 74 }, { x: 82, y: 50 }, { x: 80, y: 25 }],
    
    "5-7": [{ x: 48, y: 48 }, { x: 47, y: 65 }, { x: 46, y: 82 }],
    "7-5": [{ x: 46, y: 82 }, { x: 47, y: 65 }, { x: 48, y: 48 }],
    
    "6-7": [{ x: 18, y: 72 }, { x: 32, y: 78 }, { x: 46, y: 82 }],
    "7-6": [{ x: 46, y: 82 }, { x: 32, y: 78 }, { x: 18, y: 72 }],
    
    "7-8": [{ x: 46, y: 82 }, { x: 64, y: 80 }, { x: 82, y: 74 }],
    "8-7": [{ x: 82, y: 74 }, { x: 64, y: 80 }, { x: 46, y: 82 }]
};


// --- State Management ---
const state = {
    currentRegion: 1,
    isWalking: false,
    audioInitialized: false,
    audioPlaying: false,
    regionCompletion: {
        1: true,
        2: true,
        3: true,
        4: true,
        5: true,
        6: false,
        7: false,
        8: false
    }
};

// --- Web Audio Synth Engine ---
let audioCtx = null;
let masterGain = null;
let bgmTimer = null;
let bgmSequenceStep = 0;
const bgmSynthNodes = [];

function initAudio() {
    if (state.audioInitialized) return;
    
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    
    // Create master gain control
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.04, audioCtx.currentTime); // Soft background music volume
    masterGain.connect(audioCtx.destination);
    
    state.audioInitialized = true;
}

// Fantasy chord progressions: Am (4 beats) -> F (4 beats) -> C (4 beats) -> G (4 beats)
const chords = [
    // Am: A3, C4, E4, A4
    [220.00, 261.63, 329.63, 440.00],
    // F: F3, A3, C4, F4
    [174.61, 220.00, 261.63, 349.23],
    // C: C3, E3, G3, C4
    [130.81, 164.81, 196.00, 261.63],
    // G: G3, B3, D4, G4
    [196.00, 246.94, 293.66, 392.00]
];

// Lead melodies in Pentatonic Scale (A, C, D, E, G)
const melodyNotes = [
    440.00, 523.25, 587.33, 659.25, 783.99,
    880.00, 1046.50, 1174.66, 1318.51, 1567.98
];

function playBgmStep() {
    if (!state.audioPlaying || audioCtx.state === 'suspended') return;

    const time = audioCtx.currentTime;
    const stepDuration = 0.35; // Duration of each note beat
    const chordIndex = Math.floor(bgmSequenceStep / 8) % chords.length;
    const noteIndex = bgmSequenceStep % 8;
    
    const currentChord = chords[chordIndex];
    
    // 1. Play Pluck Synth (Arpeggiator)
    const pluckOsc = audioCtx.createOscillator();
    const pluckGain = audioCtx.createGain();
    
    // Triangle wave for smooth, flute/harp-like pluck
    pluckOsc.type = 'triangle';
    
    // Determine arpeggio note patterns (ascending/descending)
    let chordNoteFreq = currentChord[noteIndex % currentChord.length];
    if (noteIndex >= 4) {
        // High octave shift for variation on beats 5-8
        chordNoteFreq *= 2;
    }
    
    pluckOsc.frequency.setValueAtTime(chordNoteFreq, time);
    
    pluckGain.gain.setValueAtTime(0.06, time);
    pluckGain.gain.exponentialRampToValueAtTime(0.0001, time + stepDuration - 0.05);
    
    pluckOsc.connect(pluckGain);
    pluckGain.connect(masterGain);
    
    pluckOsc.start(time);
    pluckOsc.stop(time + stepDuration);
    
    // 2. Play Ambient Sub Bass on beat 1 of each chord
    if (noteIndex === 0) {
        const bassOsc = audioCtx.createOscillator();
        const bassGain = audioCtx.createGain();
        
        bassOsc.type = 'sine';
        bassOsc.frequency.setValueAtTime(currentChord[0] / 2, time); // 1 octave below chord base
        
        bassGain.gain.setValueAtTime(0.12, time);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, time + (stepDuration * 4));
        
        bassOsc.connect(bassGain);
        bassGain.connect(masterGain);
        
        bassOsc.start(time);
        bassOsc.stop(time + (stepDuration * 4));
    }
    
    // 3. Play Haunting Lead Melody on some steps (semi-random but harmonized)
    if (noteIndex === 0 || noteIndex === 3 || noteIndex === 5) {
        if (Math.random() > 0.3) {
            const leadOsc = audioCtx.createOscillator();
            const leadGain = audioCtx.createGain();
            
            leadOsc.type = 'sine';
            
            // Choose a random note from pentatonic list
            const randMelIndex = Math.floor(Math.random() * melodyNotes.length);
            const melFreq = melodyNotes[randMelIndex];
            
            leadOsc.frequency.setValueAtTime(melFreq, time);
            
            leadGain.gain.setValueAtTime(0.015, time);
            leadGain.gain.linearRampToValueAtTime(0.025, time + 0.1); // Slow attack
            leadGain.gain.exponentialRampToValueAtTime(0.0001, time + (stepDuration * 2.5));
            
            // Add a subtle vibrato
            const vibratoOsc = audioCtx.createOscillator();
            const vibratoGain = audioCtx.createGain();
            vibratoOsc.frequency.setValueAtTime(6, time); // 6 Hz speed
            vibratoGain.gain.setValueAtTime(8, time); // 8 Hz depth
            
            vibratoOsc.connect(vibratoGain);
            vibratoGain.connect(leadOsc.frequency);
            
            leadOsc.connect(leadGain);
            leadGain.connect(masterGain);
            
            vibratoOsc.start(time);
            leadOsc.start(time);
            vibratoOsc.stop(time + (stepDuration * 2.5));
            leadOsc.stop(time + (stepDuration * 2.5));
        }
    }
    
    // Increment step and reschedule
    bgmSequenceStep++;
    
    // Simple visualizer feedback
    if (state.audioPlaying) {
        animateVisualizerBars();
    }
    
    bgmTimer = setTimeout(playBgmStep, stepDuration * 1000);
}

function startBgm() {
    if (!state.audioInitialized) initAudio();
    
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    state.audioPlaying = true;
    bgmSequenceStep = 0;
    
    // Toggle UI panel styles
    document.getElementById('hud-audio-panel').classList.remove('paused');
    document.getElementById('music-toggle-btn').classList.remove('paused');
    
    playBgmStep();
}

function stopBgm() {
    state.audioPlaying = false;
    clearTimeout(bgmTimer);
    
    document.getElementById('hud-audio-panel').classList.add('paused');
    document.getElementById('music-toggle-btn').classList.add('paused');
    resetVisualizerBars();
}

// Procedural sound effects
function playSfx(type) {
    if (!state.audioInitialized || audioCtx.state === 'suspended') return;
    
    const time = audioCtx.currentTime;
    
    if (type === 'click') {
        // Magical high click
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(900, time);
        osc1.frequency.exponentialRampToValueAtTime(1600, time + 0.15);
        
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1350, time); // Harmonic fifth
        osc2.frequency.exponentialRampToValueAtTime(2400, time + 0.15);
        
        gainNode.gain.setValueAtTime(0.05, time);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);
        
        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + 0.2);
        osc2.stop(time + 0.2);
    }
    else if (type === 'hover') {
        // Subtle soft bubble hover
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, time);
        osc.frequency.exponentialRampToValueAtTime(800, time + 0.08);
        
        gainNode.gain.setValueAtTime(0.015, time);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start(time);
        osc.stop(time + 0.12);
    }
    else if (type === 'achievement') {
        // Grand arpeggiated fantasy chime chord (Major Triad)
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, time + (idx * 0.08));
            
            gainNode.gain.setValueAtTime(0.05, time + (idx * 0.08));
            gainNode.gain.exponentialRampToValueAtTime(0.0001, time + (idx * 0.08) + 0.6);
            
            // Sub-oscillator for richness
            const subOsc = audioCtx.createOscillator();
            subOsc.type = 'sine';
            subOsc.frequency.setValueAtTime(freq / 2, time + (idx * 0.08));
            
            const subGain = audioCtx.createGain();
            subGain.gain.setValueAtTime(0.02, time + (idx * 0.08));
            subGain.gain.exponentialRampToValueAtTime(0.0001, time + (idx * 0.08) + 0.6);
            
            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            subOsc.connect(subGain);
            subGain.connect(audioCtx.destination);
            
            osc.start(time + (idx * 0.08));
            subOsc.start(time + (idx * 0.08));
            osc.stop(time + (idx * 0.08) + 0.7);
            subOsc.stop(time + (idx * 0.08) + 0.7);
        });
    }
}

// Bouncing CSS Visualizer Bars
function animateVisualizerBars() {
    const bars = document.querySelectorAll('.audio-visualizer .bar');
    bars.forEach(bar => {
        const height = Math.floor(Math.random() * 16) + 4; // Bouncing height 4px to 20px
        bar.style.height = `${height}px`;
    });
}

function resetVisualizerBars() {
    const bars = document.querySelectorAll('.audio-visualizer .bar');
    bars.forEach(bar => {
        bar.style.height = `2px`;
    });
}


// --- Canvas Overlay Animations (Particles, Waterfall, Clouds) ---
const canvas = document.getElementById('effects-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let clouds = [];
let waterfallParticles = [];

// Handle canvas resizing
function resizeCanvas() {
    canvas.width = 1920;
    canvas.height = 1200;
}
resizeCanvas();

// Initialize ambient map details
function initEffects() {
    particles = [];
    waterfallParticles = [];
    clouds = [];

    // Create 45 ambient floating magic dust particles
    for (let i = 0; i < 45; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.8,
            speedY: -(Math.random() * 0.4 + 0.1),
            speedX: Math.random() * 0.2 - 0.1,
            color: Math.random() > 0.4 ? 'rgba(245, 197, 59, 0.4)' : 'rgba(168, 85, 247, 0.3)', // Gold or Purple
            opacity: Math.random() * 0.8 + 0.2,
            wobble: Math.random() * 100,
            wobbleSpeed: Math.random() * 0.02 + 0.01
        });
    }

    // Create 4 drifting white clouds
    for (let i = 0; i < 4; i++) {
        clouds.push({
            x: Math.random() * canvas.width,
            y: Math.random() * 150 + 50, // Floating high
            scale: Math.random() * 0.6 + 0.5,
            speedX: Math.random() * 0.15 + 0.05,
            opacity: Math.random() * 0.25 + 0.1
        });
    }
}

// Draw a single cloud shape on canvas
function drawCloud(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.fillStyle = `rgba(255, 255, 255, ${c.opacity})`;
    
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    ctx.arc(35, -10, 30, 0, Math.PI * 2);
    ctx.arc(-35, -5, 25, 0, Math.PI * 2);
    ctx.arc(60, 5, 20, 0, Math.PI * 2);
    ctx.arc(-55, 5, 20, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

// Update and draw effects
function updateEffects() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Clouds
    clouds.forEach(c => {
        c.x += c.speedX;
        if (c.x - 150 > canvas.width) {
            c.x = -150; // Wrap around
            c.y = Math.random() * 150 + 50;
        }
        drawCloud(c);
    });

    // 2. Draw Floating Magic Dust Particles
    particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.15;
        p.wobble += p.wobbleSpeed;

        if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
        }
        if (p.x < -10 || p.x > canvas.width + 10) {
            p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        ctx.globalAlpha = 1.0; // Reset
    });

    // 3. Draw Waterfall Spray (Near Automation Canyon: x=77.5%, y=25% -> pixels: x=1488, y=300)
    // Create new waterfall splash particles
    const waterfallX = 1488;
    const waterfallY = 300;
    for (let k = 0; k < 2; k++) {
        waterfallParticles.push({
            x: waterfallX + (Math.random() * 20 - 10),
            y: waterfallY,
            speedY: Math.random() * 2 + 1,
            speedX: Math.random() * 0.8 - 0.4,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.6 + 0.4
        });
    }

    // Update and draw waterfall particles
    for (let i = waterfallParticles.length - 1; i >= 0; i--) {
        const wp = waterfallParticles[i];
        wp.y += wp.speedY;
        wp.x += wp.speedX;
        wp.opacity -= 0.015;

        // Draw splashing mist
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${wp.opacity})`;
        ctx.fill();

        // Remove dead particles (out of bounds or faded)
        if (wp.y > waterfallY + 120 || wp.opacity <= 0) {
            waterfallParticles.splice(i, 1);
        }
    }

    requestAnimationFrame(updateEffects);
}


// --- Pathfinding / Graph Traversal Engine ---
// BFS shortest path search
function findShortestPath(startNode, endNode) {
    const queue = [[startNode]];
    const visited = new Set([startNode]);

    while (queue.length > 0) {
        const path = queue.shift();
        const node = path[path.length - 1];

        if (node === endNode) {
            return path;
        }

        const neighbors = MAP_GRAPH[node] || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push([...path, neighbor]);
            }
        }
    }
    return [startNode]; // No path found
}

// Convert node path into a list of pixel coordinate waypoints
function buildCoordinateWaypoints(nodePath) {
    let finalCoordinates = [];
    
    for (let i = 0; i < nodePath.length - 1; i++) {
        const curr = nodePath[i];
        const next = nodePath[i + 1];
        
        // Find predefined edge waypoints
        const edgeKey1 = `${curr}-${next}`;
        const edgeKey2 = `${next}-${curr}`;
        
        let edgeWaypoints = [];
        if (EDGE_WAYPOINTS[edgeKey1]) {
            edgeWaypoints = [...EDGE_WAYPOINTS[edgeKey1]];
        } else if (EDGE_WAYPOINTS[edgeKey2]) {
            // Reverse coordinates if only reverse edge exists
            edgeWaypoints = [...EDGE_WAYPOINTS[edgeKey2]].reverse();
        } else {
            // Straight line fallback
            edgeWaypoints = [NODE_COORDINATES[curr], NODE_COORDINATES[next]];
        }
        
        // Push all coordinates (avoid duplicates at connection nodes)
        if (i > 0) edgeWaypoints.shift();
        finalCoordinates = finalCoordinates.concat(edgeWaypoints);
    }
    
    // Add start coordinate if path contains only a single node
    if (nodePath.length === 1) {
        finalCoordinates.push(NODE_COORDINATES[nodePath[0]]);
    }
    
    return finalCoordinates;
}


// --- Viewport Zoom & Pan System ---
const mapContainer = document.getElementById('map-container');
let isPanning = false;
let startX = 0, startY = 0;
let scrollLeft = 0, scrollTop = 0;
let currentZoom = 1.0;
let panX = 0;
let panY = 0;

// Mouse pan event listeners
mapContainer.addEventListener('mousedown', (e) => {
    if (state.isWalking) return; // Disable panning while character walks
    if (e.target.closest('.map-node') || e.target.closest('.harbor-ship')) return; // Avoid drag on clickables
    
    isPanning = true;
    mapContainer.style.transition = 'none';
    startX = e.clientX - panX;
    startY = e.clientY - panY;
});

window.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    
    // Boundary clamping (don't pan map off viewport boundaries)
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    const mapW = 1920 * currentZoom;
    const mapH = 1200 * currentZoom;
    
    // Restrict pan boundaries so map image edges never go inside the viewport boundaries
    const limitX = mapW > viewW ? (mapW - viewW) / 2 : 0;
    const limitY = mapH > viewH ? (mapH - viewH) / 2 : 0;
    
    panX = Math.min(limitX, Math.max(-limitX, panX));
    panY = Math.min(limitY, Math.max(-limitY, panY));
    
    updateMapTransform();
});

window.addEventListener('mouseup', () => {
    isPanning = false;
});

function updateMapTransform() {
    mapContainer.style.transform = `translate(calc(-50% + ${panX}px), calc(-50% + ${panY}px)) scale(${currentZoom})`;
}

// Zoom into a specific node coordinate (centers on viewport)
function zoomToNode(regionId) {
    const coord = NODE_COORDINATES[regionId];
    currentZoom = 1.35; // Close cinematic zoom
    
    // AI Citadel and Portal nodes have extra magic colors in zoom
    if (regionId == 7) {
        document.getElementById('game-viewport').style.boxShadow = "inset 0 0 100px rgba(168,85,247,0.3)";
    } else if (regionId == 8) {
        document.getElementById('game-viewport').style.boxShadow = "inset 0 0 100px rgba(0,229,255,0.3)";
    } else {
        document.getElementById('game-viewport').style.boxShadow = "none";
    }
    
    // Target pixel coordinates on 1920x1200 canvas
    const targetPxX = (coord.x / 100) * 1920;
    const targetPxY = (coord.y / 100) * 1200;
    
    // Pan offset to center this pixel location on the screen
    panX = (1920 / 2) - targetPxX;
    panY = (1200 / 2) - targetPxY;
    
    mapContainer.style.transition = 'transform 1.2s cubic-bezier(0.25, 1, 0.5, 1)';
    updateMapTransform();
}

function zoomOut() {
    currentZoom = 1.0;
    panX = 0;
    panY = 0;
    document.getElementById('game-viewport').style.boxShadow = "none";
    mapContainer.style.transition = 'transform 1.2s cubic-bezier(0.25, 1, 0.5, 1)';
    updateMapTransform();
}


// --- Character Walking Controller ---
function moveCharacterToRegion(targetRegionId, onArrivalCallback) {
    if (state.isWalking || state.currentRegion === targetRegionId) {
        if (state.currentRegion === targetRegionId) {
            onArrivalCallback();
        }
        return;
    }
    
    state.isWalking = true;
    
    // Find shortest graph node sequence
    const nodePath = findShortestPath(state.currentRegion, targetRegionId);
    
    // Convert sequence to pixel percentage coordinate array
    const coordPath = buildCoordinateWaypoints(nodePath);
    
    // Update path SVG line
    drawPathLineSvg(coordPath);
    
    const sprite = document.getElementById('character-sprite');
    sprite.classList.add('walking');
    
    let pathIndex = 0;
    const walkSpeed = 35; // Higher value = slower movement (duration per waypoint interval)
    
    // Zoom camera to center on character movement
    zoomToNode(targetRegionId);
    
    function walkStep() {
        if (pathIndex >= coordPath.length) {
            // Arrived at destination!
            sprite.classList.remove('walking');
            state.currentRegion = targetRegionId;
            state.isWalking = false;
            
            // Clear path line SVG
            document.getElementById('active-path-line').setAttribute('d', '');
            
            // Trigger achievement/arrival sound and callback
            playSfx('achievement');
            onArrivalCallback();
            
            // Check if region was newly unlocked
            unlockRegionProgress(targetRegionId);
            return;
        }
        
        const currentCoord = coordPath[pathIndex];
        const prevCoord = pathIndex > 0 ? coordPath[pathIndex - 1] : NODE_COORDINATES[state.currentRegion];
        
        // Flip sprite direction left or right based on travel angle
        if (currentCoord.x < prevCoord.x) {
            sprite.classList.add('face-left');
        } else if (currentCoord.x > prevCoord.x) {
            sprite.classList.remove('face-left');
        }
        
        // Render sprite position on map
        sprite.style.left = `${currentCoord.x}%`;
        sprite.style.top = `${currentCoord.y}%`;
        
        pathIndex++;
        setTimeout(walkStep, walkSpeed);
    }
    
    walkStep();
}

// Draw dashed line SVG representing path to walk
function drawPathLineSvg(coords) {
    const pathLine = document.getElementById('active-path-line');
    if (coords.length < 2) return;
    
    let dStr = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 1; i < coords.length; i++) {
        dStr += ` L ${coords[i].x} ${coords[i].y}`;
    }
    pathLine.setAttribute('d', dStr);
}

// Update Checklist and Quest Status when arriving at region
function unlockRegionProgress(regionId) {
    if (!state.regionCompletion[regionId]) {
        state.regionCompletion[regionId] = true;
        
        // Update Journey checklist UI
        const checkItem = document.querySelector(`.journey-item[data-target="${regionId}"]`);
        if (checkItem) {
            checkItem.classList.add('checked');
            checkItem.querySelector('.checkbox').innerHTML = '&#10004;';
        }
        
        // Trigger Achievement popup banner
        const regionData = REGIONS[regionId];
        triggerAchievementToast(regionData.achievement);
        
        // Level up or increase stats animations
        updateStatsPanel(regionId);
    }
}

function triggerAchievementToast(achievementName) {
    const toast = document.getElementById('achievement-popup');
    document.getElementById('achievement-name').innerText = achievementName;
    
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 4500);
}

function updateStatsPanel(newlyUnlockedRegion) {
    // Dynamically increment stats values
    const skillsSpan = document.querySelector('.stats-list .stat-item:nth-child(1) .stat-value');
    const achievementsSpan = document.querySelector('.stats-list .stat-item:nth-child(3) .stat-value');
    const xpBar = document.querySelector('.xp-bar');
    const xpText = document.querySelector('.xp-text');
    
    if (newlyUnlockedRegion == 6) {
        achievementsSpan.innerText = "14 / 20";
        xpBar.style.width = "82%";
        xpText.innerText = "8,200 / 10,000 XP";
    } else if (newlyUnlockedRegion == 7) {
        skillsSpan.innerText = "21 / 25";
        xpBar.style.width = "89%";
        xpText.innerText = "8,900 / 10,000 XP";
        document.querySelector('.quest-percent').innerText = "78%";
        document.querySelector('.main-bar').style.width = "78%";
    } else if (newlyUnlockedRegion == 8) {
        skillsSpan.innerText = "25 / 25";
        achievementsSpan.innerText = "18 / 20";
        xpBar.style.width = "95%";
        xpText.innerText = "9,500 / 10,000 XP";
        document.querySelector('.side-bar').style.width = "80%";
        document.querySelectorAll('.quest-percent')[1].innerText = "80%";
    }
}


// --- Modal Popups Controller ---
function openRegionModal(regionId) {
    const modal = document.getElementById('region-modal');
    const data = REGIONS[regionId];
    
    document.getElementById('modal-region-num').innerText = regionId;
    document.getElementById('modal-region-title').innerText = data.name;
    document.getElementById('modal-region-desc').innerText = data.description;
    document.getElementById('modal-region-progress').innerText = data.progress;
    
    const body = document.getElementById('modal-body');
    body.innerHTML = data.content;
    
    // If it's Region 8 (Contact), we bind the PDF download logic
    if (regionId == 8) {
        setTimeout(bindResumeDownloadEvent, 100);
    }
    
    // Active styling on the corresponding bottom nav button
    updateActiveNavButton(regionId);
    
    modal.classList.remove('hidden');
}

function updateActiveNavButton(regionId) {
    const navButtons = document.querySelectorAll('#hud-bottom-nav .nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    // Map region IDs to button order (or select button matching target data-region)
    const matchBtn = Array.from(navButtons).find(btn => btn.getAttribute('data-region') == regionId);
    if (matchBtn) {
        matchBtn.classList.add('active');
    }
}

// Generate a stylized print/PDF view of resume on click
function bindResumeDownloadEvent() {
    const btn = document.getElementById('resume-download-btn');
    if (!btn) return;
    
    btn.addEventListener('click', () => {
        playSfx('click');
        
        // Open a clean resume file or a styled print screen
        const resumeWin = window.open("", "_blank");
        resumeWin.document.write(`
            <html>
            <head>
                <title>Resume - Naveen W.S</title>
                <style>
                    body { font-family: 'Inter', sans-serif; color: #1f2937; padding: 40px; max-width: 800px; margin: 0 auto; line-height: 1.5; }
                    h1 { text-align: center; color: #111827; margin-bottom: 2px; font-size: 2.2rem; font-weight: 800; letter-spacing: 0.5px; }
                    .location { text-align: center; color: #4b5563; font-size: 0.9rem; margin-bottom: 8px; }
                    .contact-info { display: flex; justify-content: center; gap: 12px; font-size: 0.85rem; color: #374151; margin-bottom: 20px; border-bottom: 1.5px solid #111827; padding-bottom: 12px; }
                    .contact-info span { display: inline-flex; align-items: center; }
                    h3 { color: #111827; border-bottom: 1.5px solid #111827; padding-bottom: 4px; margin-top: 22px; margin-bottom: 10px; font-size: 1.1rem; text-transform: uppercase; letter-spacing: 0.5px; }
                    p { margin: 0 0 10px 0; font-size: 0.9rem; color: #374151; }
                    ul { padding-left: 20px; margin: 0 0 10px 0; }
                    li { font-size: 0.9rem; color: #374151; margin-bottom: 4px; }
                    .skill-group { font-size: 0.9rem; margin-bottom: 6px; color: #374151; }
                    .skill-group strong { color: #111827; }
                    .project-item { margin-bottom: 14px; }
                    .project-title { font-weight: bold; font-size: 0.95rem; color: #111827; display: flex; justify-content: space-between; }
                    .project-tech { font-style: italic; font-size: 0.85rem; color: #4b5563; font-weight: normal; }
                    .project-desc { font-size: 0.9rem; margin: 4px 0 0 0; }
                    .edu-item { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px; }
                    .edu-title { font-weight: bold; font-size: 0.95rem; color: #111827; }
                    .edu-college { font-size: 0.9rem; color: #374151; }
                    .edu-date { font-size: 0.9rem; color: #4b5563; font-weight: bold; }
                </style>
            </head>
            <body>
                <h1>NAVEEN W.S</h1>
                <div class="location">Namakkal, Tamil Nadu, India</div>
                
                <div class="contact-info">
                    <span>✉️ naveenws0606@gmail.com</span>
                    <span>• 📞 +91-82705 74406</span>
                    <span>• 🔗 linkedin.com/in/naveen-w-s-872903307</span>
                    <span>• 🐙 github.com/naveenws</span>
                </div>
                
                <h3>Summary</h3>
                <p>Motivated B.Tech AI & Data Science student with solid programming fundamentals in Java and Python, and hands-on experience with Object-Oriented Programming and relational databases (MySQL). Passionate about building clean, efficient solutions and eager to apply core Java skills in a real-world development environment. Quick learner with strong problem-solving ability, seeking a Java Development Internship to grow into a full-time role.</p>
                
                <h3>Technical Skills</h3>
                <div class="skill-group"><strong>Programming Languages:</strong> Java, Python</div>
                <div class="skill-group"><strong>Core Concepts:</strong> Object-Oriented Programming (OOP), Data Structures (Basic)</div>
                <div class="skill-group"><strong>Database:</strong> MySQL – CRUD operations, Joins, Queries</div>
                <div class="skill-group"><strong>Operating Systems:</strong> Windows, Linux (Ubuntu)</div>
                <div class="skill-group"><strong>Tools & IDEs:</strong> VS Code, IntelliJ IDEA (basic), Git, GitHub</div>
                <div class="skill-group"><strong>Soft Skills:</strong> Problem-Solving, Analytical Thinking, Team Collaboration</div>
                
                <h3>Projects & Hands-On Experience</h3>
                <div class="project-item">
                    <div class="project-title">
                        <span>Java Console Application – Student Record Management</span>
                        <span class="project-tech">Java | OOP | MySQL</span>
                    </div>
                    <ul class="project-desc">
                        <li>Designed and built a console-based CRUD application to manage student records using Core Java.</li>
                        <li>Applied OOP principles — Encapsulation, Inheritance, and Polymorphism — for modular design.</li>
                        <li>Integrated MySQL as the backend database for persistent data storage using JDBC.</li>
                        <li>Implemented input validation and exception handling for robust program flow.</li>
                    </ul>
                </div>
                <div class="project-item">
                    <div class="project-title">
                        <span>Python Automation Scripts</span>
                        <span class="project-tech">Python | File I/O | Data Processing</span>
                    </div>
                    <ul class="project-desc">
                        <li>Wrote utility scripts in Python to automate repetitive file management and data processing tasks.</li>
                        <li>Used Python's standard libraries for string manipulation, file I/O, and basic data analysis.</li>
                        <li>Applied logic-building and algorithmic thinking to solve real-world mini-problems.</li>
                    </ul>
                </div>
                <div class="project-item">
                    <div class="project-title">
                        <span>Database Design Practice – Library Management System</span>
                        <span class="project-tech">MySQL | SQL Queries | Schema Design</span>
                    </div>
                    <ul class="project-desc">
                        <li>Designed a normalized relational schema covering books, members, and borrow transactions.</li>
                        <li>Wrote complex SQL queries involving Joins, Subqueries, and Aggregate functions.</li>
                        <li>Practiced indexing and query optimization for better database performance.</li>
                    </ul>
                </div>
                
                <h3>Education</h3>
                <div class="edu-item">
                    <div>
                        <div class="edu-title">Bachelor of Technology – Artificial Intelligence & Data Science</div>
                        <div class="edu-college">Mahendra Engineering College, Namakkal</div>
                    </div>
                    <div class="edu-date">2023 – 2027 | Currently in 3rd Year</div>
                </div>
                
                <h3>Certifications</h3>
                <ul>
                    <li>Java Programming Fundamentals – (Self-Study / Online Platform)</li>
                    <li>Python for Beginners – (Self-Study / Online Platform)</li>
                    <li>MySQL Database Basics – (Self-Study / Online Platform)</li>
                </ul>
                
                <h3>Additional Strengths</h3>
                <ul>
                    <li>Strong foundation in Core Java and OOP — ready to contribute from day one.</li>
                    <li>Consistent hands-on practice through personal projects and coding exercises.</li>
                    <li>Quick adaptability and eagerness to learn new frameworks and tools on the job.</li>
                    <li>Good communication skills and ability to work effectively in team environments.</li>
                </ul>
                
                <script>window.print();</script>
            </body>
            </html>
        `);
        resumeWin.document.close();
    });
}


// --- Event Wiring & Hookups ---
function setupEvents() {
    // 1. Start game screen click
    const startBtn = document.getElementById('start-btn');
    startBtn.addEventListener('click', () => {
        startBgm();
        playSfx('achievement');
        
        const overlay = document.getElementById('start-screen');
        overlay.classList.add('fade-out');
        
        // Initial cinematic camera movement
        setTimeout(() => {
            zoomToNode(1);
            openRegionModal(1);
        }, 1000);
    });

    // 2. Map nodes click
    document.querySelectorAll('.map-node').forEach(node => {
        // Play soft hover sound
        node.addEventListener('mouseenter', () => playSfx('hover'));
        
        node.addEventListener('click', () => {
            const regionId = parseInt(node.getAttribute('data-region'));
            playSfx('click');
            
            // Uncheck other active nodes visually
            document.querySelectorAll('.map-node').forEach(n => n.classList.remove('active'));
            node.classList.add('active');
            
            // Move character and open details
            moveCharacterToRegion(regionId, () => {
                openRegionModal(regionId);
            });
        });
    });

    // 3. Bottom nav buttons click
    document.querySelectorAll('#hud-bottom-nav .nav-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => playSfx('hover'));
        
        btn.addEventListener('click', () => {
            const targetRegionId = parseInt(btn.getAttribute('data-region'));
            playSfx('click');
            
            // Make node active on map
            document.querySelectorAll('.map-node').forEach(n => n.classList.remove('active'));
            document.querySelector(`.map-node.node-${targetRegionId}`).classList.add('active');
            
            moveCharacterToRegion(targetRegionId, () => {
                openRegionModal(targetRegionId);
            });
        });
    });

    // 4. Journey Parchment checklist clicks
    document.querySelectorAll('.journey-item').forEach(item => {
        item.addEventListener('mouseenter', () => playSfx('hover'));
        
        item.addEventListener('click', () => {
            const targetRegionId = parseInt(item.getAttribute('data-target'));
            playSfx('click');
            
            document.querySelectorAll('.map-node').forEach(n => n.classList.remove('active'));
            document.querySelector(`.map-node.node-${targetRegionId}`).classList.add('active');
            
            moveCharacterToRegion(targetRegionId, () => {
                openRegionModal(targetRegionId);
            });
        });
    });

    // 5. Project Harbor ship clicks
    document.querySelectorAll('.harbor-ship').forEach(ship => {
        ship.addEventListener('mouseenter', () => playSfx('hover'));
        
        ship.addEventListener('click', () => {
            playSfx('click');
            
            // Go to Project Harbor region
            document.querySelectorAll('.map-node').forEach(n => n.classList.remove('active'));
            document.querySelector(`.map-node.node-5`).classList.add('active');
            
            moveCharacterToRegion(5, () => {
                openRegionModal(5);
            });
        });
    });

    // 6. Modal close actions
    const closeBtn = document.getElementById('modal-close-btn');
    closeBtn.addEventListener('click', () => {
        playSfx('click');
        document.getElementById('region-modal').classList.add('hidden');
        zoomOut();
    });

    const actionBtn = document.getElementById('modal-action-btn');
    actionBtn.addEventListener('click', () => {
        playSfx('click');
        document.getElementById('region-modal').classList.add('hidden');
        zoomOut();
    });

    // Close modal on click outside card
    document.getElementById('region-modal').addEventListener('click', (e) => {
        if (e.target.id === 'region-modal') {
            playSfx('click');
            document.getElementById('region-modal').classList.add('hidden');
            zoomOut();
        }
    });

    // 7. Music Toggle Button
    const musicBtn = document.getElementById('music-toggle-btn');
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Avoid triggering map clicks
        if (state.audioPlaying) {
            stopBgm();
        } else {
            startBgm();
        }
    });

    // 8. Toggle HUD / UI Focus Mode
    const toggleHudBtn = document.getElementById('toggle-hud-btn');
    if (toggleHudBtn) {
        toggleHudBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            playSfx('click');
            document.body.classList.toggle('hud-hidden');
            
            // Update button label
            const textSpan = toggleHudBtn.querySelector('.menu-text');
            if (document.body.classList.contains('hud-hidden')) {
                textSpan.innerText = "Show UI";
            } else {
                textSpan.innerText = "Toggle UI";
            }
        });
    }
}

// Initialize canvas and event handlers on window load
window.addEventListener('load', () => {
    initEffects();
    updateEffects();
    setupEvents();
});
