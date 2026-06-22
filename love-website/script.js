/* =====================================================
   LOVE WEBSITE — script.js
   ✏️  Edit the CONFIG object below to personalise!
   ===================================================== */

/* ──────────────────────────────────────────────
   ✏️  CONFIG — Change everything here
   ────────────────────────────────────────────── */
const CONFIG = {
  /* 👫 Names */
  partnerName: "My Love",         // shown in hero typewriter
  yourName: "Your Love",       // appears in letter signature

  /* 📅 Dates — format: "YYYY-MM-DD" */
  togetherSince: "2023-02-09T19:39:00",
  nextSpecialDate: "2026-07-17",
  nextSpecialLabel: "My love birthday 🎉",

  /* 💡 About Me answers (used in Section 1 quiz cards) */
  aboutMe: [
    {
      q: "What is my name? 😊",
      answer: "Megha",
      options: ["Sandhya", "Megha", "Ankitha", "Seetha"]
    },
    {
      q: "What is my nickname? 🥰", answer: "Meghu",
      options: ["Megha", "Meghu", "Megha Ju", "Seetha"]
    },
    { q: "What is my favorite color? 🎨", answer: "Blue", options: ["Red", "Blue", "Green", "Purple"] },
    { q: "What is my favorite food? 🍕", answer: "Biryani", options: ["Biryani", "Pizza", "chiken fry", "mutton"] },
    { q: "What is my favorite movie? 🎬", answer: "SeethaRaman", options: ["Titanic", "SeethaRaman", "I LOVE YOU", "Interstellar"] },
    { q: "What is my favorite place? 🌍", answer: "South Korea", options: ["South Korea", "Manali", "Paris", "Dubai"] },
    { q: "What do I love the most? 💖", answer: "You! 💕", options: ["Food", "Music", "You! 💕", "Movies"] },
  ],

  /* 📅 Timeline events */
  timeline: [
    { date: "July 2022", emoji: "✨", title: "The Day We Met", desc: "The universe conspired to bring us together on this magical day." },
    { date: "August 2022", emoji: "💬", title: "Our First Chat", desc: "A simple 'hi' that started the most beautiful conversation of my life." },
    { date: "11 January 2023", emoji: "🌹", title: "Our First Date", desc: "Nervous smiles, butterflies, and a moment I will treasure forever." },
    {
      date: "November 2026",
      emoji: "🎬",
      title: "Our First Movie Together",
      desc: "A perfect day spent side by side, sharing popcorn, laughter, and creating a beautiful memory together. ❤️✨"
    },
    {
      date: "February 19, 2025",
      emoji: "💋",
      title: "Our First Kiss",
      desc: "The sweetest moment of our love story — our first kiss on February 19, 2025, a memory I'll cherish forever. ❤️✨"
    },
    { date: "Future ✨", emoji: "💍", title: "Our Dream Together", desc: "More adventures, more laughter, more memories — together, always." },
  ],

  /* 🎮 Quiz game questions */
  quizGame: [
    {
      q: "When did our love story begin? ❤️",
      answer: "February 9, 2023",
      options: ["January 1, 2023", "February 9, 2023", "March 14, 2023", "April 9, 2023"]
    },
    {
      q: "When did we have our first hug? 🤗",
      answer: "February 2025",
      options: ["December 2024", "January 2025", "February 2025", "March 2025"]
    },

    {
      q: "What memory do I treasure the most? 💖",
      answer: "Our First Kiss",
      options: ["Our First Kiss", "Our First Fight", "Our First Selfie", "Our First Gift"]
    },
    {
      q: "What is my favorite place? 🌍",
      answer: "Beside You ❤️",
      options: ["Home", "South Korea", "Beside You ❤️", "Beach"]
    },
    {
      q: "Who do I love the most? 🥰",
      answer: "You! 💕",
      options: ["Food", "Music", "Movies", "You! 💕"]
    },
    {
      q: "What makes me happiest? 😊",
      answer: "Being With You",
      options: ["Sleeping", "Shopping", "Being With You", "Watching Movies"]
    },
    {
      q: "What nickname do I love hearing from you? 🥰",
      answer: "Meghu",
      options: ["Megha", "Meghu", "Baby", "Princess"]
    },

    {
      q: "What is my favorite notification? 📱",
      answer: "Your Message",
      options: ["Instagram", "WhatsApp", "Your Message", "YouTube"]
    },

    {
      q: "What is my biggest blessing? ✨",
      answer: "You",
      options: ["Family", "Friends", "You", "Success"]
    },
    {
      q: "Who scolds more? 😜",
      answer: "Niru",
      options: ["Meghu", "Niru", "Both Equally", "No One"]
    },
    {
      q: "Who gets angry more quickly? 😆",
      answer: "Meghu",
      options: ["Meghu", "Niru", "Both", "Neither"]
    },
    {
      q: "Who is the biggest drama queen? 😂",
      answer: "Meghu",
      options: ["Meghu", "Niru", "Both", "No One"]
    },
    {
      q: "Who says 'I'm not angry' but is actually angry? 😏",
      answer: "Niru",
      options: ["Meghu", "Niru", "Both", "Neither"]
    },
    {
      q: "Who teases the other more? 🤭",
      answer: "Niru",
      options: ["Meghu", "Niru", "Both", "No One"]
    },

    { q: "What is my favorite season?", answer: "Winter", options: ["Summer", "Monsoon", "Winter", "Spring"] },

  ],

  /* 🎡 Spin wheel rewards */
  spinRewards: [
    "One Hug 🤗",
    "One Kiss 😘",
    "Movie Date 🎬",
    "Ice Cream Date 🍦",
    "Surprise Gift 🎁",
    "Cook Together 🍳",
    "Walk in Park 🌳",
    "Spa Day 💆",
  ],

  /* 💝 50 Reasons I Love You */
  reasons: [
    "You make me smile 😊", "You care for me 💞", "You understand me 🫂",
    "You support me 💪", "Every moment is special with you ✨", "Your laugh is my music 🎵",
    "You make me a better person 🌱", "You're my safe place 🏠", "Your eyes tell a story 👁️",
    "You never give up on us 🤝", "You make ordinary days magical ✨", "Your hugs heal everything 🤗",
    "You accept me as I am 💯", "You inspire me daily 🌟", "You're endlessly patient 🕊️",
    "You make me feel loved 💖", "Your kindness amazes me 🌸", "You remember the little things 🎀",
    "You make me laugh every day 😂", "You're my biggest fan 📣", "You light up every room 💡",
    "You're always there for me 🌙", "You make hard days easier ☀️", "You believe in my dreams 🌈",
    "You hold my hand when I'm scared 🤲", "Your smile melts my heart 🫀", "You're my favorite adventure 🗺️",
    "You love me unconditionally 💕", "You're my morning motivation ☕", "You make silence comfortable 🌿",
    "You try new things with me 🎯", "You remember our anniversaries 📅", "You're kind to everyone 💐",
    "You make me feel at home 🏡", "You're my best friend 👫", "You push me to grow 🌻",
    "You celebrate my wins 🏆", "You comfort me in pain 🩹", "You surprise me with love 🎁",
    "You're my sunshine ☀️", "You trust me completely 🔑", "You're genuinely good 💎",
    "You make me feel beautiful 🌹", "You share my silly moments 🤪", "You're my calm in a storm 🌊",
    "You love me back 💑", "You choose me every day 🎯", "You make my heart race 💓",
    "You're the one I want ❤️", "You are my everything 🌍",
  ],
};
/* ─── END CONFIG ─── */


/* =====================================================
   UTILITIES
   ===================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max));


/* =====================================================
   LOADING SCREEN
   ===================================================== */
(function initLoading() {
  const text = "Preparing Something Special For You ❤️";
  let i = 0;
  const el = document.getElementById("loading-typewriter");
  const iv = setInterval(() => {
    if (i < text.length) { el.textContent += text[i++]; }
    else clearInterval(iv);
  }, 55);

  setTimeout(() => {
    document.getElementById("loading-screen").classList.add("hide");
    startFloatingHearts();
    initHeroTypewriter();
  }, 2600);
})();


/* =====================================================
   FLOATING HEARTS
   ===================================================== */
function startFloatingHearts() {
  const c = document.getElementById("floating-hearts-container");
  const symbols = ["❤️", "💕", "💗", "💓", "💞", "🌸", "💖", "💝"];
  setInterval(() => {
    const h = document.createElement("div");
    h.className = "float-heart";
    h.textContent = symbols[randInt(0, symbols.length)];
    h.style.cssText = `
      left: ${rand(0, 100)}%;
      font-size: ${rand(14, 32)}px;
      animation-duration: ${rand(7, 16)}s;
      animation-delay: ${rand(0, 3)}s;
      opacity: ${rand(0.4, 0.75)};
    `;
    c.appendChild(h);
    setTimeout(() => h.remove(), 18000);
  }, 700);
}


/* =====================================================
   HERO TYPEWRITER
   ===================================================== */
function initHeroTypewriter() {
  const phrases = [
    `${CONFIG.partnerName} 💖`,
    "My Sunshine ☀️",
    "My Everything 🌍",
    "My Heart's Home 🏡",
  ];
  const el = document.getElementById("hero-typewriter");
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const phrase = phrases[pi];
    el.textContent = deleting ? phrase.slice(0, ci--) : phrase.slice(0, ci++);
    if (!deleting && ci === phrase.length + 1) {
      setTimeout(() => { deleting = true; type(); }, 2200);
      return;
    }
    if (deleting && ci < 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
      ci = 0;
      setTimeout(type, 400);
      return;
    }
    setTimeout(type, deleting ? 55 : 95);
  }
  type();
}


/* =====================================================
   MUSIC
   ===================================================== */
/* =====================================================
   MUSIC
   ===================================================== */
(function initMusic() {
  const btn = document.getElementById("music-btn");
  const audio = document.getElementById("bg-music");

  audio.volume = 0.5;

  // Try autoplay
  window.addEventListener("load", () => {
    audio.play()
      .then(() => {
        btn.textContent = "⏸️";
      })
      .catch(() => {
        console.log("Autoplay blocked by browser.");
      });
  });

  // Play music on first click anywhere if autoplay is blocked
  document.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = "⏸️";
    }
  }, { once: true });

  // Play/Pause button
  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = "⏸️";
    } else {
      audio.pause();
      btn.textContent = "🎵";
    }
  });
})();

/* =====================================================
   THEME TOGGLE
   ===================================================== */
(function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const html = document.documentElement;
  btn.addEventListener("click", () => {
    const isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
    btn.textContent = isDark ? "🌙" : "☀️";
  });
})();


/* =====================================================
   NAV HAMBURGER
   ===================================================== */
(function initNav() {
  const btn = document.getElementById("nav-hamburger");
  const menu = document.getElementById("nav-mobile-menu");
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  $$("a", menu).forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
})();


/* =====================================================
   SURPRISE BUTTON
   ===================================================== */
(function initSurprise() {
  const btn = document.getElementById("surprise-btn");
  const overlay = document.getElementById("surprise-overlay");
  const close = document.getElementById("close-surprise");
  const cc = document.getElementById("confetti-container");

  btn.addEventListener("click", () => {
    overlay.classList.remove("hidden");
    launchConfetti(cc);
  });
  close.addEventListener("click", () => overlay.classList.add("hidden"));
  overlay.addEventListener("click", e => { if (e.target === overlay) overlay.classList.add("hidden"); });
})();

function launchConfetti(container) {
  const colors = ["#e8506a", "#ffb6c1", "#ff69b4", "#c0304a", "#fff", "#ffd700", "#ff1493"];
  for (let i = 0; i < 80; i++) {
    const p = document.createElement("div");
    p.className = "confetti-piece";
    p.style.cssText = `
      left: ${rand(10, 90)}%;
      top: -20px;
      background: ${colors[randInt(0, colors.length)]};
      border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
      animation-duration: ${rand(1.5, 3.5)}s;
      animation-delay: ${rand(0, 1)}s;
      width: ${rand(7, 13)}px;
      height: ${rand(7, 13)}px;
    `;
    container.appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }
}


/* =====================================================
   SECTION 1: ABOUT ME QUIZ CARDS
   ===================================================== */
(function initAboutCards() {
  const container = document.getElementById("quiz-container");
  CONFIG.aboutMe.forEach(item => {
    const card = document.createElement("div");
    card.className = "quiz-card reveal";
    card.innerHTML = `
      <h3>${item.q}</h3>
      <div class="quiz-options">
        ${item.options.map(o => `<button class="quiz-option">${o}</button>`).join("")}
      </div>
      <div class="quiz-feedback"></div>
    `;
    const opts = $$(".quiz-option", card);
    const fb = $(".quiz-feedback", card);
    let answered = false;
    opts.forEach(opt => {
      opt.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        opts.forEach(o => {
          o.classList.remove("correct", "wrong");
          if (o.textContent === item.answer) o.classList.add("correct");
          else if (o === opt) o.classList.add("wrong");
          else o.classList.add("revealed");
          o.disabled = true;
        });
        const isRight = opt.textContent === item.answer;
        fb.textContent = isRight ? "✅ Correct! 🎉" : `❌ It's "${item.answer}"! 💕`;
        fb.style.color = isRight ? "#38a169" : "#e8506a";
      });
    });
    container.appendChild(card);
  });
})();


/* =====================================================
   SECTION 2: CAROUSEL
   ===================================================== */
(function initCarousel() {
  const track = document.getElementById("carousel-track");
  const slides = $$(".carousel-slide", track);
  const dotsC = document.getElementById("carousel-dots");
  let current = 0;
  const total = slides.length;

  slides.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "dot" + (i === 0 ? " active" : "");
    d.addEventListener("click", () => goTo(i));
    dotsC.appendChild(d);
  });

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    $$(".dot", dotsC).forEach((d, i) => d.classList.toggle("active", i === current));
  }

  document.getElementById("prev-btn").addEventListener("click", () => goTo(current - 1));
  document.getElementById("next-btn").addEventListener("click", () => goTo(current + 1));

  // Auto-advance
  setInterval(() => goTo(current + 1), 4000);
})();


/* =====================================================
   SECTION 3: TIMELINE
   ===================================================== */
(function initTimeline() {
  const c = document.getElementById("timeline-container");
  CONFIG.timeline.forEach(item => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.innerHTML = `
      <div class="timeline-dot">${item.emoji}</div>
      <div class="timeline-content">
        <div class="timeline-date">${item.date}</div>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    `;
    c.appendChild(div);
  });
})();


/* =====================================================
   SECTION 4: ENVELOPE / LETTER
   ===================================================== */
(function initEnvelope() {
  const env = document.getElementById("envelope");
  const letter = document.getElementById("letter-content");
  env.addEventListener("click", () => {
    env.classList.toggle("open");
    setTimeout(() => letter.classList.toggle("hidden"), env.classList.contains("open") ? 500 : 0);
    if (!env.classList.contains("open")) letter.classList.add("hidden");
  });
})();


/* =====================================================
   SECTION 5: GAMES
   ===================================================== */

/* --- Tabs --- */
(function initGameTabs() {
  const tabs = $$(".game-tab");
  const panels = $$(".game-panel");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("game-" + tab.dataset.game).classList.add("active");
      if (tab.dataset.game === "spin") initSpinWheel();
      if (tab.dataset.game === "memory") initMemoryGame();
    });
  });
})();

/* --- Quiz Game --- */
(function initQuizGame() {
  const questions = [...CONFIG.quizGame].sort(() => Math.random() - 0.5);
  let qi = 0, score = 0;
  const qEl = document.getElementById("quiz-q");
  const opts = document.getElementById("quiz-options");
  const result = document.getElementById("quiz-result");
  const nextBtn = document.getElementById("quiz-next-btn");
  const scoreEl = document.getElementById("quiz-score-display");

  function loadQ() {
    if (qi >= questions.length) {
      qEl.textContent = "🎉 Quiz Complete!";
      opts.innerHTML = "";
      result.textContent = "";
      nextBtn.textContent = "Play Again 🔄";
      scoreEl.textContent = `Score: ${score} / ${questions.length} 💖`;
      nextBtn.onclick = () => { qi = 0; score = 0; scoreEl.textContent = ""; nextBtn.textContent = "Next Question →"; loadQ(); };
      return;
    }
    const q = questions[qi];
    qEl.textContent = q.q;
    result.textContent = "";
    opts.innerHTML = q.options.map(o =>
      `<button class="quiz-game-option">${o}</button>`
    ).join("");
    $$(".quiz-game-option", opts).forEach(btn => {
      btn.addEventListener("click", () => {
        const right = btn.textContent === q.answer;
        $$(".quiz-game-option", opts).forEach(b => {
          b.disabled = true;
          if (b.textContent === q.answer) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });
        if (right) { score++; result.textContent = "✅ Correct! 🎉"; result.style.color = "#38a169"; }
        else { result.textContent = `❌ The answer is "${q.answer}"!`; result.style.color = "#e8506a"; }
      });
    });
  }
  loadQ();
  nextBtn.addEventListener("click", () => { if (qi < questions.length) { qi++; loadQ(); } });
})();

/* --- Spin Wheel --- */
let spinInitialized = false;
function initSpinWheel() {
  if (spinInitialized) return;
  spinInitialized = true;

  const canvas = document.getElementById("spin-wheel");
  const ctx = canvas.getContext("2d");
  const rewards = CONFIG.spinRewards;
  const colors = ["#e8506a", "#ff85a1", "#c0304a", "#ff3d6b", "#ffb6c1", "#db7093", "#f7a8b8", "#e8506a"];
  const arc = (2 * Math.PI) / rewards.length;
  let spinning = false;
  let angle = 0;

  function drawWheel(rot) {
    ctx.clearRect(0, 0, 300, 300);
    rewards.forEach((r, i) => {
      const start = rot + i * arc;
      ctx.beginPath();
      ctx.moveTo(150, 150);
      ctx.arc(150, 150, 140, start, start + arc);
      ctx.closePath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(150, 150);
      ctx.rotate(start + arc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px Lato, sans-serif";
      ctx.fillText(r, 128, 5);
      ctx.restore();
    });
    // Center circle
    ctx.beginPath();
    ctx.arc(150, 150, 22, 0, 2 * Math.PI);
    ctx.fillStyle = "#c0304a";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px serif";
    ctx.textAlign = "center";
    ctx.fillText("💖", 150, 155);
  }
  drawWheel(angle);

  document.getElementById("spin-btn").addEventListener("click", () => {
    if (spinning) return;
    spinning = true;
    const extra = rand(10, 20) * Math.PI * 2;
    const duration = rand(3000, 5000);
    const start = performance.now();
    const startAngle = angle;
    const result = document.getElementById("spin-result");
    result.textContent = "";
    result.classList.remove("show");

    function animate(now) {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      angle = startAngle + extra * ease;
      drawWheel(angle);
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        spinning = false;
        // Determine winner
        const normalised = ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const pointer = (2 * Math.PI - normalised + Math.PI * 1.5) % (2 * Math.PI);
        const idx = Math.floor(pointer / arc) % rewards.length;
        result.textContent = "🎉 " + rewards[idx] + "!";
        result.classList.add("show");
      }
    }
    requestAnimationFrame(animate);
  });
}

/* --- Memory Game --- */
let memInitialized = false;
function initMemoryGame() {
  if (memInitialized) return;
  memInitialized = true;
  startMemory();
}

function startMemory() {
  const board = document.getElementById("memory-board");
  const movesEl = document.getElementById("memory-moves");
  const emojis = ["❤️", "🌹", "💕", "💖", "🎀", "🌸", "💍", "🎁"];
  let cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
  let flipped = [], matched = 0, moves = 0, locked = false;
  board.innerHTML = "";
  movesEl.textContent = "";

  cards.forEach(emoji => {
    const card = document.createElement("div");
    card.className = "mem-card";
    card.innerHTML = `
      <div class="mem-inner">
        <div class="mem-front">❓</div>
        <div class="mem-back">${emoji}</div>
      </div>
    `;
    card.dataset.emoji = emoji;
    card.addEventListener("click", () => {
      if (locked || card.classList.contains("flipped") || card.classList.contains("matched")) return;
      card.classList.add("flipped");
      flipped.push(card);
      if (flipped.length === 2) {
        locked = true;
        moves++;
        movesEl.textContent = `Moves: ${moves} 🃏`;
        if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
          flipped.forEach(c => { c.classList.add("matched"); c.querySelector(".mem-back").style.background = "#fce4ec"; });
          matched++;
          flipped = [];
          locked = false;
          if (matched === emojis.length) {
            setTimeout(() => { movesEl.textContent = `🎉 You matched all pairs in ${moves} moves! Amazing! 💖`; }, 400);
          }
        } else {
          setTimeout(() => {
            flipped.forEach(c => c.classList.remove("flipped"));
            flipped = []; locked = false;
          }, 900);
        }
      }
    });
    board.appendChild(card);
  });
}

document.getElementById("memory-reset").addEventListener("click", () => {
  memInitialized = false;
  initMemoryGame();
});


/* =====================================================
   SECTION 6: REASONS
   ===================================================== */
(function initReasons() {
  const grid = document.getElementById("reasons-grid");
  const icons = ["❤️", "💕", "🌹", "🌸", "💖", "✨", "💗", "🎀", "💞", "🌟"];
  CONFIG.reasons.forEach((reason, i) => {
    const card = document.createElement("div");
    card.className = "reason-card reveal";
    card.innerHTML = `
      <div class="reason-inner">
        <div class="reason-front">${icons[i % icons.length]}</div>
        <div class="reason-back">#${i + 1} ${reason}</div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    grid.appendChild(card);
  });
})();


/* =====================================================
   SECTION 7: COUNTDOWN
   ===================================================== */
(function initCountdown() {
  // Days together
  const since = new Date(CONFIG.togetherSince);
  const daysTogether = Math.floor((Date.now() - since.getTime()) / 86400000);
  document.getElementById("days-together").textContent = daysTogether >= 0 ? daysTogether : 0;

  // Countdown to next date
  document.getElementById("next-date-label").textContent = CONFIG.nextSpecialLabel;
  const target = new Date(CONFIG.nextSpecialDate);

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      document.getElementById("cd-days").textContent = "00";
      document.getElementById("cd-hours").textContent = "00";
      document.getElementById("cd-minutes").textContent = "00";
      document.getElementById("cd-seconds").textContent = "00";
      return;
    }
    const s = Math.floor(diff / 1000) % 60;
    const m = Math.floor(diff / 60000) % 60;
    const h = Math.floor(diff / 3600000) % 24;
    const d = Math.floor(diff / 86400000);
    document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
    document.getElementById("cd-minutes").textContent = String(m).padStart(2, "0");
    document.getElementById("cd-seconds").textContent = String(s).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
})();


/* =====================================================
   FINAL FIREWORKS
   ===================================================== */
(function initFinal() {
  document.getElementById("final-btn").addEventListener("click", () => {
    const c = document.getElementById("fireworks-container");
    const colors = ["#fff", "#ffd700", "#ff85a1", "#ffb6c1", "#ffe4ec", "#ff3d6b", "#fff0f3"];
    for (let b = 0; b < 5; b++) {
      setTimeout(() => {
        const cx = rand(15, 85);
        const cy = rand(15, 75);
        for (let p = 0; p < 24; p++) {
          const fw = document.createElement("div");
          fw.className = "firework";
          const angle = (p / 24) * 360;
          const dist = rand(60, 140);
          const tx = Math.cos(angle * Math.PI / 180) * dist;
          const ty = Math.sin(angle * Math.PI / 180) * dist;
          fw.style.cssText = `
            left: ${cx}%; top: ${cy}%;
            background: ${colors[randInt(0, colors.length)]};
            --tx: ${tx}px; --ty: ${ty}px;
            animation-duration: ${rand(0.6, 1.1)}s;
            animation-delay: ${rand(0, 0.3)}s;
            width: ${rand(5, 10)}px; height: ${rand(5, 10)}px;
          `;
          c.appendChild(fw);
          setTimeout(() => fw.remove(), 1500);
        }
      }, b * 350);
    }
  });
})();


/* =====================================================
   SCROLL REVEAL (IntersectionObserver)
   ===================================================== */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Timeline items
        if (entry.target.classList.contains("timeline-item")) {
          entry.target.classList.add("visible");
        }
      }
    });
  }, { threshold: 0.12 });

  // Observe reveal elements
  setTimeout(() => {
    $$(".reveal, .timeline-item").forEach(el => observer.observe(el));
  }, 2800);
})();
