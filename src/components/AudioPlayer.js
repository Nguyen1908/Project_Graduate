const audioPlayerStyles = document.createElement('style');
audioPlayerStyles.textContent = `
.audio-player {
  display: none;
  position: fixed;
  z-index: 5;
  top: max(18px, env(safe-area-inset-top) + 10px);
  right: max(18px, env(safe-area-inset-right) + 10px);
}
.audio-widget-toggle {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  padding: 0;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, .95);
  border-radius: 50%;
  background: #1672c9;
  box-shadow: 0 3px 12px rgba(15, 73, 142, .25);
  cursor: pointer;
}
.audio-widget-toggle img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.audio-controls {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  display: flex;
  width: 274px;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, .95);
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(255, 255, 255, .98), rgba(235, 245, 255, .96));
  box-shadow: 0 12px 32px rgba(13, 55, 105, .2), 0 2px 6px rgba(13, 55, 105, .08);
  color: #18427d;
  backdrop-filter: blur(14px);
}
.audio-controls[hidden] { display: none; }
.audio-panel-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 11px;
  border-bottom: 1px solid rgba(20, 77, 139, .1);
}
.audio-panel-mark {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 36px;
  place-items: center;
  overflow: hidden;
  border: 1px solid rgba(213, 170, 61, .65);
  border-radius: 50%;
  background: #fff;
}
.audio-panel-mark img { width: 100%; height: 100%; object-fit: cover; }
.audio-heading { display: flex; min-width: 0; flex: 1; flex-direction: column; gap: 3px; }
.audio-title { color: #103f7b; font-size: 13px; font-weight: 700; }
.audio-subtitle { color: #6682a4; font-size: 9px; font-weight: 700; letter-spacing: .12em; }
.audio-close {
  display: grid;
  width: 28px;
  height: 28px;
  flex: 0 0 28px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(15, 73, 142, .08);
  color: #315d8e;
  cursor: pointer;
}
.audio-close:hover { background: rgba(15, 73, 142, .15); }
.audio-close svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-linecap: round; stroke-width: 2; }
.audio-toggle {
  display: flex;
  width: 100%;
  min-height: 42px;
  align-items: center;
  gap: 10px;
  padding: 5px 12px 5px 7px;
  border: 1px solid rgba(255, 255, 255, .65);
  border-radius: 12px;
  background: linear-gradient(110deg, #0b5db4, #06428e);
  box-shadow: 0 3px 9px rgba(7, 68, 139, .16);
  color: #fff;
  cursor: pointer;
  text-align: left;
}
.audio-toggle:hover { background: linear-gradient(110deg, #126bc8, #084b9d); }
.audio-toggle-icon {
  display: grid;
  width: 28px;
  height: 28px;
  flex: 0 0 28px;
  place-items: center;
  border-radius: 9px;
  background: rgba(255, 255, 255, .16);
}
.play-icon,
.pause-icon { display: none; font-size: 10px; }
.play-icon:not([hidden]),
.pause-icon:not([hidden]) { display: block; }
.play-icon[hidden],
.pause-icon[hidden] { display: none; }
.playback-label { font-size: 12px; font-weight: 600; }
.seek-control,
.volume-control { display: flex; min-width: 0; flex-direction: column; gap: 8px; color: #31577f; font-size: 11px; }
.audio-control-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.audio-time,
.volume-value { color: #7890aa; font-size: 10px; font-variant-numeric: tabular-nums; }
.volume-slider { display: flex; align-items: center; gap: 9px; }
.volume-control svg {
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
  fill: currentColor;
  color: #0750a2;
}
.seek-input,
.volume-input {
  width: 100%;
  height: 5px;
  margin: 0;
  appearance: none;
  border-radius: 99px;
  background: #d7e3f0;
  cursor: pointer;
}
.seek-input::-webkit-slider-thumb,
.volume-input::-webkit-slider-thumb {
  width: 13px;
  height: 13px;
  appearance: none;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #0b5db4;
  box-shadow: 0 1px 4px rgba(8, 61, 119, .35);
}
.seek-input::-moz-range-thumb,
.volume-input::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #0b5db4;
  box-shadow: 0 1px 4px rgba(8, 61, 119, .35);
}
.seek-input:disabled { cursor: not-allowed; opacity: .5; }
.audio-status,
.voice-status {
  color: #9c3d35;
  font-size: 11px;
}
.audio-status:empty,
.voice-status:empty { display: none; }
.has-opened .audio-player {
  display: block;
}
.audio-mobile-bar { display: none; }
@media (max-width: 600px), (max-aspect-ratio: 4/5) {
  .audio-player {
    top: max(14px, env(safe-area-inset-top) + 8px);
    right: max(14px, env(safe-area-inset-right) + 8px);
  }
  .audio-widget-toggle { width: 38px; height: 38px; }
  .audio-controls { width: min(274px, calc(100vw - 28px)); padding: 14px; }
  .has-opened .audio-mobile-bar {
    position: fixed;
    z-index: 5;
    bottom: max(7.5svh, env(safe-area-inset-bottom) + 24px);
    left: 50%;
    display: flex;
    width: min(274px, calc(100vw - 58px));
    min-height: 38px;
    align-items: center;
    gap: 8px;
    padding: 4px 10px 4px 5px;
    border: 1px solid #e8bc4e;
    border-radius: 999px;
    background: rgba(255, 255, 255, .94);
    box-shadow: 0 3px 12px rgba(13, 55, 105, .17);
    transform: translateX(-50%);
  }
  .audio-mobile-toggle {
    display: grid;
    width: 28px;
    height: 28px;
    flex: 0 0 28px;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: linear-gradient(135deg, #0b5db4, #06428e);
    color: #fff;
    cursor: pointer;
  }
  .audio-mobile-title {
    flex: 0 0 auto;
    color: #18427d;
    font-size: 9px;
    white-space: nowrap;
  }
  .mobile-seek-input {
    width: 100%;
    min-width: 20px;
    height: 4px;
    margin: 0;
    appearance: none;
    border-radius: 99px;
    background: #d7e3f0;
    cursor: pointer;
  }
  .mobile-seek-input::-webkit-slider-thumb {
    width: 10px;
    height: 10px;
    appearance: none;
    border: 1px solid #fff;
    border-radius: 50%;
    background: #0b5db4;
  }
  .mobile-seek-input::-moz-range-thumb {
    width: 8px;
    height: 8px;
    border: 1px solid #fff;
    border-radius: 50%;
    background: #0b5db4;
  }
  .audio-mobile-volume {
    display: grid;
    width: 20px;
    height: 24px;
    flex: 0 0 20px;
    place-items: center;
    padding: 0;
    border: 0;
    background: transparent;
    color: #0750a2;
    cursor: pointer;
  }
  .audio-mobile-volume svg { width: 15px; height: 15px; fill: currentColor; }
}
`;
document.head.append(audioPlayerStyles);

export function createAudioPlayer(audioConfig, voiceSource) {
  const element = document.createElement('div');
  element.className = 'audio-player';
  element.innerHTML = `
    <audio class="background-audio" preload="metadata" loop></audio>
    ${voiceSource ? '<audio class="voice-audio" preload="none"></audio>' : ''}
    <button class="audio-widget-toggle" type="button" aria-label="Mở điều khiển nhạc" aria-expanded="false" aria-controls="audio-controls">
      <img src="${import.meta.env.BASE_URL}image/music_icon.png" alt="" />
    </button>
    <div class="audio-controls" id="audio-controls" hidden>
      <div class="audio-panel-header">
        <span class="audio-panel-mark"><img src="${import.meta.env.BASE_URL}image/music_icon.png" alt="" /></span>
        <span class="audio-heading">
          <span class="audio-title">Nhạc chúc mừng</span>
          <span class="audio-subtitle">ĐIỀU KHIỂN NHẠC NỀN</span>
        </span>
        <button class="audio-close" type="button" aria-label="Đóng điều khiển nhạc">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <button class="audio-toggle" type="button" aria-label="Phát nhạc nền" aria-pressed="false">
        <span class="audio-toggle-icon" aria-hidden="true">
          <span class="play-icon">▶</span>
          <span class="pause-icon">⏸</span>
        </span>
        <span class="playback-label">Phát nhạc nền</span>
      </button>
      <label class="seek-control">
        <span class="audio-control-heading">
          <span>Vị trí phát</span>
          <output class="audio-time">0:00 / 0:00</output>
        </span>
        <input class="seek-input" type="range" min="0" max="100" step="0.1" value="0" disabled />
      </label>
      <label class="volume-control">
        <span class="audio-control-heading">
          <span>Âm lượng</span>
          <output class="volume-value">${Math.round(audioConfig.backgroundVolume * 100)}%</output>
        </span>
        <span class="volume-slider">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 9v6h4l5 4V5L7 9H3Z" />
            <path d="M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12" />
          </svg>
          <input class="volume-input" type="range" min="0" max="1" step="0.01" value="${audioConfig.backgroundVolume}" />
        </span>
      </label>
      <span class="audio-status" role="status" aria-live="polite"></span>
      <span class="voice-status" role="status" aria-live="polite"></span>
    </div>
    <div class="audio-mobile-bar">
      <button class="audio-mobile-toggle" type="button" aria-label="Phát nhạc nền" aria-pressed="false">
        <span class="play-icon" aria-hidden="true">▶</span>
        <span class="pause-icon" aria-hidden="true">⏸</span>
      </button>
      <span class="audio-mobile-title">Nhạc chúc mừng</span>
      <input class="mobile-seek-input" type="range" min="0" max="100" step="0.1" value="0" aria-label="Vị trí phát nhạc nền" disabled />
      <button class="audio-mobile-volume" type="button" aria-label="Mở chỉnh âm lượng">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9v6h4l5 4V5L7 9H3Z" />
          <path d="M16 9a5 5 0 0 1 0 6" />
        </svg>
      </button>
    </div>
  `;

  const backgroundAudio = element.querySelector('.background-audio');
  const voiceAudio = element.querySelector('.voice-audio');
  const widgetToggle = element.querySelector('.audio-widget-toggle');
  const controls = element.querySelector('.audio-controls');
  const closeControls = element.querySelector('.audio-close');
  const toggle = element.querySelector('.audio-toggle');
  const playIcon = toggle.querySelector('.play-icon');
  const pauseIcon = toggle.querySelector('.pause-icon');
  const mobileToggle = element.querySelector('.audio-mobile-toggle');
  const mobilePlayIcon = mobileToggle.querySelector('.play-icon');
  const mobilePauseIcon = mobileToggle.querySelector('.pause-icon');
  const mobileSeek = element.querySelector('.mobile-seek-input');
  const mobileVolumeToggle = element.querySelector('.audio-mobile-volume');
  const playbackLabel = element.querySelector('.playback-label');
  const seek = element.querySelector('.seek-input');
  const audioTime = element.querySelector('.audio-time');
  const volume = element.querySelector('.volume-input');
  const volumeValue = element.querySelector('.volume-value');
  const backgroundStatus = element.querySelector('.audio-status');
  const voiceStatus = element.querySelector('.voice-status');
  let backgroundVolume = audioConfig.backgroundVolume;
  let voiceIsPlaying = false;
  let volumeAnimation = 0;
  let pendingVoiceTimer = 0;
  let playbackRun = 0;

  backgroundAudio.src = `${import.meta.env.BASE_URL}${audioConfig.backgroundMusic}`;
  backgroundAudio.volume = backgroundVolume;
  if (voiceAudio && voiceSource) {
    voiceAudio.src = `${import.meta.env.BASE_URL}${voiceSource}`;
    voiceAudio.volume = audioConfig.voiceVolume;
  }

  const getTargetVolume = () => voiceIsPlaying
    ? Math.min(backgroundVolume, audioConfig.backgroundVolumeDuringVoice)
    : backgroundVolume;

  const setBackgroundVolume = (target, duration = 0) => {
    cancelAnimationFrame(volumeAnimation);
    if (!duration) {
      backgroundAudio.volume = target;
      return;
    }

    const startVolume = backgroundAudio.volume;
    const startTime = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      backgroundAudio.volume = startVolume + (target - startVolume) * progress;
      if (progress < 1) {
        volumeAnimation = requestAnimationFrame(animate);
      }
    };
    volumeAnimation = requestAnimationFrame(animate);
  };

  const updatePlaybackState = () => {
    const playing = !backgroundAudio.paused;
    toggle.setAttribute('aria-label', playing ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền');
    toggle.setAttribute('aria-pressed', String(playing));
    mobileToggle.setAttribute('aria-label', playing ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền');
    mobileToggle.setAttribute('aria-pressed', String(playing));
    playbackLabel.textContent = playing ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền';
    playIcon.hidden = playing;
    pauseIcon.hidden = !playing;
    mobilePlayIcon.hidden = playing;
    mobilePauseIcon.hidden = !playing;
  };

  const setControlsOpen = (isOpen) => {
    controls.hidden = !isOpen;
    widgetToggle.setAttribute('aria-expanded', String(isOpen));
    widgetToggle.setAttribute('aria-label', isOpen ? 'Đóng điều khiển nhạc' : 'Mở điều khiển nhạc');
  };

  const updateSeekPosition = () => {
    if (Number.isFinite(backgroundAudio.duration) && backgroundAudio.duration > 0) {
      seek.disabled = false;
      seek.value = String((backgroundAudio.currentTime / backgroundAudio.duration) * 100);
      mobileSeek.disabled = false;
      mobileSeek.value = seek.value;
      audioTime.textContent = `${formatTime(backgroundAudio.currentTime)} / ${formatTime(backgroundAudio.duration)}`;
    } else {
      seek.disabled = true;
      seek.value = '0';
      mobileSeek.disabled = true;
      mobileSeek.value = '0';
      audioTime.textContent = `${formatTime(backgroundAudio.currentTime)} / --:--`;
    }
  };

  backgroundAudio.addEventListener('play', updatePlaybackState);
  backgroundAudio.addEventListener('pause', updatePlaybackState);
  backgroundAudio.addEventListener('loadedmetadata', updateSeekPosition);
  backgroundAudio.addEventListener('timeupdate', updateSeekPosition);
  backgroundAudio.addEventListener('error', () => {
    backgroundStatus.textContent = 'Không tải được nhạc nền. Kiểm tra file background.mp3.';
  });
  updatePlaybackState();

  widgetToggle.addEventListener('click', () => {
    setControlsOpen(controls.hidden);
  });
  closeControls.addEventListener('click', () => {
    setControlsOpen(false);
    widgetToggle.focus();
  });
  mobileVolumeToggle.addEventListener('click', () => {
    setControlsOpen(true);
  });

  document.addEventListener('pointerdown', (event) => {
    if (!element.contains(event.target)) setControlsOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !controls.hidden) {
      setControlsOpen(false);
      widgetToggle.focus();
    }
  });

  toggle.addEventListener('click', () => {
    if (backgroundAudio.paused) {
      playBackground();
    } else {
      backgroundAudio.pause();
    }
  });
  mobileToggle.addEventListener('click', () => {
    if (backgroundAudio.paused) {
      playBackground();
    } else {
      backgroundAudio.pause();
    }
  });

  seek.addEventListener('input', () => {
    if (Number.isFinite(backgroundAudio.duration) && backgroundAudio.duration > 0) {
      backgroundAudio.currentTime = (Number(seek.value) / 100) * backgroundAudio.duration;
    }
  });
  mobileSeek.addEventListener('input', () => {
    if (Number.isFinite(backgroundAudio.duration) && backgroundAudio.duration > 0) {
      backgroundAudio.currentTime = (Number(mobileSeek.value) / 100) * backgroundAudio.duration;
    }
  });

  volume.addEventListener('input', () => {
    backgroundVolume = Number(volume.value);
    volumeValue.textContent = `${Math.round(backgroundVolume * 100)}%`;
    setBackgroundVolume(getTargetVolume(), 100);
  });

  if (voiceAudio) {
    voiceAudio.addEventListener('play', () => {
      voiceIsPlaying = true;
      voiceStatus.textContent = '';
      setBackgroundVolume(getTargetVolume(), 500);
    });
    voiceAudio.addEventListener('ended', () => {
      voiceIsPlaying = false;
      setBackgroundVolume(getTargetVolume(), 700);
    });
    voiceAudio.addEventListener('error', () => {
      voiceStatus.textContent = 'Không tải được lời chúc thoại. Kiểm tra file ghi âm của người nhận.';
    });
  }

  async function playBackground(run = playbackRun) {
    backgroundStatus.textContent = '';
    try {
      await backgroundAudio.play();
      return true;
    } catch {
      if (run === playbackRun) {
        backgroundStatus.textContent = 'Không thể phát nhạc nền trên thiết bị này.';
      }
      return false;
    }
  }

  async function playVoice() {
    if (!voiceAudio) return;

    voiceStatus.textContent = '';
    try {
      await voiceAudio.play();
    } catch {
      voiceStatus.textContent = 'Không thể phát lời chúc thoại trên thiết bị này.';
    }
  }

  async function play() {
    const run = ++playbackRun;
    window.clearTimeout(pendingVoiceTimer);
    pendingVoiceTimer = 0;

    const backgroundStarted = await playBackground(run);
    if (!backgroundStarted || !voiceAudio || run !== playbackRun) return;

    pendingVoiceTimer = window.setTimeout(() => {
      pendingVoiceTimer = 0;
      if (run === playbackRun) playVoice();
    }, 3000);
  }

  function stop() {
    playbackRun += 1;
    window.clearTimeout(pendingVoiceTimer);
    pendingVoiceTimer = 0;
    voiceIsPlaying = false;
    cancelAnimationFrame(volumeAnimation);
    backgroundAudio.pause();
    backgroundAudio.currentTime = 0;
    backgroundAudio.volume = backgroundVolume;
    if (voiceAudio) {
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
    }
    updatePlaybackState();
    updateSeekPosition();
  }

  function formatTime(seconds) {
    const wholeSeconds = Math.floor(seconds);
    const minutes = Math.floor(wholeSeconds / 60);
    const remainingSeconds = String(wholeSeconds % 60).padStart(2, '0');
    return `${minutes}:${remainingSeconds}`;
  }

  return { element, play, stop };
}
