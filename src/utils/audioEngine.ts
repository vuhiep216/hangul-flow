import { AUDIO_KEY_TO_PATH, TEXT_TO_AUDIO_PATH } from '../data/audioManifest';

let activeAudio: HTMLAudioElement | null = null;
const audioCache = new Map<string, HTMLAudioElement>();
let unlocked = false;

export function unlockAudioOnGesture(): void {
  if (unlocked || typeof window === 'undefined') return;
  unlocked = true;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      setTimeout(() => void ctx.close().catch(() => {}), 300);
    }
  } catch {
    // Ignore on headless/restricted browsers
  }
}

export function stopCurrentAudio(): void {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function playUrl(url: string, rate = 1.0): Promise<void> {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return Promise.resolve();
  }
  unlockAudioOnGesture();
  stopCurrentAudio();

  return new Promise((resolve) => {
    let audio = audioCache.get(url);
    if (!audio) {
      audio = new Audio(url);
      audio.preload = 'auto';
      audioCache.set(url, audio);
    }
    activeAudio = audio;
    try {
      audio.currentTime = 0;
      audio.playbackRate = rate;
    } catch {
      // ignore
    }

    const done = () => {
      audio.removeEventListener('ended', done);
      audio.removeEventListener('error', done);
      resolve();
    };
    audio.addEventListener('ended', done, { once: true });
    audio.addEventListener('error', done, { once: true });

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        done();
      });
    }
  });
}

function speakFallback(text: string, rate = 1.0): Promise<void> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve();
  }
  stopCurrentAudio();

  return new Promise((resolve) => {
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ko-KR';
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const koVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ko'));
      if (koVoice) {
        utter.voice = koVoice;
      }
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}

export function resolveAssetUrl(assetPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanAsset = assetPath.replace(/^\/+/, '');
  return `${cleanBase}${cleanAsset}`;
}

export function playAudioKey(key: string, rate = 1.0, fallbackText?: string): Promise<void> {
  const url = AUDIO_KEY_TO_PATH[key];
  if (url) {
    return playUrl(resolveAssetUrl(url), rate);
  }
  if (fallbackText) {
    return playKoreanText(fallbackText, rate);
  }
  return Promise.resolve();
}

export function playKoreanText(text: string, rate = 1.0): Promise<void> {
  const url = TEXT_TO_AUDIO_PATH[text];
  if (url) {
    return playUrl(resolveAssetUrl(url), rate);
  }
  return speakFallback(text, rate);
}

export function hasBundledAudioForText(text: string): boolean {
  return Boolean(TEXT_TO_AUDIO_PATH[text]);
}
