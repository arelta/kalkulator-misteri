const STORAGE_KEY = "kalkulator_misteri_save_v1";
const REWARDS_KEY = "kalkulator_misteri_rewards_v1";

let gameState = {
  currentLevelIndex: 0,
  score: 0,
  attempts: 3,
  hints: 2,
  currentInput: "",
  muted: false
};

let rewardState = {
  allCompleted: false,
  unlockedSkins: ["default"],
  activeSkin: "default"
};

let audioCtx = null;

function playTone(freq, type = "sine", duration = 0.1) {
  if (gameState.muted) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Abaikan jika audio diblokir browser
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const elStartScreen = document.getElementById("start-screen");
  const elGameplayScreen = document.getElementById("gameplay-screen");
  const elBtnContinue = document.getElementById("btn-continue-game");
  const elChapterList = document.getElementById("chapter-list");
  const elHowtoOverlay = document.getElementById("howto-overlay");
  const elBtnMute = document.getElementById("btn-mute");
  const elSkinDefaultBtn = document.getElementById("skin-default");
  const elSkinGoldBtn = document.getElementById("skin-gold");

  const elHudLevel = document.getElementById("hud-level");
  const elHudAttempts = document.getElementById("hud-attempts");
  const elHudHints = document.getElementById("hud-hints");
  const elHudScore = document.getElementById("hud-score");

  const elChapterBadge = document.getElementById("chapter-badge");
  const elMissionTitle = document.getElementById("mission-title");
  const elMissionStory = document.getElementById("mission-story");
  const elHintBox = document.getElementById("hint-box");
  const elHintText = document.getElementById("hint-text");

  const elVaultStatus = document.getElementById("vault-status");
  const elLockIcon = document.getElementById("lock-icon");
  const elStatusText = document.getElementById("status-text");
  const elCodeDisplay = document.getElementById("code-display");

  const elModalOverlay = document.getElementById("modal-overlay");
  const elModalTitle = document.getElementById("modal-title");
  const elModalMessage = document.getElementById("modal-message");
  const elModalSolution = document.getElementById("modal-solution");
  const elBtnNext = document.getElementById("btn-next-level");

  function updateMuteButton() {
    if (!elBtnMute) return;
    elBtnMute.textContent = gameState.muted ? "🔇 SFX OFF" : "🔊 SFX ON";
  }

  function applySkin() {
    document.body.classList.remove("skin-gold");
    if (rewardState.activeSkin === "gold" && rewardState.unlockedSkins.includes("gold")) {
      document.body.classList.add("skin-gold");
    }

    if (elSkinDefaultBtn) {
      elSkinDefaultBtn.classList.toggle("active", rewardState.activeSkin === "default");
    }

    if (elSkinGoldBtn) {
      const isUnlocked = rewardState.unlockedSkins.includes("gold");
      elSkinGoldBtn.classList.toggle("locked", !isUnlocked);
      elSkinGoldBtn.classList.toggle("active", isUnlocked && rewardState.activeSkin === "gold");
      elSkinGoldBtn.textContent = isUnlocked ? "🟡 Cyber Gold" : "🔒 Cyber Gold (Tamat Semua)";
    }
  }

  function loadRewards() {
    try {
      const saved = localStorage.getItem(REWARDS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        rewardState.allCompleted = Boolean(parsed.allCompleted);
        rewardState.unlockedSkins = Array.isArray(parsed.unlockedSkins) && parsed.unlockedSkins.length
          ? parsed.unlockedSkins
          : ["default"];
        rewardState.activeSkin = parsed.activeSkin || "default";
      }
    } catch (e) {
      console.warn("Gagal memuat reward:", e);
    }
    applySkin();
  }

  function saveRewards() {
    try {
      localStorage.setItem(REWARDS_KEY, JSON.stringify(rewardState));
    } catch (e) {
      console.warn("Gagal menyimpan reward:", e);
    }
  }

  function loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        gameState.currentLevelIndex = Number(parsed.currentLevelIndex) || 0;
        gameState.score = Number(parsed.score) || 0;
        gameState.hints = parsed.hints !== undefined ? Number(parsed.hints) : 2;
        gameState.muted = Boolean(parsed.muted);
        updateMuteButton();
        return true;
      }
    } catch (e) {
      console.warn("LocalStorage tidak tersedia:", e);
    }
    return false;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentLevelIndex: gameState.currentLevelIndex,
        score: gameState.score,
        hints: gameState.hints,
        muted: gameState.muted
      }));
    } catch (e) {
      console.warn("Gagal menyimpan progres:", e);
    }
  }

  function resetAllGameAndRewards() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(REWARDS_KEY);
    } catch (e) {
      console.warn("Gagal mereset penyimpanan:", e);
    }

    rewardState = {
      allCompleted: false,
      unlockedSkins: ["default"],
      activeSkin: "default"
    };

    gameState = {
      currentLevelIndex: 0,
      score: 0,
      attempts: 3,
      hints: 2,
      currentInput: "",
      muted: gameState.muted
    };

    applySkin();
    showStartScreen();
  }

  function updateHUD() {
    const level = GAME_LEVELS[gameState.currentLevelIndex];
    if (elHudLevel) elHudLevel.textContent = level ? level.chapter : "SELESAI";
    if (elHudAttempts) elHudAttempts.textContent = `${gameState.attempts} / 3`;
    if (elHudHints) elHudHints.textContent = gameState.hints;
    if (elHudScore) elHudScore.textContent = gameState.score;
  }

  function updateDisplay() {
    if (elCodeDisplay) {
      elCodeDisplay.textContent = gameState.currentInput || "_";
    }
  }

  function showStartScreen() {
    if (elGameplayScreen) elGameplayScreen.classList.add("hidden");
    if (elStartScreen) elStartScreen.classList.remove("hidden");

    applySkin();

    const hasSaved = loadProgress();
    if (elBtnContinue) {
      if (hasSaved && gameState.currentLevelIndex > 0 && gameState.currentLevelIndex < GAME_LEVELS.length) {
        const savedChapter = GAME_LEVELS[gameState.currentLevelIndex].chapter;
        elBtnContinue.textContent = `▶ LANJUTKAN (${savedChapter} • SKOR ${gameState.score})`;
        elBtnContinue.classList.remove("hidden");
      } else {
        elBtnContinue.classList.add("hidden");
      }
    }
  }

  function showFinalCompletion() {
    if (!elModalOverlay) return;

    rewardState.allCompleted = true;
    if (!rewardState.unlockedSkins.includes("gold")) {
      rewardState.unlockedSkins.push("gold");
    }
    rewardState.activeSkin = "gold";
    saveRewards();
    applySkin();

    elModalTitle.textContent = "SELURUH MISI SELESAI!";
    elModalMessage.textContent = `Selamat! Kamu menamatkan semua misi dengan skor akhir ${gameState.score}. Reward Skin "Cyber Gold" terbuka dan siap dipilih saat memulai game kembali!`;
    elModalSolution.textContent = "Semua misi (Tutorial s/d Chapter 10) telah selesai. Tema Cyber Gold tersimpan otomatis di perangkatmu.";
    elBtnNext.textContent = "Kembali ke Menu Utama";
    elBtnNext.onclick = () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      elModalOverlay.classList.add("hidden");
      showStartScreen();
    };
    elModalOverlay.classList.remove("hidden");
  }

  function loadLevel(index) {
    if (!Array.isArray(GAME_LEVELS)) return;

    if (index >= GAME_LEVELS.length) {
      showFinalCompletion();
      return;
    }

    const level = GAME_LEVELS[index];
    gameState.currentLevelIndex = index;
    gameState.attempts = 3;
    gameState.currentInput = "";

    elChapterBadge.textContent = level.chapter;
    elMissionTitle.textContent = level.title;
    elMissionStory.textContent = level.story;
    elHintBox.classList.add("hidden");
    elHintText.textContent = level.hint;

    elVaultStatus.classList.remove("unlocked");
    elLockIcon.textContent = "🔒";
    elStatusText.textContent = "BRANKAS TERKUNCI";

    updateHUD();
    updateDisplay();
  }

  function enterGameplay(levelIndex) {
    playTone(580, "sine", 0.12);
    if (elStartScreen) elStartScreen.classList.add("hidden");
    if (elGameplayScreen) elGameplayScreen.classList.remove("hidden");
    loadLevel(levelIndex);
  }

  function renderChapterPills() {
    if (!elChapterList || !Array.isArray(GAME_LEVELS)) return;
    elChapterList.innerHTML = "";
    GAME_LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-pill";
      btn.textContent = lvl.chapter;
      btn.addEventListener("click", () => {
        gameState.score = 0;
        gameState.hints = 2;
        enterGameplay(idx);
      });
      elChapterList.appendChild(btn);
    });
  }

  function appendDigit(numStr) {
    if (gameState.currentInput.length < 6) {
      playTone(520, "sine", 0.08);
      gameState.currentInput += numStr;
      updateDisplay();
    }
  }

  function clearInput() {
    playTone(300, "triangle", 0.1);
    gameState.currentInput = "";
    updateDisplay();
  }

  function submitCode() {
    if (!gameState.currentInput) return;
    const level = GAME_LEVELS[gameState.currentLevelIndex];
    if (!level) return;

    if (gameState.currentInput === level.answer) {
      playTone(660, "sine", 0.15);
      setTimeout(() => playTone(880, "sine", 0.25), 120);

      elVaultStatus.classList.add("unlocked");
      elLockIcon.textContent = "🔓";
      elStatusText.textContent = "KODE TERVERIFIKASI!";

      const pointsEarned = gameState.attempts * 100;
      gameState.score += pointsEarned;
      gameState.currentLevelIndex++;
      saveProgress();
      updateHUD();

      elModalTitle.textContent = "BRANKAS TERBUKA!";
      elModalMessage.textContent = `Kerja bagus, Agen! Kamu memperoleh +${pointsEarned} poin.`;
      elModalSolution.textContent = level.solution;
      elBtnNext.textContent = "Lanjut Misi Berikutnya ➔";
      elBtnNext.onclick = () => {
        elModalOverlay.classList.add("hidden");
        loadLevel(gameState.currentLevelIndex);
      };
      elModalOverlay.classList.remove("hidden");
    } else {
      playTone(180, "sawtooth", 0.25);
      gameState.attempts--;
      gameState.currentInput = "";
      updateHUD();
      updateDisplay();

      elVaultStatus.classList.add("shake");
      setTimeout(() => elVaultStatus.classList.remove("shake"), 350);

      if (gameState.attempts <= 0) {
        elModalTitle.textContent = "SISTEM TERKUNCI SEMENTARA!";
        elModalMessage.textContent = "Kesempatan percobaan habis. Pelajari pembahasannya dan ulangi misi ini.";
        elModalSolution.textContent = level.solution;
        elBtnNext.textContent = "Ulangi Misi ↻";
        elBtnNext.onclick = () => {
          elModalOverlay.classList.add("hidden");
          loadLevel(gameState.currentLevelIndex);
        };
        elModalOverlay.classList.remove("hidden");
      }
    }
  }

  // Tombol Pilih Skin
  if (elSkinDefaultBtn) {
    elSkinDefaultBtn.addEventListener("click", () => {
      playTone(520, "sine", 0.08);
      rewardState.activeSkin = "default";
      saveRewards();
      applySkin();
    });
  }

  if (elSkinGoldBtn) {
    elSkinGoldBtn.addEventListener("click", () => {
      if (!rewardState.unlockedSkins.includes("gold")) {
        playTone(220, "sawtooth", 0.14);
        alert("Selesaikan seluruh misi sampai Chapter 10 untuk membuka Reward Skin Cyber Gold!");
        return;
      }
      playTone(680, "sine", 0.1);
      rewardState.activeSkin = "gold";
      saveRewards();
      applySkin();
    });
  }

  // Tombol Top Bar & Start Screen
  if (elBtnMute) {
    elBtnMute.addEventListener("click", () => {
      gameState.muted = !gameState.muted;
      updateMuteButton();
      saveProgress();
    });
  }

  const btnStartNew = document.getElementById("btn-start-new");
  if (btnStartNew) {
    btnStartNew.addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      gameState = { currentLevelIndex: 0, score: 0, attempts: 3, hints: 2, currentInput: "", muted: gameState.muted };
      applySkin();
      enterGameplay(0);
    });
  }

  const btnResetAll = document.getElementById("btn-reset-all");
  if (btnResetAll) {
    btnResetAll.addEventListener("click", () => {
      if (confirm("Reset total progres misi dan kunci kembali reward skin Cyber Gold?")) {
        playTone(240, "sawtooth", 0.14);
        resetAllGameAndRewards();
      }
    });
  }

  if (elBtnContinue) {
    elBtnContinue.addEventListener("click", () => {
      loadProgress();
      applySkin();
      enterGameplay(gameState.currentLevelIndex);
    });
  }

  const btnHowToPlay = document.getElementById("btn-how-to-play");
  if (btnHowToPlay && elHowtoOverlay) {
    btnHowToPlay.addEventListener("click", () => {
      playTone(480, "sine", 0.08);
      elHowtoOverlay.classList.remove("hidden");
    });
  }

  const btnCloseHowto = document.getElementById("btn-close-howto");
  if (btnCloseHowto && elHowtoOverlay) {
    btnCloseHowto.addEventListener("click", () => {
      elHowtoOverlay.classList.add("hidden");
    });
  }

  const btnBackMenu = document.getElementById("btn-back-menu");
  if (btnBackMenu) {
    btnBackMenu.addEventListener("click", () => {
      showStartScreen();
    });
  }

  // Keypad Virtual
  document.querySelectorAll(".key[data-num]").forEach((btn) => {
    btn.addEventListener("click", () => appendDigit(btn.dataset.num));
  });

  const btnClear = document.getElementById("btn-clear");
  if (btnClear) btnClear.addEventListener("click", clearInput);

  const btnSubmit = document.getElementById("btn-submit");
  if (btnSubmit) btnSubmit.addEventListener("click", submitCode);

  const btnHint = document.getElementById("btn-hint");
  if (btnHint) {
    btnHint.addEventListener("click", () => {
      if (!elHintBox.classList.contains("hidden")) return;
      if (gameState.hints > 0) {
        playTone(440, "sine", 0.15);
        gameState.hints--;
        elHintBox.classList.remove("hidden");
        updateHUD();
        saveProgress();
      } else {
        alert("Kuota Hint sudah habis!");
      }
    });
  }

  const btnResetSave = document.getElementById("btn-reset-save");
  if (btnResetSave) {
    btnResetSave.addEventListener("click", () => {
      if (confirm("Hapus semua progres dan ulang dari Tutorial?")) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (e) {}
        gameState = { currentLevelIndex: 0, score: 0, attempts: 3, hints: 2, currentInput: "", muted: gameState.muted };
        loadLevel(0);
      }
    });
  }

  // Dukungan Keyboard Fisik
  document.addEventListener("keydown", (e) => {
    if (elHowtoOverlay && !elHowtoOverlay.classList.contains("hidden")) {
      if (e.key === "Escape") elHowtoOverlay.classList.add("hidden");
      return;
    }

    if (elModalOverlay && !elModalOverlay.classList.contains("hidden")) {
      if (e.key === "Enter") {
        e.preventDefault();
        elBtnNext.click();
      }
      return;
    }

    if (!elGameplayScreen || elGameplayScreen.classList.contains("hidden")) return;

    if (e.key >= "0" && e.key <= "9") {
      appendDigit(e.key);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      playTone(300, "triangle", 0.08);
      gameState.currentInput = gameState.currentInput.slice(0, -1);
      updateDisplay();
    } else if (e.key === "Escape" || e.key === "Delete") {
      clearInput();
    } else if (e.key === "Enter") {
      e.preventDefault();
      submitCode();
    }
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  loadRewards();
  renderChapterPills();
  showStartScreen();
});