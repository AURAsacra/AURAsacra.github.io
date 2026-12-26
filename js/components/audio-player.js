// Floating Monastic Audio-Bibbia Player Component for Aura Sacra
// Coordinates play/pause/prev/next, reading progress, live verse highlighting,
// and dedicated 9-language liturgical voice selection with live preview.

import { icons } from '../icons.js';
import { t } from '../i18n.js';
import {
  subscribeSpeechState,
  togglePlayPause,
  stop,
  nextVerse,
  prevVerse,
  setSpeechRate,
  SPEECH_RATES,
  getFriendlyVoiceName
} from '../speech-engine.js';

let containerEl = null;
let lastHighlightedVerse = null;

export function renderAudioPlayer(container) {
  containerEl = container;
  if (!containerEl) return;

  subscribeSpeechState((state) => {
    updatePlayerUI(state);
    syncVerseHighlight(state);
  });
}

function syncVerseHighlight(state) {
  // If previously highlighted a verse, remove the class
  if (lastHighlightedVerse && (!state || state.status === 'idle' || state.currentVerseNum !== lastHighlightedVerse)) {
    const prevEl = document.querySelector(`[data-verse-num="${lastHighlightedVerse}"]`);
    if (prevEl) {
      prevEl.classList.remove('verse-reading-active', 'verse-reading-pulse');
    }
    lastHighlightedVerse = null;
  }

  // Highlight new active verse in the Bible Reader
  if (state && (state.status === 'playing' || state.status === 'paused') && state.currentVerseNum) {
    lastHighlightedVerse = state.currentVerseNum;
    const activeEl = document.querySelector(`[data-verse-num="${state.currentVerseNum}"]`);
    if (activeEl) {
      activeEl.classList.add('verse-reading-active');
      if (state.status === 'playing') {
        activeEl.classList.add('verse-reading-pulse');
      } else {
        activeEl.classList.remove('verse-reading-pulse');
      }

      // Smoothly scroll into view if outside viewport
      const rect = activeEl.getBoundingClientRect();
      const isVisible = rect.top >= 60 && rect.bottom <= (window.innerHeight - 100);
      if (!isVisible) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }
}

function updatePlayerUI(state) {
  if (!containerEl) return;

  if (!state || state.status === 'idle') {
    containerEl.innerHTML = '';
    return;
  }

  const isPlaying = state.status === 'playing';
  const progressPercent = state.totalVerses > 0
    ? Math.round(((state.currentIndex + 1) / state.totalVerses) * 100)
    : 0;

  const currentRateObj = SPEECH_RATES.find(r => Math.abs(r.value - state.rate) < 0.05) || SPEECH_RATES[1];
  const friendlyVoiceBadge = getFriendlyVoiceName(state.voice || state.voiceURI, state.langTag);

  containerEl.innerHTML = `
    <div class="fixed bottom-20 sm:bottom-20 md:bottom-8 inset-x-0 mx-auto z-40 max-w-xl w-[92%] sm:w-[88%] audio-player-popup bg-[var(--bg-card)]/95 backdrop-blur-md border-2 border-amber-600/80 rounded-2xl p-3 sm:p-4 shadow-2xl parchment-border animate-fade-in notranslate" translate="no">
      
      <!-- Top Row: Icon, Title, Rate Selector & Close -->
      <div class="flex items-center justify-between gap-2 border-b border-stone-200/70 dark:border-stone-800/80 pb-2 mb-2.5">
        
        <!-- Left: Speaker Icon & Title -->
        <div class="flex items-center gap-2 min-w-0 flex-1">
          <div class="w-8 h-8 rounded-full bg-amber-500/15 text-amber-600 flex items-center justify-center flex-shrink-0">
            ${icons.speaker('w-4 h-4')}
          </div>
          <div class="min-w-0 flex-1">
            <h4 class="text-xs sm:text-sm font-bold font-display text-[var(--accent-vermilion)] truncate">
              ${state.title}
            </h4>
            <div class="flex items-center gap-2 text-[11px] text-[var(--text-muted)] font-serif truncate">
              ${state.totalVerses > 1 ? `<span>${t('reader.verse', 'Versetto')} ${state.currentVerseNum || (state.currentIndex + 1)} ${t('reader.of', 'di')} ${state.totalVerses}</span>` : ''}
              ${friendlyVoiceBadge ? `• <span class="text-amber-700 dark:text-amber-400 font-sans font-semibold">${friendlyVoiceBadge}</span>` : ''}
              ${isPlaying ? `
                <div class="flex items-end gap-0.5 h-3 ml-1">
                  <span class="w-1 bg-amber-500 rounded-full audio-bar-anim"></span>
                  <span class="w-1 bg-amber-600 rounded-full audio-bar-anim"></span>
                  <span class="w-1 bg-amber-500 rounded-full audio-bar-anim"></span>
                </div>
              ` : `<span class="italic text-amber-700 dark:text-amber-400">(${t('reader.paused', 'In pausa')})</span>`}
            </div>
          </div>
        </div>

        <!-- Right: Rate Cycle & Close -->
        <div class="flex items-center gap-1.5 flex-shrink-0">
          <button id="btn-audio-cycle-rate" class="px-2 py-1 rounded-lg border border-amber-600/40 hover:bg-amber-500/10 text-[11px] font-sans font-semibold text-amber-700 dark:text-amber-400 transition cursor-pointer" title="${t('reader.changeSpeed', 'Velocità di lettura')}">
            ${currentRateObj.value}x
          </button>

          <button id="btn-audio-stop" class="p-1.5 rounded-lg text-stone-400 hover:text-red-500 transition cursor-pointer" title="${t('reader.stopAudio', 'Chiudi Lettore')}">
            ${icons.close('w-4 h-4')}
          </button>
        </div>

      </div>

      <!-- Recited Verse Text Snippet -->
      <div class="text-xs sm:text-sm font-serif italic text-[var(--text-primary)] leading-relaxed line-clamp-2 mb-3 px-1 text-center">
        «${state.currentText || '...'}»
      </div>

      <!-- Playback Timeline Progress Bar -->
      <div class="w-full bg-stone-200 dark:bg-stone-800 rounded-full h-1.5 mb-3 overflow-hidden">
        <div class="bg-amber-600 h-full rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
      </div>

      <!-- Bottom Controls Row -->
      <div class="flex items-center justify-center gap-4">
        
        <button id="btn-audio-prev" class="p-2 rounded-xl border border-stone-300 dark:border-stone-700 text-[var(--text-secondary)] hover:text-amber-600 hover:border-amber-600 transition cursor-pointer" title="${t('reader.prevVerse', 'Versetto Precedente')}">
          ${icons.skipBack('w-4 h-4')}
        </button>

        <button id="btn-audio-toggle" class="w-11 h-11 rounded-full bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white flex items-center justify-center shadow-lg transition transform active:scale-95 cursor-pointer" title="${isPlaying ? t('reader.pauseAudio', 'Pausa') : t('reader.resumeAudio', 'Riprendi')}">
          ${isPlaying ? icons.pause('w-5 h-5') : icons.play('w-5 h-5')}
        </button>

        <button id="btn-audio-next" class="p-2 rounded-xl border border-stone-300 dark:border-stone-700 text-[var(--text-secondary)] hover:text-amber-600 hover:border-amber-600 transition cursor-pointer" title="${t('reader.nextVerse', 'Versetto Successivo')}">
          ${icons.skipForward('w-4 h-4')}
        </button>

      </div>

    </div>
  `;

  // Attach event handlers
  containerEl.querySelector('#btn-audio-toggle')?.addEventListener('click', togglePlayPause);
  containerEl.querySelector('#btn-audio-stop')?.addEventListener('click', stop);
  containerEl.querySelector('#btn-audio-prev')?.addEventListener('click', prevVerse);
  containerEl.querySelector('#btn-audio-next')?.addEventListener('click', nextVerse);

  // Rate cycle
  containerEl.querySelector('#btn-audio-cycle-rate')?.addEventListener('click', () => {
    const curIdx = SPEECH_RATES.findIndex(r => Math.abs(r.value - state.rate) < 0.05);
    const nextIdx = (curIdx + 1) % SPEECH_RATES.length;
    setSpeechRate(SPEECH_RATES[nextIdx].value);
  });
}
