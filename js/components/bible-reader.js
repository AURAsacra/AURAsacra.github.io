// Sacred Scripture Bible Reader for Aura Sacra
import { BIBLE_BOOKS, SCRIPTURE_TEXTS, ensureFullBibleLoaded, getLoadedBibleBooks, getChapterFromBible } from '../data/scriptures.js';
import { SUPPORTED_BIBLES, getDefaultBibleForLanguage, getArchivalChapter } from '../data/scripture-archives.js';
import { icons } from '../icons.js';
import { getHighlights, saveHighlight, removeHighlight, getSetting, saveSetting } from '../db.js';
import { getLanguage, t, onLanguageChange } from '../i18n.js';
import { CORE_WIDGET_VERSES } from '../widget-verse.js';
import { playVerses, stop, getSpeechState, togglePlayPause } from '../speech-engine.js';
import { getNotesForBookChapter } from '../data/bible-notes.js';

let activeBookId = 'matt';
let activeChapter = 5;
let activeBibleVersion = null;
let activeCanon = null;
let activeHighlights = [];
let showBookmarksPanel = false;
const selectedVerses = new Set();
let lastLoadedLang = null;
let isInitialAppLoad = true;

onLanguageChange(async (newLang) => {
  const savedBibleVersion = await getSetting('preferred_bible_version', null);
  if (!savedBibleVersion) {
    activeBibleVersion = getDefaultBibleForLanguage(newLang);
  }
  lastLoadedLang = newLang;
  await ensureFullBibleLoaded(activeBibleVersion);
});

// Normalize legacy IDs
function normalizeBookAndChapter(bookId, chapter) {
  const legacyMap = {
    matt5: { book: 'matt', chapter: 5 },
    matt6: { book: 'matt', chapter: 6 },
    matt11: { book: 'matt', chapter: 11 },
    ps23: { book: 'ps', chapter: 23 },
    ps91: { book: 'ps', chapter: 91 },
    luke15: { book: 'luke', chapter: 15 },
    john1: { book: 'john', chapter: 1 },
    john14: { book: 'john', chapter: 14 },
    rom8: { book: 'rom', chapter: 8 },
    '1cor13': { book: '1cor', chapter: 13 },
    phil4: { book: 'phil', chapter: 4 },
    rev21: { book: 'rev', chapter: 21 }
  };
  if (legacyMap[bookId]) {
    return legacyMap[bookId];
  }
  return { book: bookId, chapter };
}

export async function renderBibleReader(container, onOpenShareCard, deepLinkOptions = {}) {
  const currentLang = getLanguage();
  const savedBibleVersion = await getSetting('preferred_bible_version', null);
  if (savedBibleVersion) {
    activeBibleVersion = savedBibleVersion;
  } else if (!activeBibleVersion) {
    activeBibleVersion = getDefaultBibleForLanguage(currentLang);
  }
  lastLoadedLang = currentLang;
  const savedCanon = await getSetting('preferred_canon', null);
  if (savedCanon) {
    activeCanon = savedCanon;
  } else {
    const userConfession = await getSetting('user_confession', 'ecumenical');
    if (userConfession === 'catholic') {
      activeCanon = 'catholic';
    } else if (userConfession === 'orthodox') {
      activeCanon = 'orthodox';
    } else if (userConfession === 'protestant') {
      activeCanon = 'protestant';
    } else {
      activeCanon = 'all';
    }
  }
  await ensureFullBibleLoaded(activeBibleVersion);

  // Random Scripture Verse Feature (Always load a random Scripture on initial launch / reopening or when requested)
  const shouldLoadRandom = deepLinkOptions.isRandom ||
    (isInitialAppLoad && !deepLinkOptions.initialBook) ||
    (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('random') === '1');

  isInitialAppLoad = false;

  if (shouldLoadRandom) {
    const randTarget = CORE_WIDGET_VERSES[Math.floor(Math.random() * CORE_WIDGET_VERSES.length)];
    activeBookId = randTarget.book;
    activeChapter = randTarget.chapter;
    selectedVerses.clear(); // Only set random chapter, do not select or highlight any verse
    delete deepLinkOptions.initialVerse;
  } else {
    if (deepLinkOptions.initialBook) {
      activeBookId = deepLinkOptions.initialBook;
    }
    if (deepLinkOptions.initialChapter) {
      activeChapter = deepLinkOptions.initialChapter;
    }
    if (deepLinkOptions.initialVerse) {
      selectedVerses.clear();
      selectedVerses.add(deepLinkOptions.initialVerse);
    }
  }

  const norm = normalizeBookAndChapter(activeBookId, activeChapter);
  activeBookId = norm.book;
  activeChapter = norm.chapter;

  activeHighlights = await getHighlights(activeBookId, activeChapter);

  function filterBooksByCanon(books, canonId) {
    if (!canonId || canonId === 'all') return books;
    if (canonId === 'protestant') {
      return books.filter((b) => b.testament !== 'Deuterocanon & Apocrypha');
    }
    if (canonId === 'catholic') {
      const catholicDeut = ['tob', 'jdt', 'wis', 'sir', 'bar', '1macc', '2macc'];
      return books.filter((b) => b.testament !== 'Deuterocanon & Apocrypha' || catholicDeut.includes(b.id));
    }
    if (canonId === 'orthodox') {
      const orthodoxDeut = ['tob', 'jdt', 'wis', 'sir', 'bar', '1macc', '2macc', '1esd', 'man', 'prazar', 'sus', 'bel'];
      return books.filter((b) => b.testament !== 'Deuterocanon & Apocrypha' || orthodoxDeut.includes(b.id));
    }
    return books;
  }

  function getCitationRange(bookTitle, chapterNum, verseNums) {
    if (!verseNums || verseNums.length === 0) return `${bookTitle} ${chapterNum}`;
    const sorted = [...verseNums].sort((a, b) => a - b);
    if (sorted.length === 1) {
      return `${bookTitle} ${chapterNum}:${sorted[0]}`;
    }
    const isContiguous = sorted[sorted.length - 1] - sorted[0] === sorted.length - 1;
    if (isContiguous) {
      return `${bookTitle} ${chapterNum}:${sorted[0]}–${sorted[sorted.length - 1]}`;
    }
    return `${bookTitle} ${chapterNum}:${sorted.join(', ')}`;
  }

  function getCombinedVersesText(chapterVerses, verseNums) {
    const sorted = [...verseNums].sort((a, b) => a - b);
    if (sorted.length === 1) {
      const vObj = chapterVerses.find((v) => v.v === sorted[0]);
      return vObj ? (vObj.text || vObj.en) : '';
    }
    return sorted
      .map((vNum) => {
        const vObj = chapterVerses.find((v) => v.v === vNum);
        return vObj ? `[${vNum}] ${vObj.text || vObj.en}` : '';
      })
      .filter(Boolean)
      .join('\n\n');
  }

  async function updateView() {
    await ensureFullBibleLoaded(activeBibleVersion);

    const allAvailableBooks = getLoadedBibleBooks(activeBibleVersion) || BIBLE_BOOKS;
    const activeBooks = filterBooksByCanon(allAvailableBooks, activeCanon);
    const currentBookIndex = activeBooks.findIndex((b) => b.id === activeBookId);
    const book = currentBookIndex >= 0 ? activeBooks[currentBookIndex] : (activeBooks[0] || BIBLE_BOOKS[0]);
    activeBookId = book.id;

    const availableChapters = book.chapters || [1];
    if (!availableChapters.includes(activeChapter)) {
      activeChapter = availableChapters[0];
    }

    const archivalChapter = getArchivalChapter(activeBibleVersion, activeBookId, activeChapter);

    const currentChapterIndex = availableChapters.indexOf(activeChapter);
    const chapterData = archivalChapter || SCRIPTURE_TEXTS[activeBookId]?.[activeChapter] || {
      title: `Chapter ${activeChapter}`,
      verses: []
    };

    const hasPrevChapter = currentChapterIndex > 0 || currentBookIndex > 0;
    const hasNextChapter =
      currentChapterIndex < availableChapters.length - 1 || currentBookIndex < activeBooks.length - 1;

    // Group books by testament for clean categorized dropdown
    const testamentOld = t('reader.testamentOld', 'Old Testament');
    const testamentDeut = t('reader.testamentDeut', 'Deuterocanon & Apocrypha');
    const testamentWisdom = t('reader.testamentWisdom', 'Wisdom & Poetry');
    const testamentProphets = t('reader.testamentProphets', 'Prophets');
    const testamentGospels = t('reader.testamentGospels', 'Gospels');
    const testamentEpistles = t('reader.testamentEpistles', 'Apostolic & Epistles');
    const testamentApocalypse = t('reader.testamentApocalypse', 'Apocalypse');

    const testamentGroups = {
      [testamentOld]: [],
      [testamentDeut]: [],
      [testamentWisdom]: [],
      [testamentProphets]: [],
      [testamentGospels]: [],
      [testamentEpistles]: [],
      [testamentApocalypse]: []
    };
    const testamentMap = {
      'Old Testament': testamentOld,
      'Deuterocanon & Apocrypha': testamentDeut,
      'Wisdom & Poetry': testamentWisdom,
      'Prophets': testamentProphets,
      'Gospels': testamentGospels,
      'Apostolic & Epistles': testamentEpistles,
      'Apocalypse': testamentApocalypse
    };
    activeBooks.forEach((b) => {
      const groupKey = testamentMap[b.testament] || testamentGospels;
      if (testamentGroups[groupKey]) {
        testamentGroups[groupKey].push(b);
      }
    });

    const isPsalm = book.id === 'ps';
    const chapterLabel = isPsalm ? t('reader.psalm', 'Psalm') : t('reader.chapter', 'Chapter');

    const uiLang = getLanguage();
    const allowedBookIds = new Set(activeBooks.map((b) => b.id));
    const { isExactChapter, notes: chapterNotes } = getNotesForBookChapter(activeBookId, activeChapter, allowedBookIds);
    const getBookTitleById = (id) => allAvailableBooks.find((b) => b.id === id)?.title || id;

    const rawBookmarks = await getSetting('bible_bookmarks', []);
    const bookmarks = Array.isArray(rawBookmarks) ? rawBookmarks : [];
    const visibleBookmarks = bookmarks.filter((bm) => allowedBookIds.has(bm.bookId));
    const chapterBookmarkId = `${activeBookId}_${activeChapter}_0`;
    const isChapterBookmarked = bookmarks.some((bm) => bm.id === chapterBookmarkId);

    const noteCategoryMeta = {
      truth: {
        label: t('reader.noteTruth', 'Truth'),
        cls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
      },
      fact: {
        label: t('reader.noteFact', 'Biblical Fact'),
        cls: 'bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/30'
      },
      recommendation: {
        label: t('reader.noteRecommendation', 'Recommendation'),
        cls: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30'
      },
      reassurance: {
        label: t('reader.noteReassurance', 'Reassurance'),
        cls: 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/30'
      }
    };

    const renderBookChapterNavRow = (position = 'top') => `
      <div class="flex items-center gap-2 ${position === 'top' ? 'pt-2 border-t border-stone-200/60 dark:border-stone-800/60' : ''} w-full min-w-0">
        
        <!-- Book Dropdown -->
        <select ${position === 'top' ? 'id="select-bible-book"' : ''} class="bible-book-select flex-1 min-w-0 max-w-full bg-[var(--bg-secondary)] border border-stone-300 dark:border-stone-700 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-display font-semibold text-[var(--text-primary)] focus:outline-none focus:border-amber-600 cursor-pointer shadow-sm truncate notranslate" translate="no" data-nav-pos="${position}">
          ${Object.entries(testamentGroups)
            .filter(([_, books]) => books.length > 0)
            .map(
              ([group, books]) => `
            <optgroup label="${group}">
              ${books
                .map(
                  (b) => `
                <option value="${b.id}" ${b.id === activeBookId ? 'selected' : ''}>
                  ${b.title}
                </option>
              `
                )
                .join('')}
            </optgroup>
          `
            )
            .join('')}
        </select>

        <!-- Chapter Dropdown -->
        <select ${position === 'top' ? 'id="select-bible-chapter"' : ''} class="bible-chapter-select w-auto min-w-[7.25rem] sm:min-w-[8.5rem] flex-shrink-0 whitespace-nowrap bg-[var(--bg-secondary)] border border-stone-300 dark:border-stone-700 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-display font-semibold text-[var(--text-primary)] focus:outline-none focus:border-amber-600 cursor-pointer shadow-sm notranslate" translate="no" data-nav-pos="${position}">
          ${availableChapters
            .map(
              (ch) => `
            <option value="${ch}" ${ch === activeChapter ? 'selected' : ''}>
              ${chapterLabel} ${ch}
            </option>
          `
            )
            .join('')}
        </select>

        <!-- Chapter Stepper Buttons -->
        <div class="flex items-center gap-1 flex-shrink-0">
          <button ${position === 'top' ? 'id="btn-prev-chapter"' : ''} class="bible-prev-chapter-btn p-2 rounded-lg border border-stone-300 dark:border-stone-700 text-[var(--text-secondary)] hover:text-amber-600 hover:border-amber-600 transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer" ${
            !hasPrevChapter ? 'disabled' : ''
          } data-nav-pos="${position}" title="${t('reader.prevChapter', 'Previous Chapter')}">
            ${icons.chevronLeft('w-4 h-4')}
          </button>
          <button ${position === 'top' ? 'id="btn-next-chapter"' : ''} class="bible-next-chapter-btn p-2 rounded-lg border border-stone-300 dark:border-stone-700 text-[var(--text-secondary)] hover:text-amber-600 hover:border-amber-600 transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer" ${
            !hasNextChapter ? 'disabled' : ''
          } data-nav-pos="${position}" title="${t('reader.nextChapter', 'Next Chapter')}">
            ${icons.chevronRight('w-4 h-4')}
          </button>
        </div>

      </div>
    `;

    const selectedCount = selectedVerses.size;
    const sortedSelected = [...selectedVerses].sort((a, b) => a - b);
    const currentCitationRange = getCitationRange(book.title, activeChapter, sortedSelected);

    container.innerHTML = `
      <div class="space-y-6 pb-32 sm:pb-24">
        
        <!-- Header & Scripture Selector Toolbar -->
        <div class="bg-[var(--bg-card)] border border-stone-300 dark:border-stone-800 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
          
          <!-- Row 1: Bible Version & Scripture Canon -->
          <div class="flex items-center gap-2 w-full">
            <span class="text-amber-600 flex-shrink-0">${icons.book('w-5 h-5')}</span>
            <select id="select-bible-version" class="flex-1 min-w-0 bg-[var(--bg-secondary)] border border-stone-300 dark:border-stone-700 rounded-xl px-2.5 py-2 text-xs font-semibold text-[var(--text-primary)] focus:outline-none focus:border-amber-600 cursor-pointer shadow-sm truncate notranslate" translate="no" title="${t('nav.bible', 'Bible')}">
              ${SUPPORTED_BIBLES.map((b) => {
                const bibleWord = t('nav.bible', 'Bible');
                const langName = t(`languages.${b.lang}`, b.code);
                return `
                <option value="${b.id}" ${b.id === activeBibleVersion ? 'selected' : ''}>
                  ${b.flag} ${bibleWord} · ${langName}
                </option>
              `;
              }).join('')}
            </select>
            <select id="select-bible-canon" class="w-auto min-w-[120px] max-w-[160px] bg-[var(--bg-secondary)] border border-stone-300 dark:border-stone-700 rounded-xl px-2.5 py-2 text-xs font-semibold text-[var(--text-primary)] focus:outline-none focus:border-amber-600 cursor-pointer shadow-sm truncate notranslate" translate="no" title="${t('reader.canon', 'Scripture Canon')}">
              <option value="catholic" ${activeCanon === 'catholic' ? 'selected' : ''}>🕊️ ${t('reader.canonCatholic', 'Catholic (73)')}</option>
              <option value="orthodox" ${activeCanon === 'orthodox' ? 'selected' : ''}>☦️ ${t('reader.canonOrthodox', 'Orthodox (78)')}</option>
              <option value="protestant" ${activeCanon === 'protestant' ? 'selected' : ''}>📖 ${t('reader.canonProtestant', 'Protestant (66)')}</option>
              <option value="all" ${activeCanon === 'all' ? 'selected' : ''}>🏛️ ${t('reader.canonAll', 'All Books (80)')}</option>
            </select>
          </div>

          <!-- Row 2: Audio Bible + Chapter Bookmark + Bookmarks Drawer -->
          <div class="flex items-center gap-2 w-full">
            <button id="btn-audio-bible-chapter" class="flex-1 flex items-center justify-center gap-2 text-xs sm:text-sm font-sans font-semibold text-white bg-amber-600 hover:bg-amber-700 active:bg-amber-800 px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition transform active:scale-[0.99] cursor-pointer" title="${t('reader.listenChapter', 'Ascolta questo capitolo con Audio-Bibbia')}">
              ${icons.speaker('w-4 h-4')}
              <span id="btn-audio-bible-chapter-label">${t('reader.listenChapter', 'Ascolta')}</span>
            </button>
            <button id="btn-toggle-chapter-bookmark" class="px-3 py-2 sm:py-2.5 rounded-xl border text-xs sm:text-sm font-sans font-semibold transition flex items-center gap-1.5 cursor-pointer flex-shrink-0 ${
              isChapterBookmarked
                ? 'bg-amber-500/20 border-amber-600 text-amber-800 dark:text-amber-300'
                : 'bg-[var(--bg-secondary)] border-stone-300 dark:border-stone-700 text-[var(--text-secondary)] hover:border-amber-600 hover:text-amber-600'
            }" title="${isChapterBookmarked ? t('reader.removeBookmark', 'Remove bookmark') : t('reader.addBookmark', 'Bookmark chapter')}">
              <span>🔖</span>
              <span class="hidden sm:inline">${isChapterBookmarked ? t('reader.bookmarked', 'Bookmarked') : ''}</span>
            </button>
            <button id="btn-toggle-bookmarks-panel" class="px-3 py-2 sm:py-2.5 rounded-xl border text-xs sm:text-sm font-sans font-semibold transition flex items-center gap-1.5 cursor-pointer flex-shrink-0 ${
              showBookmarksPanel
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'bg-[var(--bg-secondary)] border-stone-300 dark:border-stone-700 text-[var(--text-secondary)] hover:border-amber-600 hover:text-amber-600'
            }" title="${t('reader.bookmarks', 'Bookmarks')}">
              <span>📚</span>
              <span class="hidden sm:inline">${t('reader.bookmarks', 'Bookmarks')}</span>
              <span class="text-[11px] font-mono opacity-80">(${visibleBookmarks.length})</span>
            </button>
          </div>

          ${
            showBookmarksPanel
              ? `
            <div id="bible-bookmarks-panel" class="pt-2 border-t border-stone-200/60 dark:border-stone-800/60 space-y-2 animate-fade-in notranslate" translate="no">
              ${
                visibleBookmarks.length === 0
                  ? `<p class="text-xs text-[var(--text-muted)] italic py-1">${t('reader.noBookmarks', 'No bookmarks saved yet.')}</p>`
                  : `<div class="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
                      ${visibleBookmarks
                        .map(
                          (bm) => `
                        <div class="inline-flex items-center gap-1 bg-[var(--bg-secondary)] border border-stone-300 dark:border-stone-700 rounded-lg px-2 py-1 text-xs">
                          <button class="bookmark-jump-btn font-mono font-semibold text-amber-800 dark:text-amber-300 hover:underline cursor-pointer" data-bm-book="${bm.bookId}" data-bm-chapter="${bm.chapter}" data-bm-verse="${bm.verse || ''}">
                            🔖 ${getBookTitleById(bm.bookId)} ${bm.chapter}${bm.verse ? `:${bm.verse}` : ''}
                          </button>
                          <button class="bookmark-remove-btn text-stone-400 hover:text-red-500 ml-1 cursor-pointer" data-bm-id="${bm.id}" title="${t('reader.removeBookmark', 'Remove bookmark')}">✕</button>
                        </div>
                      `
                        )
                        .join('')}
                    </div>`
              }
            </div>
          `
              : ''
          }

          <!-- Bottom Row: Book, Chapter, and Steppers -->
          ${renderBookChapterNavRow('top')}

        </div>

        <!-- Sacred Manuscript Open-Codex View -->
        <div class="bg-[var(--bg-parchment)] border-2 border-stone-300/80 dark:border-stone-800/80 rounded-2xl p-4 sm:p-8 md:p-10 shadow-lg relative parchment-border notranslate" translate="no">
          
          <!-- Chapter Heading -->
          <div class="text-center mb-8 border-b border-stone-300/60 dark:border-stone-800 pb-4 notranslate" translate="no">
            <span class="text-xs uppercase tracking-widest text-amber-700 dark:text-amber-500 font-sans font-semibold notranslate" translate="no">
              ${testamentMap[book.testament] || book.testament} • ${book.title}
            </span>
            <h2 class="text-2xl sm:text-3xl font-display font-bold text-[var(--accent-vermilion)] mt-1 mb-1 notranslate" translate="no">
              ${book.title} ${isPsalm ? '' : `${chapterLabel} `}${activeChapter}
            </h2>
            <p class="text-sm sm:text-base font-serif italic text-[var(--text-muted)] notranslate" translate="no">
              ${chapterData.title}
            </p>
          </div>

          <!-- Verses Feed -->
          <div class="space-y-3 max-w-3xl mx-auto notranslate" translate="no">
            ${chapterData.verses
              .map((verse, idx) => {
                const highlight = activeHighlights.find((h) => h.verse === verse.v);
                const hlClass = highlight ? `hl-${highlight.color}` : '';
                const isSelected = selectedVerses.has(verse.v);
                const isFirstVerse = idx === 0;
                const verseText = verse.text || verse.en;

                return `
                <div class="group relative rounded-xl p-3 transition border ${
                  isSelected
                    ? 'border-amber-600 bg-amber-500/10 shadow-sm'
                    : 'border-transparent hover:border-stone-300 dark:hover:border-stone-800 hover:bg-stone-500/5'
                }" data-verse-num="${verse.v}">
                  
                  <div class="flex items-start gap-3">
                    
                    <!-- Verse Checkbox Toggle -->
                    <button class="verse-checkbox-btn mt-1 text-stone-400 hover:text-amber-600 transition flex-shrink-0" data-verse="${
                      verse.v
                    }" title="${isSelected ? t('reader.deselectVerse', 'Deselect Verse') : t('reader.selectVerse', 'Select Verse')}">
                      <span class="w-4 h-4 rounded border flex items-center justify-center ${
                        isSelected
                          ? 'bg-amber-600 border-amber-600 text-white'
                          : 'border-stone-400 dark:border-stone-600 hover:border-amber-600'
                      }">
                        ${isSelected ? icons.check('w-3 h-3') : ''}
                      </span>
                    </button>

                    <!-- Clickable Verse Reference Badge (Nome Numero:Numero) to send card directly -->
                    <button class="verse-ref-click-btn font-mono text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-600 hover:text-white px-2 py-0.5 rounded-lg border border-amber-600/30 transition shadow-xs flex items-center gap-1 flex-shrink-0 mt-0.5 cursor-pointer notranslate" translate="no" data-verse-num="${verse.v}" title="${book.title} ${activeChapter}:${verse.v}">
                      <span>${book.title} ${activeChapter}:${verse.v}</span>
                    </button>
                    
                    <!-- Verse Body -->
                    <div class="flex-1 text-base sm:text-lg leading-relaxed ${hlClass} rounded px-1.5 py-0.5 text-[var(--text-primary)] font-serif cursor-pointer verse-text-body notranslate" translate="no" data-verse="${
                  verse.v
                }">
                      ${
                        isFirstVerse
                          ? `<span class="illuminated-initial notranslate" translate="no">${verseText[0]}</span>${verseText.slice(1)}`
                          : verseText
                      }
                    </div>
                  </div>

                  <!-- Verse Toolbar (Individual Highlights & Share Card) -->
                  <div class="mt-2 pt-2 border-t border-stone-200/70 dark:border-stone-800/50 flex items-center justify-between opacity-75 group-hover:opacity-100 transition pl-7">
                    
                    <!-- 5-Color Spiritual Highlighting Palette -->
                    <div class="flex items-center gap-1.5">
                      <span class="text-[10px] uppercase tracking-wider font-sans text-[var(--text-muted)] hidden sm:inline">${t('reader.highlight', 'Highlight:')}</span>
                      
                      <button class="hl-btn w-4 h-4 rounded-full bg-amber-400 border border-amber-600 hover:scale-125 transition" data-color="gold" title="${t('reader.palette.goldDesc', 'Gold: Grace & Promises')}"></button>
                      <button class="hl-btn w-4 h-4 rounded-full bg-blue-400 border border-blue-600 hover:scale-125 transition" data-color="blue" title="${t('reader.palette.blueDesc', 'Blue: Peace & Faith')}"></button>
                      <button class="hl-btn w-4 h-4 rounded-full bg-red-400 border border-red-600 hover:scale-125 transition" data-color="red" title="${t('reader.palette.redDesc', 'Red: Sacrifice & Love')}"></button>
                      <button class="hl-btn w-4 h-4 rounded-full bg-emerald-400 border border-emerald-600 hover:scale-125 transition" data-color="green" title="${t('reader.palette.greenDesc', 'Green: Spiritual Growth')}"></button>
                      <button class="hl-btn w-4 h-4 rounded-full bg-purple-400 border border-purple-600 hover:scale-125 transition" data-color="purple" title="${t('reader.palette.purpleDesc', 'Purple: Wisdom & Repentance')}"></button>
                      
                      ${
                        highlight
                          ? `
                        <button class="remove-hl-btn text-[10px] text-red-500 hover:underline ml-1 cursor-pointer" data-verse="${verse.v}">
                          ${t('reader.remove', 'Remove')}
                        </button>
                      `
                          : ''
                      }
                    </div>

                    <div class="flex items-center gap-2">
                      <button class="bookmark-verse-btn text-xs px-1.5 py-0.5 rounded-md border transition cursor-pointer ${
                        bookmarks.some((bm) => bm.id === `${activeBookId}_${activeChapter}_${verse.v}`)
                          ? 'bg-amber-500/20 border-amber-600 text-amber-800 dark:text-amber-300'
                          : 'border-transparent text-stone-400 hover:text-amber-600'
                      }" data-bm-verse="${verse.v}" title="${t('reader.bookmarkVerse', 'Bookmark verse')}">
                        🔖
                      </button>
                      ${
                        isExactChapter && chapterNotes.some((n) => n.verse === verse.v)
                          ? `
                        <button class="verse-note-jump-btn flex items-center gap-1 text-xs text-amber-800 dark:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 px-2 py-0.5 rounded-md border border-amber-500/30 font-sans font-medium cursor-pointer" data-note-verse="${verse.v}" title="${t('reader.viewNote', 'View official note')}">
                          <span>📜</span>
                          <span>${t('reader.note', 'Note')}</span>
                        </button>
                      `
                          : ''
                      }
                      <!-- Single Verse Audio Button -->
                      <button class="listen-single-verse-btn flex items-center gap-1 text-xs text-amber-700 dark:text-amber-400 hover:text-amber-600 font-sans font-medium cursor-pointer" data-verse-num="${verse.v}" title="${t('reader.listenFromHere', 'Ascolta da questo versetto')}">
                        ${icons.speaker('w-3.5 h-3.5')}
                        <span>${t('reader.listen', 'Ascolta')}</span>
                      </button>

                      <!-- Single Verse Share Card Button -->
                      <button class="share-single-verse-btn flex items-center gap-1 text-xs text-amber-600 hover:text-amber-700 font-sans font-medium cursor-pointer" data-verse-text="${encodeURIComponent(
                        verseText
                      )}" data-ref="${book.title} ${activeChapter}:${verse.v}">
                        ${icons.share('w-3.5 h-3.5')}
                        <span>${t('reader.shareCard', 'Share Card')}</span>
                      </button>
                    </div>

                  </div>

                </div>
              `;
              })
              .join('')}
          </div>

          ${
            chapterNotes.length > 0
              ? `
            <!-- Official Ecclesiastical Notes & Canon-Filtered Cross-References -->
            <div id="bible-notes-section" class="mt-8 pt-6 border-t-2 border-stone-300/60 dark:border-stone-800/80 max-w-3xl mx-auto space-y-3 notranslate" translate="no">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm sm:text-base font-display font-bold text-[var(--accent-vermilion)] flex items-center gap-2">
                  <span>📜</span>
                  <span>${
                    isExactChapter
                      ? t('reader.chapterNotes', uiLang === 'it' ? 'Note Ufficiali e Riferimenti Incrociati' : 'Official Notes & Cross-References')
                      : t('reader.bookNotes', uiLang === 'it' ? `Note Ufficiali di ${book.title}` : `Official Notes for ${book.title}`)
                  }</span>
                </h3>
                <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                  ${chapterNotes.length}
                </span>
              </div>

              <div class="space-y-3">
                ${chapterNotes
                  .map((note) => {
                    const cat = noteCategoryMeta[note.category] || noteCategoryMeta.truth;
                    const noteText = note.text?.[uiLang] || note.text?.en || note.text?.it || '';
                    return `
                    <div id="bible-note-${note.chapter}-${note.verse}" class="rounded-xl border border-stone-300/70 dark:border-stone-700/70 bg-[var(--bg-card)]/70 p-3.5 sm:p-4 shadow-xs space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-full border ${cat.cls}">
                          ${cat.label}
                        </span>
                        <button class="cross-ref-jump-btn text-xs font-mono font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer" data-ref-book="${note.book}" data-ref-chapter="${note.chapter}" data-ref-verse="${note.verse}">
                          ${book.title} ${note.chapter}:${note.verse}
                        </button>
                      </div>

                      <p class="text-xs sm:text-sm font-serif text-[var(--text-primary)] leading-relaxed">
                        ${noteText}
                      </p>

                      ${
                        note.refs && note.refs.length > 0
                          ? `
                        <div class="flex flex-wrap items-center gap-1.5 pt-1">
                          <span class="text-[10px] uppercase tracking-wider font-sans text-[var(--text-muted)] mr-1">
                            ${t('reader.crossRefs', uiLang === 'it' ? 'Collegamenti:' : 'Cross-references:')}
                          </span>
                          ${note.refs
                            .map(
                              (ref) => `
                            <button class="cross-ref-jump-btn text-[11px] font-mono font-semibold px-2 py-0.5 rounded-lg bg-[var(--bg-secondary)] border border-stone-300 dark:border-stone-700 text-amber-800 dark:text-amber-300 hover:border-amber-600 hover:bg-amber-500/10 transition cursor-pointer" data-ref-book="${ref.book}" data-ref-chapter="${ref.chapter}" data-ref-verse="${ref.verse}">
                              🔗 ${getBookTitleById(ref.book)} ${ref.chapter}:${ref.verse}
                            </button>
                          `
                            )
                            .join('')}
                        </div>
                      `
                          : ''
                      }
                    </div>
                  `;
                  })
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

        </div>

        <!-- Bottom Chapter Navigation Bar -->
        <div class="bg-[var(--bg-card)] border border-stone-300 dark:border-stone-800 rounded-2xl p-3 sm:p-4 shadow-sm">
          ${renderBookChapterNavRow('bottom')}
        </div>

        <!-- Sticky Floating Multi-Verse Action Bar -->
        ${
          selectedCount > 0
            ? `
          <div class="fixed bottom-28 sm:bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[var(--bg-card)]/95 backdrop-blur-md border-2 border-amber-600/80 shadow-2xl rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 max-w-xl w-[92%] animate-fade-in parchment-border">
            
            <div class="flex items-center gap-2">
              <span class="bg-amber-600 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow-sm">
                ${selectedCount} ${selectedCount === 1 ? t('reader.verse', 'Verse') : t('reader.verses', 'Verses')}
              </span>
              <button id="btn-click-range-ref" class="text-xs sm:text-sm font-display font-bold text-[var(--accent-vermilion)] hover:text-amber-600 cursor-pointer flex items-center gap-1" title="${t('reader.clickToShare', 'Click to share')} ${currentCitationRange}">
                <span>${currentCitationRange}</span>
              </button>
            </div>

            <!-- Batch Palette and Share Selection Button -->
            <div class="flex items-center gap-2">
              <!-- Batch Highlights -->
              <div class="hidden sm:flex items-center gap-1 border-r border-stone-300 dark:border-stone-700 pr-2">
                <span class="text-[10px] text-[var(--text-muted)] mr-1">${t('reader.highlightAll', 'Highlight all:')}</span>
                <button class="batch-hl-btn w-3.5 h-3.5 rounded-full bg-amber-400 border border-amber-600 hover:scale-125 transition cursor-pointer" data-color="gold" title="${t('reader.palette.gold', 'Gold')}"></button>
                <button class="batch-hl-btn w-3.5 h-3.5 rounded-full bg-blue-400 border border-blue-600 hover:scale-125 transition cursor-pointer" data-color="blue" title="${t('reader.palette.blue', 'Blue')}"></button>
                <button class="batch-hl-btn w-3.5 h-3.5 rounded-full bg-red-400 border border-red-600 hover:scale-125 transition cursor-pointer" data-color="red" title="${t('reader.palette.red', 'Red')}"></button>
                <button class="batch-hl-btn w-3.5 h-3.5 rounded-full bg-emerald-400 border border-emerald-600 hover:scale-125 transition cursor-pointer" data-color="green" title="${t('reader.palette.green', 'Green')}"></button>
                <button class="batch-hl-btn w-3.5 h-3.5 rounded-full bg-purple-400 border border-purple-600 hover:scale-125 transition cursor-pointer" data-color="purple" title="${t('reader.palette.purple', 'Purple')}"></button>
                <button type="button" class="batch-remove-hl-btn text-[10px] text-red-500 hover:underline ml-1 font-sans cursor-pointer" title="${t('reader.removeHlTooltip', 'Remove highlights from selected verses')}">${t('reader.clear', 'Clear')}</button>
              </div>

              <!-- Listen to Selection -->
              <button id="btn-listen-selection" class="bg-[var(--bg-secondary)] border border-amber-600/60 hover:bg-amber-500/10 text-amber-700 dark:text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition active:scale-95 cursor-pointer" title="${t('reader.listenSelection', 'Ascolta i versetti selezionati')}">
                ${icons.speaker('w-3.5 h-3.5')}
                <span>${t('reader.listen', 'Ascolta')}</span>
              </button>

              <!-- Share Selection as Card -->
              <button id="btn-share-selection-card" class="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-md active:scale-95 cursor-pointer">
                ${icons.share('w-3.5 h-3.5')}
                <span>${t('reader.shareSelection', 'Share Range Card')}</span>
              </button>

              <!-- Clear Selection -->
              <button id="btn-clear-selection" class="text-xs text-[var(--text-muted)] hover:text-red-500 px-2 py-1 transition" title="${t('reader.clearSelection', 'Clear selection')}">
                ${icons.close('w-4 h-4')}
              </button>
            </div>

          </div>
        `
            : ''
        }

      </div>
    `;

    // 0. Bible Version Selector Change
    const versionSelect = container.querySelector('#select-bible-version');
    if (versionSelect) {
      versionSelect.addEventListener('change', async (e) => {
        stop();
        activeBibleVersion = e.target.value;
        await saveSetting('preferred_bible_version', activeBibleVersion);
        await ensureFullBibleLoaded(activeBibleVersion);
        selectedVerses.clear();
        await updateView();
      });
    }

    // 0b. Scripture Canon Selector Change
    const canonSelect = container.querySelector('#select-bible-canon');
    if (canonSelect) {
      canonSelect.addEventListener('change', async (e) => {
        stop();
        activeCanon = e.target.value;
        const allAvailableBooks = getLoadedBibleBooks(activeBibleVersion) || BIBLE_BOOKS;
        const currentActiveBooks = filterBooksByCanon(allAvailableBooks, activeCanon);
        if (!currentActiveBooks.some((b) => b.id === activeBookId)) {
          activeBookId = currentActiveBooks[0]?.id || 'gen';
          activeChapter = 1;
        }
        selectedVerses.clear();
        await updateView();
      });
    }

    const scrollToChapterTopIfBottom = (el) => {
      if (el?.getAttribute('data-nav-pos') === 'bottom') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    // 1. Book Selector Change
    container.querySelectorAll('.bible-book-select').forEach((bookSelect) => {
      bookSelect.addEventListener('change', async (e) => {
        stop();
        activeBookId = e.target.value;
        const allAvailableBooks = getLoadedBibleBooks(activeBibleVersion) || BIBLE_BOOKS;
        const currentActiveBooks = filterBooksByCanon(allAvailableBooks, activeCanon);
        const targetBook = currentActiveBooks.find((b) => b.id === activeBookId) || allAvailableBooks.find((b) => b.id === activeBookId);
        activeChapter = targetBook?.chapters?.[0] || 1;
        selectedVerses.clear();
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
        scrollToChapterTopIfBottom(bookSelect);
      });
    });

    // 2. Chapter Selector Change
    container.querySelectorAll('.bible-chapter-select').forEach((chapterSelect) => {
      chapterSelect.addEventListener('change', async (e) => {
        stop();
        activeChapter = parseInt(e.target.value, 10);
        selectedVerses.clear();
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
        scrollToChapterTopIfBottom(chapterSelect);
      });
    });

    // 3. Previous Chapter
    container.querySelectorAll('.bible-prev-chapter-btn').forEach((prevBtn) => {
      prevBtn.addEventListener('click', async () => {
        stop();
        if (currentChapterIndex > 0) {
          activeChapter = availableChapters[currentChapterIndex - 1];
        } else if (currentBookIndex > 0) {
          const prevBook = activeBooks[currentBookIndex - 1];
          activeBookId = prevBook.id;
          activeChapter = prevBook.chapters[prevBook.chapters.length - 1];
        }
        selectedVerses.clear();
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
        scrollToChapterTopIfBottom(prevBtn);
      });
    });

    // 4. Next Chapter
    container.querySelectorAll('.bible-next-chapter-btn').forEach((nextBtn) => {
      nextBtn.addEventListener('click', async () => {
        stop();
        if (currentChapterIndex < availableChapters.length - 1) {
          activeChapter = availableChapters[currentChapterIndex + 1];
        } else if (currentBookIndex < activeBooks.length - 1) {
          const nextBook = activeBooks[currentBookIndex + 1];
          activeBookId = nextBook.id;
          activeChapter = nextBook.chapters[0] || 1;
        }
        selectedVerses.clear();
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
        scrollToChapterTopIfBottom(nextBtn);
      });
    });

    // 5. Select All / Deselect All
    const selectAllBtn = container.querySelector('#btn-toggle-select-all');
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', async () => {
        if (selectedVerses.size === chapterData.verses.length) {
          selectedVerses.clear();
        } else {
          chapterData.verses.forEach((v) => selectedVerses.add(v.v));
        }
        await updateView();
      });
    }

    // 6. Checkbox Click and Verse Text Click
    container.querySelectorAll('.verse-checkbox-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const vNum = parseInt(btn.getAttribute('data-verse'), 10);
        if (selectedVerses.has(vNum)) {
          selectedVerses.delete(vNum);
        } else {
          selectedVerses.add(vNum);
        }
        await updateView();
      });
    });

    container.querySelectorAll('.verse-text-body').forEach((el) => {
      el.addEventListener('click', async () => {
        const vNum = parseInt(el.getAttribute('data-verse'), 10);
        if (selectedVerses.has(vNum)) {
          selectedVerses.delete(vNum);
        } else {
          selectedVerses.add(vNum);
        }
        await updateView();
      });
    });

    // 7. Individual Verse Highlight Listeners
    container.querySelectorAll('.hl-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const verseEl = e.target.closest('[data-verse-num]');
        const verseNum = parseInt(verseEl.getAttribute('data-verse-num'), 10);
        const color = btn.getAttribute('data-color');
        const existing = activeHighlights.find((h) => h.verse === verseNum);
        if (existing && existing.color === color) {
          await removeHighlight(activeBookId, activeChapter, verseNum);
        } else {
          await saveHighlight(activeBookId, activeChapter, verseNum, color);
        }
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
      });
    });

    container.querySelectorAll('.remove-hl-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const verseNum = parseInt(btn.getAttribute('data-verse'), 10);
        await removeHighlight(activeBookId, activeChapter, verseNum);
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
      });
    });

    // 8. Click on Verse Reference (Nome Numero:Numero) to Send Card Directly
    container.querySelectorAll('.verse-ref-click-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const vNum = parseInt(btn.getAttribute('data-verse-num'), 10);
        const vObj = chapterData.verses.find((v) => v.v === vNum);
        if (vObj) {
          const text = vObj.text || vObj.en;
          const ref = `${book.title} ${activeChapter}:${vNum}`;
          onOpenShareCard(text, ref);
        }
      });
    });

    // Individual Verse Share Card Button
    container.querySelectorAll('.share-single-verse-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const text = decodeURIComponent(btn.getAttribute('data-verse-text'));
        const ref = btn.getAttribute('data-ref');
        onOpenShareCard(text, ref);
      });
    });

    // 9. Multi-Verse Floating Action Bar Handlers
    const triggerShareSelection = () => {
      const sorted = [...selectedVerses].sort((a, b) => a - b);
      const combinedText = getCombinedVersesText(chapterData.verses, sorted);
      const citationRange = getCitationRange(book.title, activeChapter, sorted);
      onOpenShareCard(combinedText, citationRange);
    };

    const shareSelectionBtn = container.querySelector('#btn-share-selection-card');
    if (shareSelectionBtn) {
      shareSelectionBtn.addEventListener('click', triggerShareSelection);
    }

    const clickRangeRefBtn = container.querySelector('#btn-click-range-ref');
    if (clickRangeRefBtn) {
      clickRangeRefBtn.addEventListener('click', triggerShareSelection);
    }

    const clearSelectionBtn = container.querySelector('#btn-clear-selection');
    if (clearSelectionBtn) {
      clearSelectionBtn.addEventListener('click', async () => {
        selectedVerses.clear();
        await updateView();
      });
    }

    // 10. Batch Highlighting for Selected Verses
    container.querySelectorAll('.batch-hl-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const color = btn.getAttribute('data-color');
        const promises = [...selectedVerses].map((vNum) =>
          saveHighlight(activeBookId, activeChapter, vNum, color)
        );
        await Promise.all(promises);
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
      });
    });

    container.querySelectorAll('.batch-remove-hl-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const promises = [...selectedVerses].map((vNum) =>
          removeHighlight(activeBookId, activeChapter, vNum)
        );
        await Promise.all(promises);
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();
      });
    });

    // 11. Audio-Bibbia Chapter Playback Handler
    const audioChapterBtn = container.querySelector('#btn-audio-bible-chapter');
    if (audioChapterBtn) {
      audioChapterBtn.addEventListener('click', async () => {
        const state = getSpeechState();
        const currentTitle = `${book.title} ${isPsalm ? '' : `${chapterLabel} `}${activeChapter}`;
        if (state && (state.status === 'playing' || state.status === 'paused') && state.title === currentTitle) {
          togglePlayPause();
        } else {
          let startIdx = 0;
          if (selectedVerses.size > 0) {
            const minSelected = Math.min(...selectedVerses);
            const foundIdx = chapterData.verses.findIndex((v) => v.v === minSelected);
            if (foundIdx >= 0) startIdx = foundIdx;
          }
          await playVerses({
            title: currentTitle,
            verses: chapterData.verses,
            startIndex: startIdx,
            bibleVersionId: activeBibleVersion
          });
        }
      });
    }

    // 12. Audio-Bibbia Single Verse Handler
    container.querySelectorAll('.listen-single-verse-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const vNum = parseInt(btn.getAttribute('data-verse-num'), 10);
        const targetIdx = chapterData.verses.findIndex((v) => v.v === vNum);
        const currentTitle = `${book.title} ${isPsalm ? '' : `${chapterLabel} `}${activeChapter}`;
        await playVerses({
          title: currentTitle,
          verses: chapterData.verses,
          startIndex: targetIdx >= 0 ? targetIdx : 0,
          bibleVersionId: activeBibleVersion
        });
      });
    });

    // 13. Audio-Bibbia Selection Handler
    const listenSelectionBtn = container.querySelector('#btn-listen-selection');
    if (listenSelectionBtn) {
      listenSelectionBtn.addEventListener('click', async () => {
        const sortedSelected = [...selectedVerses].sort((a, b) => a - b);
        const selectedList = chapterData.verses.filter((v) => selectedVerses.has(v.v));
        if (selectedList.length === 0) return;
        await playVerses({
          title: currentCitationRange,
          verses: selectedList,
          startIndex: 0,
          bibleVersionId: activeBibleVersion
        });
      });
    }

    // 14. Verse Note Jump & Cross-Reference Navigation Handlers
    container.querySelectorAll('.verse-note-jump-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const vNum = btn.getAttribute('data-note-verse');
        const targetEl = container.querySelector(`#bible-note-${activeChapter}-${vNum}`) || container.querySelector('#bible-notes-section');
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetEl.classList.add('ring-2', 'ring-amber-500');
          setTimeout(() => targetEl.classList.remove('ring-2', 'ring-amber-500'), 2500);
        }
      });
    });

    container.querySelectorAll('.cross-ref-jump-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const targetBook = btn.getAttribute('data-ref-book');
        const targetChapter = parseInt(btn.getAttribute('data-ref-chapter'), 10);
        const targetVerse = parseInt(btn.getAttribute('data-ref-verse'), 10);
        if (!targetBook || !targetChapter || !allowedBookIds.has(targetBook)) return;

        stop();
        activeBookId = targetBook;
        activeChapter = targetChapter;
        selectedVerses.clear();
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();

        if (targetVerse) {
          setTimeout(() => {
            const verseEl = container.querySelector(`[data-verse-num="${targetVerse}"]`);
            if (verseEl) {
              verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              verseEl.classList.add('ring-2', 'ring-amber-500', 'bg-amber-500/15', 'rounded-xl', 'transition-all');
              setTimeout(() => verseEl.classList.remove('ring-2', 'ring-amber-500'), 4000);
            }
          }, 120);
        }
      });
    });

    // 15. Bookmarks Handlers (Chapter, Verse, Panel Toggle, Jump, Remove)
    const toggleBookmarkItem = async (bmBookId, bmChapter, bmVerse = null) => {
      const id = `${bmBookId}_${bmChapter}_${bmVerse || 0}`;
      const current = Array.isArray(await getSetting('bible_bookmarks', [])) ? await getSetting('bible_bookmarks', []) : [];
      const exists = current.some((bm) => bm.id === id);
      const updated = exists
        ? current.filter((bm) => bm.id !== id)
        : [{ id, bookId: bmBookId, chapter: bmChapter, verse: bmVerse, createdAt: new Date().toISOString() }, ...current];
      await saveSetting('bible_bookmarks', updated);
      await updateView();
    };

    container.querySelector('#btn-toggle-chapter-bookmark')?.addEventListener('click', () => {
      toggleBookmarkItem(activeBookId, activeChapter, null);
    });

    container.querySelector('#btn-toggle-bookmarks-panel')?.addEventListener('click', async () => {
      showBookmarksPanel = !showBookmarksPanel;
      await updateView();
    });

    container.querySelectorAll('.bookmark-verse-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const vNum = parseInt(btn.getAttribute('data-bm-verse'), 10);
        if (vNum) toggleBookmarkItem(activeBookId, activeChapter, vNum);
      });
    });

    container.querySelectorAll('.bookmark-remove-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-bm-id');
        const current = Array.isArray(await getSetting('bible_bookmarks', [])) ? await getSetting('bible_bookmarks', []) : [];
        await saveSetting('bible_bookmarks', current.filter((bm) => bm.id !== id));
        await updateView();
      });
    });

    container.querySelectorAll('.bookmark-jump-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const targetBook = btn.getAttribute('data-bm-book');
        const targetChapter = parseInt(btn.getAttribute('data-bm-chapter'), 10);
        const targetVerseAttr = btn.getAttribute('data-bm-verse');
        const targetVerse = targetVerseAttr ? parseInt(targetVerseAttr, 10) : null;
        if (!targetBook || !targetChapter || !allowedBookIds.has(targetBook)) return;

        stop();
        activeBookId = targetBook;
        activeChapter = targetChapter;
        selectedVerses.clear();
        activeHighlights = await getHighlights(activeBookId, activeChapter);
        await updateView();

        if (targetVerse) {
          setTimeout(() => {
            const verseEl = container.querySelector(`[data-verse-num="${targetVerse}"]`);
            if (verseEl) {
              verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              verseEl.classList.add('ring-2', 'ring-amber-500', 'bg-amber-500/15', 'rounded-xl', 'transition-all');
              setTimeout(() => verseEl.classList.remove('ring-2', 'ring-amber-500'), 4000);
            }
          }, 120);
        }
      });
    });
  }

  await updateView();

  if (deepLinkOptions.initialVerse) {
    setTimeout(() => {
      const verseEl = container.querySelector(`[data-verse-num="${deepLinkOptions.initialVerse}"]`);
      if (verseEl) {
        verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        verseEl.classList.add('ring-2', 'ring-amber-500', 'bg-amber-500/15', 'rounded-xl', 'p-1', 'transition-all');
        setTimeout(() => {
          verseEl.classList.remove('ring-2', 'ring-amber-500');
        }, 5000);
      }
    }, 180);

    if (deepLinkOptions.autoShare) {
      setTimeout(() => {
        const allBooks = getLoadedBibleBooks(activeBibleVersion) || BIBLE_BOOKS;
        const book = allBooks.find((b) => b.id === activeBookId) || allBooks[0];
        const chapterData = getChapterFromBible(activeBibleVersion, activeBookId, activeChapter) || SCRIPTURE_TEXTS[activeBookId]?.[activeChapter];
        const vObj = chapterData?.verses?.find((v) => v.v === deepLinkOptions.initialVerse);
        if (vObj) {
          const ref = `${book.title} ${activeChapter}:${deepLinkOptions.initialVerse}`;
          onOpenShareCard(vObj.text || vObj.en, ref);
        }
      }, 350);
    }
  }
}
