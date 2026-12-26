// Official Ecclesiastical Study Notes & Canon-Filtered Cross-References for Aura Sacra
// Covers all 80 books (Old Testament, Wisdom, Prophets, Deuterocanon & Apocrypha, Gospels, Epistles, Apocalypse).
// Categories: 'truth' (Verità), 'fact' (Fatto), 'recommendation' (Raccomandazione), 'reassurance' (Rassicurazione).
import { BIBLE_NOTES_I18N } from './bible-notes-i18n.js';

export const BIBLE_NOTES = [
  // ==========================================
  // 1-17: OLD TESTAMENT (PENTATEUCH & HISTORY)
  // ==========================================
  {
    book: 'gen', chapter: 1, verse: 1, category: 'truth',
    text: {
      it: 'Verità fondamentale della creazione: Dio esiste prima di ogni cosa e crea il cielo e la terra dal nulla per pura bontà e sapienza, non per necessità.',
      en: 'Foundational truth of creation: God exists before all things and creates heaven and earth out of nothing by pure goodness and wisdom, not necessity.'
    },
    refs: [{ book: 'john', chapter: 1, verse: 1 }, { book: 'ps', chapter: 33, verse: 6 }, { book: 'heb', chapter: 11, verse: 3 }, { book: 'wis', chapter: 11, verse: 24 }]
  },
  {
    book: 'gen', chapter: 1, verse: 27, category: 'truth',
    text: {
      it: 'Ogni essere umano — uomo e donna — è creato a immagine e somiglianza di Dio: da qui nasce la dignità inviolabile di ogni persona.',
      en: 'Every human being — male and female — is created in the image and likeness of God: from this flows the inviolable dignity of every person.'
    },
    refs: [{ book: 'ps', chapter: 8, verse: 5 }, { book: 'matt', chapter: 19, verse: 4 }, { book: 'jas', chapter: 3, verse: 9 }, { book: 'sir', chapter: 17, verse: 3 }]
  },
  {
    book: 'gen', chapter: 3, verse: 15, category: 'reassurance',
    text: {
      it: 'Protovangelo: subito dopo la caduta, Dio non abbandona l’umanità ma promette la vittoria definitiva sul male attraverso la discendenza della donna.',
      en: 'Protoevangelium: immediately after the Fall, God does not abandon humanity but promises final victory over evil through the offspring of the woman.'
    },
    refs: [{ book: 'gal', chapter: 4, verse: 4 }, { book: 'rev', chapter: 12, verse: 17 }, { book: 'rom', chapter: 16, verse: 20 }]
  },
  {
    book: 'gen', chapter: 12, verse: 1, category: 'recommendation',
    text: {
      it: 'La vocazione di Abramo insegna a fidarsi della parola di Dio anche quando non si conosce ancora la meta del cammino.',
      en: 'The call of Abraham teaches us to trust God’s word even when the destination of the journey is not yet visible.'
    },
    refs: [{ book: 'heb', chapter: 11, verse: 8 }, { book: 'acts', chapter: 7, verse: 3 }, { book: 'rom', chapter: 4, verse: 3 }]
  },
  {
    book: 'exod', chapter: 3, verse: 14, category: 'truth',
    text: {
      it: 'Fatto teologico centrale: Dio rivela il Suo Nome («Io sono colui che sono») come presenza fedele e attiva che ascolta il grido degli oppressi.',
      en: 'Central theological fact: God reveals His Name ("I AM WHO I AM") as a faithful, active presence who hears the cry of the oppressed.'
    },
    refs: [{ book: 'john', chapter: 8, verse: 58 }, { book: 'ps', chapter: 145, verse: 18 }, { book: 'wis', chapter: 13, verse: 1 }]
  },
  {
    book: 'exod', chapter: 20, verse: 1, category: 'recommendation',
    text: {
      it: 'I Dieci Comandamenti iniziano ricordando la liberazione («Io sono il Signore che ti ha fatto uscire dalla schiavitù»): la legge di Dio custodisce la libertà, non la toglie.',
      en: 'The Ten Commandments begin by recalling liberation ("I am the Lord who brought you out of slavery"): God’s law protects freedom, never diminishes it.'
    },
    refs: [{ book: 'deut', chapter: 5, verse: 6 }, { book: 'matt', chapter: 22, verse: 37 }, { book: 'rom', chapter: 13, verse: 9 }]
  },
  {
    book: 'lev', chapter: 19, verse: 18, category: 'recommendation',
    text: {
      it: 'Comandamento cardine già nell’Antico Testamento: non serbare rancore, ma ama il tuo prossimo come te stesso.',
      en: 'Keystone commandment already in the Old Testament: bear no grudge, but love your neighbor as yourself.'
    },
    refs: [{ book: 'matt', chapter: 22, verse: 39 }, { book: 'gal', chapter: 5, verse: 14 }, { book: 'tob', chapter: 4, verse: 15 }]
  },
  {
    book: 'num', chapter: 6, verse: 24, category: 'reassurance',
    text: {
      it: 'La benedizione sacerdotale di Aronne assicura che il Signore custodisce il credente, fa risplendere il Suo volto e dona la pace.',
      en: 'The priestly blessing of Aaron assures that the Lord guards the believer, makes His face shine upon them, and grants peace.'
    },
    refs: [{ book: 'ps', chapter: 67, verse: 1 }, { book: '2cor', chapter: 13, verse: 14 }, { book: 'john', chapter: 14, verse: 27 }]
  },
  {
    book: 'deut', chapter: 6, verse: 4, category: 'truth',
    text: {
      it: 'Lo «Shemà Israel» proclama l’unicità assoluta di Dio e l’amore totale con cuore, anima e forze, citato direttamente da Gesù come primo comandamento.',
      en: 'The "Shema Israel" proclaims the absolute oneness of God and total love with heart, soul, and strength, quoted directly by Jesus as the greatest commandment.'
    },
    refs: [{ book: 'mark', chapter: 12, verse: 29 }, { book: 'matt', chapter: 22, verse: 37 }, { book: '1cor', chapter: 8, verse: 6 }]
  },
  {
    book: 'deut', chapter: 31, verse: 6, category: 'reassurance',
    text: {
      it: 'Rassicurazione nelle prove: «Sii forte e coraggioso, non temere… il Signore tuo Dio cammina con te; non ti lascerà e non ti abbandonerà».',
      en: 'Reassurance in trials: "Be strong and courageous, do not fear… the Lord your God goes with you; He will never leave you nor forsake you."'
    },
    refs: [{ book: 'josh', chapter: 1, verse: 9 }, { book: 'heb', chapter: 13, verse: 5 }, { book: 'matt', chapter: 28, verse: 20 }]
  },
  {
    book: 'josh', chapter: 1, verse: 8, category: 'recommendation',
    text: {
      it: 'Raccomandazione spirituale: meditare la Parola giorno e notte rende saldo il cammino e dà discernimento nelle decisioni.',
      en: 'Spiritual recommendation: meditating on the Word day and night steadies the path and grants discernment in decisions.'
    },
    refs: [{ book: 'ps', chapter: 1, verse: 2 }, { book: '2tim', chapter: 3, verse: 16 }, { book: 'sir', chapter: 6, verse: 37 }]
  },
  {
    book: 'josh', chapter: 24, verse: 15, category: 'recommendation',
    text: {
      it: 'La scelta di Giosuè richiama alla coerenza personale e familiare: «Quanto a me e alla mia casa, serviremo il Signore».',
      en: 'Joshua’s choice calls for personal and family faithfulness: "As for me and my house, we will serve the Lord."'
    },
    refs: [{ book: '1kgs', chapter: 18, verse: 21 }, { book: 'matt', chapter: 6, verse: 24 }, { book: 'acts', chapter: 16, verse: 31 }]
  },
  {
    book: 'judg', chapter: 2, verse: 16, category: 'fact',
    text: {
      it: 'Fatto storico-spirituale ricorrente in Giudici: quando il popolo si allontana da Dio cade nell’oppressione, ma appena invoca aiuto Dio suscita liberatori.',
      en: 'Recurring historical-spiritual fact in Judges: when the people drift from God they fall into oppression, yet as soon as they cry out, God raises deliverers.'
    },
    refs: [{ book: 'ps', chapter: 106, verse: 43 }, { book: 'neh', chapter: 9, verse: 27 }, { book: '2tim', chapter: 2, verse: 13 }]
  },
  {
    book: 'ruth', chapter: 1, verse: 16, category: 'truth',
    text: {
      it: 'La fedeltà di Rut la Moabita dimostra che la grazia di Dio accoglie chiunque cerca rifugio sotto le Sue ali, inserendola nella genealogia di Cristo.',
      en: 'The faithfulness of Ruth the Moabite shows that God’s grace welcomes everyone who seeks refuge under His wings, placing her in the genealogy of Christ.'
    },
    refs: [{ book: 'matt', chapter: 1, verse: 5 }, { book: 'ps', chapter: 91, verse: 4 }, { book: 'acts', chapter: 10, verse: 34 }]
  },
  {
    book: '1sam', chapter: 16, verse: 7, category: 'truth',
    text: {
      it: 'Verità sul discernimento divino: «L’uomo guarda all’apparenza, ma il Signore guarda al cuore».',
      en: 'Truth about divine discernment: "Man looks at the outward appearance, but the Lord looks at the heart."'
    },
    refs: [{ book: 'ps', chapter: 139, verse: 1 }, { book: 'luke', chapter: 16, verse: 15 }, { book: '2cor', chapter: 10, verse: 7 }]
  },
  {
    book: '2sam', chapter: 7, verse: 16, category: 'fact',
    text: {
      it: 'Alleanza davidica: la promessa di un regno eterno alla casa di Davide si compie storicamente e spiritualmente in Gesù Cristo.',
      en: 'Davidic Covenant: the promise of an eternal kingdom to the house of David is fulfilled historically and spiritually in Jesus Christ.'
    },
    refs: [{ book: 'luke', chapter: 1, verse: 32 }, { book: 'isa', chapter: 9, verse: 6 }, { book: 'acts', chapter: 2, verse: 30 }]
  },
  {
    book: '1kgs', chapter: 3, verse: 9, category: 'recommendation',
    text: {
      it: 'Salomone chiede un cuore docile capace di discernere il bene dal male: chiedere la sapienza piace a Dio più di ricchezze o potere.',
      en: 'Solomon asks for a discerning heart to distinguish good from evil: asking for wisdom pleases God more than wealth or power.'
    },
    refs: [{ book: 'jas', chapter: 1, verse: 5 }, { book: 'prov', chapter: 3, verse: 13 }, { book: 'wis', chapter: 7, verse: 7 }]
  },
  {
    book: '1kgs', chapter: 19, verse: 12, category: 'reassurance',
    text: {
      it: 'Sul monte Oreb Dio parla a Elia non nel terremoto né nel fuoco, ma in una brezza leggera: anche nel silenzio e nella stanchezza Dio è vicino.',
      en: 'At Mount Horeb God speaks to Elijah not in the earthquake or fire, but in a gentle whisper: even in silence and exhaustion God is near.'
    },
    refs: [{ book: 'ps', chapter: 46, verse: 10 }, { book: 'matt', chapter: 11, verse: 28 }, { book: '2cor', chapter: 12, verse: 9 }]
  },
  {
    book: '2kgs', chapter: 6, verse: 16, category: 'reassurance',
    text: {
      it: 'Parola di conforto di Eliseo: «Non temere, perché quelli che sono con noi sono più numerosi di quelli che sono con loro».',
      en: 'Elisha’s word of comfort: "Do not fear, for those who are with us are more than those who are with them."'
    },
    refs: [{ book: 'rom', chapter: 8, verse: 31 }, { book: 'ps', chapter: 34, verse: 7 }, { book: '1jn', chapter: 4, verse: 4 }]
  },
  {
    book: '1chr', chapter: 16, verse: 11, category: 'recommendation',
    text: {
      it: 'Esortazione costante: cercare il Signore e la Sua forza, ricercare sempre il Suo volto e ricordare le Sue meraviglie.',
      en: 'Constant exhortation: seek the Lord and His strength, seek His face always, and remember His wonders.'
    },
    refs: [{ book: 'ps', chapter: 105, verse: 4 }, { book: 'matt', chapter: 7, verse: 7 }, { book: 'col', chapter: 3, verse: 1 }]
  },
  {
    book: '2chr', chapter: 7, verse: 14, category: 'reassurance',
    text: {
      it: 'Promessa solenne di perdono e guarigione: quando il popolo si umilia, prega e si converte, Dio ascolta dal cielo e risana.',
      en: 'Solemn promise of forgiveness and healing: when the people humble themselves, pray, and turn back, God hears from heaven and heals.'
    },
    refs: [{ book: 'jas', chapter: 4, verse: 10 }, { book: '1jn', chapter: 1, verse: 9 }, { book: 'man', chapter: 1, verse: 1 }]
  },
  {
    book: 'ezra', chapter: 7, verse: 10, category: 'recommendation',
    text: {
      it: 'Il modello di Esdra: applicare il cuore a studiare la Legge del Signore, metterla in pratica e insegnarla con umiltà.',
      en: 'Ezra’s model: set your heart to study the Law of the Lord, practice it, and teach it with humility.'
    },
    refs: [{ book: '2tim', chapter: 2, verse: 15 }, { book: 'jas', chapter: 1, verse: 22 }, { book: '1esd', chapter: 8, verse: 7 }]
  },
  {
    book: 'neh', chapter: 8, verse: 10, category: 'reassurance',
    text: {
      it: 'Verità consolante: «Non vi rattristate, perché la gioia del Signore è la vostra forza».',
      en: 'Consoling truth: "Do not grieve, for the joy of the Lord is your strength."'
    },
    refs: [{ book: 'phil', chapter: 4, verse: 4 }, { book: 'john', chapter: 15, verse: 11 }, { book: 'ps', chapter: 28, verse: 7 }]
  },
  {
    book: 'esth', chapter: 4, verse: 14, category: 'fact',
    text: {
      it: 'La Provvidenza opera anche quando Dio sembra nascosto: Ester è chiamata a servire il popolo «proprio per un tempo come questo».',
      en: 'Providence works even when God seems hidden: Esther is called to serve her people "for such a time as this."'
    },
    refs: [{ book: 'rom', chapter: 8, verse: 28 }, { book: 'prov', chapter: 16, verse: 9 }, { book: 'aesth', chapter: 14, verse: 3 }]
  },

  // ==========================================
  // 18-22: WISDOM & POETRY
  // ==========================================
  {
    book: 'job', chapter: 19, verse: 25, category: 'truth',
    text: {
      it: 'Nel mezzo della sofferenza ingiusta, Giobbe proclama la speranza nella risurrezione: «Io so che il mio Redentore è vivo».',
      en: 'In the midst of unjust suffering, Job proclaims hope in the resurrection: "I know that my Redeemer lives."'
    },
    refs: [{ book: '1cor', chapter: 15, verse: 20 }, { book: 'john', chapter: 11, verse: 25 }, { book: 'rom', chapter: 8, verse: 18 }]
  },
  {
    book: 'ps', chapter: 23, verse: 1, category: 'reassurance',
    text: {
      it: 'Il Salmo del Buon Pastore assicura che chi si affida a Dio non manca di ciò che è necessario per la vita eterna, nemmeno nella valle oscura.',
      en: 'The Psalm of the Good Shepherd assures that whoever trusts in God lacks nothing needed for eternal life, even in the darkest valley.'
    },
    refs: [{ book: 'john', chapter: 10, verse: 11 }, { book: 'ezek', chapter: 34, verse: 11 }, { book: '1pet', chapter: 2, verse: 25 }]
  },
  {
    book: 'ps', chapter: 91, verse: 1, category: 'reassurance',
    text: {
      it: 'Promessa di protezione spirituale per chi dimora sotto l’ombra dell’Altissimo: gli angeli custodiscono il cammino del giusto.',
      en: 'Promise of spiritual protection for those who dwell in the shelter of the Most High: angels guard the path of the righteous.'
    },
    refs: [{ book: 'luke', chapter: 10, verse: 19 }, { book: '2thess', chapter: 3, verse: 3 }, { book: 'heb', chapter: 1, verse: 14 }]
  },
  {
    book: 'prov', chapter: 3, verse: 5, category: 'recommendation',
    text: {
      it: 'Raccomandazione pratica per ogni scelta: confida nel Signore con tutto il cuore e non appoggiarti soltanto sulla tua intelligenza.',
      en: 'Practical recommendation for every choice: trust in the Lord with all your heart and do not lean only on your own understanding.'
    },
    refs: [{ book: 'jer', chapter: 17, verse: 7 }, { book: 'matt', chapter: 6, verse: 33 }, { book: 'ps', chapter: 37, verse: 5 }]
  },
  {
    book: 'eccl', chapter: 3, verse: 1, category: 'truth',
    text: {
      it: 'Ogni stagione della vita ha il suo tempo sotto il cielo; l’eternità posta da Dio nel cuore umano trova senso solo in Lui.',
      en: 'Every season of life has its appointed time under heaven; the eternity God placed in the human heart finds meaning only in Him.'
    },
    refs: [{ book: 'ps', chapter: 31, verse: 15 }, { book: 'gal', chapter: 6, verse: 9 }, { book: 'wis', chapter: 2, verse: 23 }]
  },
  {
    book: 'song', chapter: 8, verse: 6, category: 'truth',
    text: {
      it: 'L’amore fedele è forte come la morte: nella tradizione cristiana il Cantico raffigura l’amore sponsale di Cristo per la Chiesa e per ogni anima.',
      en: 'Faithful love is strong as death: in Christian tradition the Song of Songs depicts the spousal love of Christ for the Church and each soul.'
    },
    refs: [{ book: 'eph', chapter: 5, verse: 25 }, { book: 'hos', chapter: 2, verse: 19 }, { book: 'rev', chapter: 19, verse: 7 }]
  },

  // ==========================================
  // 23-39: PROPHETS
  // ==========================================
  {
    book: 'isa', chapter: 41, verse: 10, category: 'reassurance',
    text: {
      it: 'Rassicurazione diretta di Dio: «Non temere, perché io sono con te; non smarrirti, perché io sono il tuo Dio. Ti rendo forte e ti aiuto».',
      en: 'Direct reassurance from God: "Fear not, for I am with you; be not dismayed, for I am your God. I will strengthen you and help you."'
    },
    refs: [{ book: 'rom', chapter: 8, verse: 31 }, { book: 'phil', chapter: 4, verse: 13 }, { book: 'ps', chapter: 27, verse: 1 }]
  },
  {
    book: 'isa', chapter: 53, verse: 5, category: 'fact',
    text: {
      it: 'Profezia messianica del Servo Sofferente (circa 700 a.C.): «Egli è stato trafitto per i nostri delitti… per le sue piaghe noi siamo stati guariti».',
      en: 'Messianic prophecy of the Suffering Servant (c. 700 BC): "He was pierced for our transgressions… by His wounds we are healed."'
    },
    refs: [{ book: '1pet', chapter: 2, verse: 24 }, { book: 'acts', chapter: 8, verse: 32 }, { book: 'matt', chapter: 8, verse: 17 }]
  },
  {
    book: 'jer', chapter: 29, verse: 11, category: 'reassurance',
    text: {
      it: 'Dio rivela agli esiliati i Suoi progetti: «Progetti di pace e non di sventura, per concedervi un futuro pieno di speranza».',
      en: 'God reveals His plans to the exiles: "Plans for welfare and not for evil, to give you a future and a hope."'
    },
    refs: [{ book: 'rom', chapter: 15, verse: 13 }, { book: 'ps', chapter: 33, verse: 11 }, { book: 'bar', chapter: 2, verse: 30 }]
  },
  {
    book: 'lam', chapter: 3, verse: 22, category: 'reassurance',
    text: {
      it: 'Anche dopo la distruzione di Gerusalemme, la misericordia del Signore non è esaurita: si rinnova ogni mattina.',
      en: 'Even after the destruction of Jerusalem, the mercies of the Lord never come to an end: they are new every morning.'
    },
    refs: [{ book: 'ps', chapter: 30, verse: 5 }, { book: '2cor', chapter: 1, verse: 3 }, { book: 'heb', chapter: 4, verse: 16 }]
  },
  {
    book: 'ezek', chapter: 36, verse: 26, category: 'truth',
    text: {
      it: 'Promessa della Nuova Alleanza: Dio dona un cuore nuovo e uno spirito nuovo, sostituendo il cuore di pietra con un cuore di carne.',
      en: 'Promise of the New Covenant: God gives a new heart and a new spirit, replacing the heart of stone with a heart of flesh.'
    },
    refs: [{ book: '2cor', chapter: 5, verse: 17 }, { book: 'john', chapter: 3, verse: 5 }, { book: 'jer', chapter: 31, verse: 33 }]
  },
  {
    book: 'dan', chapter: 3, verse: 17, category: 'fact',
    text: {
      it: 'Testimonianza di fedeltà nella fornace ardente: Dio può liberare i Suoi fedeli e rimane con loro anche dentro la prova.',
      en: 'Testimony of faithfulness in the fiery furnace: God is able to deliver His faithful ones and stays with them even inside the trial.'
    },
    refs: [{ book: 'isa', chapter: 43, verse: 2 }, { book: 'heb', chapter: 11, verse: 34 }, { book: 'prazar', chapter: 1, verse: 1 }]
  },
  {
    book: 'hos', chapter: 6, verse: 6, category: 'recommendation',
    text: {
      it: 'Richiamo profetico citato da Gesù: Dio desidera misericordia e amore fedele più dei soli sacrifici esteriori.',
      en: 'Prophetic call quoted by Jesus: God desires mercy and steadfast love rather than outward sacrifice alone.'
    },
    refs: [{ book: 'matt', chapter: 9, verse: 13 }, { book: 'matt', chapter: 12, verse: 7 }, { book: 'mic', chapter: 6, verse: 8 }]
  },
  {
    book: 'joel', chapter: 2, verse: 28, category: 'fact',
    text: {
      it: 'Profezia dell’effusione dello Spirito Santo su ogni carne, proclamata dall’apostolo Pietro il giorno di Pentecoste.',
      en: 'Prophecy of the outpouring of the Holy Spirit on all flesh, proclaimed by the Apostle Peter on the day of Pentecost.'
    },
    refs: [{ book: 'acts', chapter: 2, verse: 17 }, { book: 'john', chapter: 14, verse: 26 }, { book: 'rom', chapter: 5, verse: 5 }]
  },
  {
    book: 'amos', chapter: 5, verse: 24, category: 'recommendation',
    text: {
      it: 'Raccomandazione sociale e morale: il vero culto si manifesta facendo scorrere il diritto e la giustizia verso i deboli.',
      en: 'Social and moral recommendation: true worship is shown by letting justice and righteousness roll on toward the vulnerable.'
    },
    refs: [{ book: 'jas', chapter: 1, verse: 27 }, { book: 'isa', chapter: 1, verse: 17 }, { book: 'matt', chapter: 23, verse: 23 }]
  },
  {
    book: 'obad', chapter: 1, verse: 15, category: 'truth',
    text: {
      it: 'Verità di giustizia divina: il giorno del Signore ristabilisce l’equità e libera chi era oppresso.',
      en: 'Truth of divine justice: the Day of the Lord restores equity and delivers those who were oppressed.'
    },
    refs: [{ book: 'gal', chapter: 6, verse: 7 }, { book: 'ps', chapter: 9, verse: 8 }, { book: 'rev', chapter: 11, verse: 15 }]
  },
  {
    book: 'jonah', chapter: 4, verse: 2, category: 'truth',
    text: {
      it: 'Il libro di Giona rivela la misericordia universale di Dio: Egli è lento all’ira e pronto a perdonare ogni città che si pente.',
      en: 'The book of Jonah reveals God’s universal mercy: He is slow to anger and ready to forgive every city that repents.'
    },
    refs: [{ book: 'matt', chapter: 12, verse: 40 }, { book: 'luke', chapter: 11, verse: 32 }, { book: '2pet', chapter: 3, verse: 9 }]
  },
  {
    book: 'mic', chapter: 6, verse: 8, category: 'recommendation',
    text: {
      it: 'Sintesi limpida di ciò che il Signore chiede all’uomo: «Praticare la giustizia, amare la bontà e camminare umilmente con il tuo Dio».',
      en: 'Clear summary of what the Lord requires: "To do justice, to love kindness, and to walk humbly with your God."'
    },
    refs: [{ book: 'matt', chapter: 23, verse: 23 }, { book: 'deut', chapter: 10, verse: 12 }, { book: '1pet', chapter: 5, verse: 5 }]
  },
  {
    book: 'nah', chapter: 1, verse: 7, category: 'reassurance',
    text: {
      it: 'Parola di rifugio: «Il Signore è buono, una fortezza nel giorno dell’angoscia; Egli conosce quelli che confidano in Lui».',
      en: 'Word of refuge: "The Lord is good, a stronghold in the day of trouble; He knows those who take refuge in Him."'
    },
    refs: [{ book: 'ps', chapter: 46, verse: 1 }, { book: '2tim', chapter: 2, verse: 19 }, { book: 'john', chapter: 10, verse: 14 }]
  },
  {
    book: 'hab', chapter: 2, verse: 4, category: 'truth',
    text: {
      it: 'Pietra miliare della teologia neotestamentaria: «Il giusto vivrà per la sua fede».',
      en: 'Cornerstone of New Testament theology: "The righteous shall live by his faith."'
    },
    refs: [{ book: 'rom', chapter: 1, verse: 17 }, { book: 'gal', chapter: 3, verse: 11 }, { book: 'heb', chapter: 10, verse: 38 }]
  },
  {
    book: 'zeph', chapter: 3, verse: 17, category: 'reassurance',
    text: {
      it: 'Immagine tenerissima dell’amore di Dio: Egli è in mezzo a te come Salvatore potente e si rallegra di te con canti di gioia.',
      en: 'Tender image of God’s love: He is in your midst as a mighty Savior and rejoices over you with singing.'
    },
    refs: [{ book: 'luke', chapter: 15, verse: 7 }, { book: 'isa', chapter: 62, verse: 5 }, { book: '1jn', chapter: 4, verse: 16 }]
  },
  {
    book: 'hag', chapter: 2, verse: 9, category: 'reassurance',
    text: {
      it: 'Promessa profetica: lo Spirito del Signore resta in mezzo al popolo e la gloria della nuova casa supererà l’antica nella pace.',
      en: 'Prophetic promise: the Spirit of the Lord remains among the people, and the glory of the latter house will surpass the former in peace.'
    },
    refs: [{ book: '1cor', chapter: 3, verse: 16 }, { book: 'john', chapter: 2, verse: 19 }, { book: 'eph', chapter: 2, verse: 21 }]
  },
  {
    book: 'zech', chapter: 9, verse: 9, category: 'fact',
    text: {
      it: 'Profezia compiuta nella Domenica delle Palme: il Re giusto e umile entra in Gerusalemme cavalcando un puledro d’asina.',
      en: 'Prophecy fulfilled on Palm Sunday: the righteous and humble King enters Jerusalem riding on a donkey’s colt.'
    },
    refs: [{ book: 'matt', chapter: 21, verse: 5 }, { book: 'john', chapter: 12, verse: 15 }, { book: 'phil', chapter: 2, verse: 8 }]
  },
  {
    book: 'mal', chapter: 3, verse: 6, category: 'truth',
    text: {
      it: 'Immutabilità e fedeltà di Dio: «Io sono il Signore, non cambio», perciò l’alleanza della misericordia resta salda.',
      en: 'Immutability and faithfulness of God: "I the Lord do not change," therefore the covenant of mercy stands firm.'
    },
    refs: [{ book: 'heb', chapter: 13, verse: 8 }, { book: 'jas', chapter: 1, verse: 17 }, { book: 'num', chapter: 23, verse: 19 }]
  },

  // ==========================================
  // 40-53: DEUTEROCANON & APOCRYPHA (14 BOOKS)
  // ==========================================
  {
    book: '1esd', chapter: 4, verse: 41, category: 'truth',
    text: {
      it: 'Proclamazione celebre: «Grande è la verità, e più forte di ogni altra cosa» — essa resta eterna al di sopra di ogni potere terreno.',
      en: 'Famous proclamation: "Great is truth, and stronger than all things" — it endures eternally above every earthly power.'
    },
    refs: [{ book: 'john', chapter: 8, verse: 32 }, { book: 'john', chapter: 14, verse: 6 }, { book: 'ps', chapter: 117, verse: 2 }]
  },
  {
    book: '2esd', chapter: 2, verse: 34, category: 'reassurance',
    text: {
      it: 'Esortazione alla vigilanza e alla speranza nella luce eterna preparata da Dio per chi persevera nella fede.',
      en: 'Exhortation to watchfulness and hope in the eternal light prepared by God for those who persevere in faith.'
    },
    refs: [{ book: 'matt', chapter: 25, verse: 13 }, { book: 'rev', chapter: 21, verse: 23 }, { book: '1thess', chapter: 5, verse: 5 }]
  },
  {
    book: 'tob', chapter: 4, verse: 15, category: 'recommendation',
    text: {
      it: 'La Regola d’Oro formulata da Tobia al figlio: «Non fare a nessuno ciò che non piace a te», accompagnata dalla carità verso i poveri.',
      en: 'The Golden Rule given by Tobit to his son: "Do to no one what you yourself dislike," paired with charity toward the poor.'
    },
    refs: [{ book: 'matt', chapter: 7, verse: 12 }, { book: 'luke', chapter: 6, verse: 31 }, { book: '1jn', chapter: 3, verse: 17 }]
  },
  {
    book: 'tob', chapter: 12, verse: 8, category: 'recommendation',
    text: {
      it: 'Consiglio dell’arcangelo Raffaele: «Buona cosa è la preghiera unita al digiuno, all’elemosina e alla giustizia».',
      en: 'Counsel of Archangel Raphael: "Prayer with fasting, almsgiving, and righteousness is better than hoarded wealth."'
    },
    refs: [{ book: 'matt', chapter: 6, verse: 1 }, { book: 'acts', chapter: 10, verse: 4 }, { book: '1pet', chapter: 4, verse: 8 }]
  },
  {
    book: 'jdt', chapter: 8, verse: 25, category: 'reassurance',
    text: {
      it: 'Giuditta ricorda che le prove non sono un abbandono di Dio, ma un crogiolo che purifica e fortifica chi spera nel Signore.',
      en: 'Judith reminds that trials are not abandonment by God, but a crucible that purifies and strengthens those who hope in the Lord.'
    },
    refs: [{ book: 'jas', chapter: 1, verse: 2 }, { book: '1pet', chapter: 1, verse: 7 }, { book: 'rom', chapter: 5, verse: 3 }]
  },
  {
    book: 'aesth', chapter: 14, verse: 3, category: 'reassurance',
    text: {
      it: 'Nella preghiera di Ester, il credente che si sente solo nel pericolo riconosce che Dio è l’unico Re e aiuto fedele.',
      en: 'In Esther’s prayer, the believer who feels alone in danger acknowledges that God is the only King and faithful helper.'
    },
    refs: [{ book: 'ps', chapter: 121, verse: 2 }, { book: 'esth', chapter: 4, verse: 16 }, { book: '2tim', chapter: 4, verse: 17 }]
  },
  {
    book: 'wis', chapter: 3, verse: 1, category: 'reassurance',
    text: {
      it: 'Rassicurazione sull’eternità: «Le anime dei giusti sono nelle mani di Dio, nessun tormento li toccherà; essi sono nella pace».',
      en: 'Reassurance about eternity: "The souls of the righteous are in the hand of God, and no torment will ever touch them; they are in peace."'
    },
    refs: [{ book: 'luke', chapter: 23, verse: 43 }, { book: 'phil', chapter: 1, verse: 23 }, { book: 'rev', chapter: 14, verse: 13 }]
  },
  {
    book: 'wis', chapter: 11, verse: 24, category: 'truth',
    text: {
      it: 'Verità sulla misericordia del Creatore: «Tu ami tutte le cose che esistono e non disprezzi nulla di ciò che hai creato».',
      en: 'Truth about the Creator’s mercy: "You love all things that exist and loathe nothing that You have made."'
    },
    refs: [{ book: 'john', chapter: 3, verse: 16 }, { book: 'ps', chapter: 145, verse: 9 }, { book: '1tim', chapter: 2, verse: 4 }]
  },
  {
    book: 'sir', chapter: 2, verse: 1, category: 'recommendation',
    text: {
      it: 'Saggezza per il cammino spirituale: «Figlio, se ti presenti per servire il Signore, preparati alla tentazione; mantieni retto il cuore e non agitarti nel tempo della prova».',
      en: 'Wisdom for the spiritual journey: "My child, when you come to serve the Lord, prepare yourself for testing; set your heart right and be steadfast."'
    },
    refs: [{ book: 'jas', chapter: 1, verse: 12 }, { book: '2tim', chapter: 3, verse: 12 }, { book: '1cor', chapter: 10, verse: 13 }]
  },
  {
    book: 'bar', chapter: 4, verse: 21, category: 'reassurance',
    text: {
      it: 'Parola di consolazione nella tribolazione: «Coraggio, figli, gridate a Dio; Egli vi libererà dalla mano dei nemici».',
      en: 'Word of consolation in tribulation: "Take courage, my children, cry to God; He will deliver you from the hand of your enemies."'
    },
    refs: [{ book: 'jer', chapter: 29, verse: 12 }, { book: 'ps', chapter: 34, verse: 17 }, { book: 'john', chapter: 16, verse: 33 }]
  },
  {
    book: 'prazar', chapter: 1, verse: 29, category: 'recommendation',
    text: {
      it: 'Il Cantico dei Tre Giovani nella fornace invita tutta la creazione — angeli, cieli, acque e uomini — a benedire e lodare il Signore in ogni circostanza.',
      en: 'The Song of the Three Youths in the furnace invites all creation — angels, heavens, waters, and humanity — to bless and praise the Lord in every circumstance.'
    },
    refs: [{ book: 'ps', chapter: 148, verse: 1 }, { book: 'dan', chapter: 3, verse: 28 }, { book: '1thess', chapter: 5, verse: 18 }]
  },
  {
    book: 'sus', chapter: 1, verse: 42, category: 'fact',
    text: {
      it: 'La storia di Susanna mostra che Dio conosce ogni cosa nascosta e difende l’innocente calunniato quando confida in Lui.',
      en: 'The account of Susanna shows that God knows every hidden thing and vindicates the falsely accused innocent who trusts in Him.'
    },
    refs: [{ book: 'ps', chapter: 37, verse: 6 }, { book: 'matt', chapter: 10, verse: 26 }, { book: '1pet', chapter: 3, verse: 16 }]
  },
  {
    book: 'bel', chapter: 1, verse: 5, category: 'truth',
    text: {
      it: 'Daniele smaschera l’inganno degli idoli muti: solo il Dio vivente che ha creato il cielo e la terra è degno di adorazione.',
      en: 'Daniel exposes the deception of mute idols: only the living God who created heaven and earth is worthy of worship.'
    },
    refs: [{ book: 'ps', chapter: 115, verse: 4 }, { book: 'acts', chapter: 14, verse: 15 }, { book: '1thess', chapter: 1, verse: 9 }]
  },
  {
    book: 'man', chapter: 1, verse: 1, category: 'reassurance',
    text: {
      it: 'La preghiera di Manasse è un modello di pentimento sincero: la misericordia di Dio è immensa e accoglie chi torna a Lui con cuore umile.',
      en: 'The Prayer of Manasseh is a model of sincere repentance: God’s mercy is boundless and welcomes all who return with a humble heart.'
    },
    refs: [{ book: 'ps', chapter: 51, verse: 17 }, { book: 'luke', chapter: 18, verse: 13 }, { book: '2chr', chapter: 33, verse: 12 }]
  },
  {
    book: '1macc', chapter: 3, verse: 18, category: 'reassurance',
    text: {
      it: 'Parola di fede di Giuda Maccabeo: la vittoria non dipende dal numero dell’esercito, ma dalla forza che viene dal Cielo.',
      en: 'Judas Maccabeus’s word of faith: victory does not depend on the size of the army, but on the strength that comes from Heaven.'
    },
    refs: [{ book: '1sam', chapter: 14, verse: 6 }, { book: 'ps', chapter: 20, verse: 7 }, { book: '2cor', chapter: 12, verse: 9 }]
  },
  {
    book: '2macc', chapter: 7, verse: 9, category: 'truth',
    text: {
      it: 'Testimonianza chiara della fede nella risurrezione dei corpi: il Re dell’universo risusciterà a vita eterna coloro che muoiono fedeli alle Sue leggi.',
      en: 'Clear testimony of faith in the resurrection of the body: the King of the universe will raise to eternal life those who die faithful to His laws.'
    },
    refs: [{ book: 'dan', chapter: 12, verse: 2 }, { book: 'john', chapter: 5, verse: 28 }, { book: '1cor', chapter: 15, verse: 42 }]
  },

  // ==========================================
  // 54-57: GOSPELS
  // ==========================================
  {
    book: 'matt', chapter: 5, verse: 3, category: 'truth',
    text: {
      it: 'Le Beatitudini capovolgono i criteri del mondo: i poveri in spirito, i miti, i misericordiosi e gli operatori di pace sono già eredi del Regno.',
      en: 'The Beatitudes overturn the world’s standards: the poor in spirit, the meek, the merciful, and the peacemakers are already heirs of the Kingdom.'
    },
    refs: [{ book: 'luke', chapter: 6, verse: 20 }, { book: 'ps', chapter: 37, verse: 11 }, { book: 'jas', chapter: 2, verse: 5 }]
  },
  {
    book: 'matt', chapter: 6, verse: 33, category: 'recommendation',
    text: {
      it: 'Raccomandazione liberatoria contro l’ansia: cercate prima il Regno di Dio e la sua giustizia, e tutto il necessario vi sarà dato in aggiunta.',
      en: 'Liberating recommendation against anxiety: seek first the Kingdom of God and His righteousness, and all that you need will be given besides.'
    },
    refs: [{ book: 'phil', chapter: 4, verse: 6 }, { book: '1pet', chapter: 5, verse: 7 }, { book: 'ps', chapter: 55, verse: 22 }]
  },
  {
    book: 'matt', chapter: 11, verse: 28, category: 'reassurance',
    text: {
      it: 'Invito personale di Gesù: «Venite a me, voi tutti che siete stanchi e oppressi, e io vi darò ristoro».',
      en: 'Personal invitation of Jesus: "Come to Me, all who labor and are heavy laden, and I will give you rest."'
    },
    refs: [{ book: 'ps', chapter: 23, verse: 3 }, { book: 'john', chapter: 6, verse: 37 }, { book: 'jer', chapter: 31, verse: 25 }]
  },
  {
    book: 'mark', chapter: 10, verse: 45, category: 'truth',
    text: {
      it: 'Cuore del Vangelo secondo Marco: il Figlio dell’uomo non è venuto per essere servito, ma per servire e dare la propria vita in riscatto per molti.',
      en: 'Heart of Mark’s Gospel: the Son of Man came not to be served, but to serve, and to give His life as a ransom for many.'
    },
    refs: [{ book: 'phil', chapter: 2, verse: 7 }, { book: 'isa', chapter: 53, verse: 11 }, { book: 'john', chapter: 13, verse: 14 }]
  },
  {
    book: 'mark', chapter: 11, verse: 24, category: 'recommendation',
    text: {
      it: 'Insegnamento sulla preghiera fiduciosa unita al perdono: credere nella bontà del Padre mentre si perdona chi ci ha offeso.',
      en: 'Teaching on trusting prayer united with forgiveness: believing in the Father’s goodness while forgiving those who wronged us.'
    },
    refs: [{ book: 'matt', chapter: 6, verse: 14 }, { book: 'jas', chapter: 1, verse: 6 }, { book: '1jn', chapter: 5, verse: 14 }]
  },
  {
    book: 'luke', chapter: 15, verse: 7, category: 'reassurance',
    text: {
      it: 'Le parabole della misericordia (pecora smarrita, moneta perduta, padre misericordioso) rivelano la gioia del Cielo per ogni peccatore che torna.',
      en: 'The parables of mercy (lost sheep, lost coin, prodigal father) reveal Heaven’s joy over every sinner who returns.'
    },
    refs: [{ book: 'ezek', chapter: 18, verse: 23 }, { book: '1tim', chapter: 1, verse: 15 }, { book: 'rom', chapter: 5, verse: 8 }]
  },
  {
    book: 'john', chapter: 1, verse: 1, category: 'truth',
    text: {
      it: 'Il Prologo di Giovanni attesta la divinità eterna del Verbo (Logos) fattosi carne in Gesù Cristo per donarci la vita dei figli di Dio.',
      en: 'John’s Prologue testifies to the eternal divinity of the Word (Logos) made flesh in Jesus Christ to grant us the life of children of God.'
    },
    refs: [{ book: 'gen', chapter: 1, verse: 1 }, { book: 'col', chapter: 1, verse: 15 }, { book: 'heb', chapter: 1, verse: 2 }]
  },
  {
    book: 'john', chapter: 3, verse: 16, category: 'truth',
    text: {
      it: 'Sintesi suprema dell’amore divino: Dio ha tanto amato il mondo da dare il Figlio unigenito perché chiunque crede non perisca ma abbia vita eterna.',
      en: 'Supreme summary of divine love: God so loved the world that He gave His only Son, that whoever believes in Him should not perish but have eternal life.'
    },
    refs: [{ book: 'rom', chapter: 5, verse: 8 }, { book: '1jn', chapter: 4, verse: 9 }, { book: 'wis', chapter: 11, verse: 24 }]
  },
  {
    book: 'john', chapter: 14, verse: 6, category: 'reassurance',
    text: {
      it: '«Non sia turbato il vostro cuore»: Gesù si rivela come la Via al Padre, la Verità che illumina e la Vita che vince la morte.',
      en: '"Let not your hearts be troubled": Jesus reveals Himself as the Way to the Father, the Truth that enlightens, and the Life that conquers death.'
    },
    refs: [{ book: 'acts', chapter: 4, verse: 12 }, { book: 'ps', chapter: 27, verse: 1 }, { book: 'heb', chapter: 10, verse: 20 }]
  },

  // ==========================================
  // 58-79: ACTS & EPISTLES
  // ==========================================
  {
    book: 'acts', chapter: 2, verse: 42, category: 'fact',
    text: {
      it: 'Fatto storico della Chiesa apostolica: i primi cristiani erano assidui nell’insegnamento degli apostoli, nella comunione fraterna, nello spezzare il pane e nelle preghiere.',
      en: 'Historical fact of the apostolic Church: the first Christians devoted themselves to the apostles’ teaching, fellowship, breaking of bread, and prayers.'
    },
    refs: [{ book: '1cor', chapter: 11, verse: 26 }, { book: 'heb', chapter: 10, verse: 25 }, { book: 'ps', chapter: 133, verse: 1 }]
  },
  {
    book: 'rom', chapter: 8, verse: 28, category: 'reassurance',
    text: {
      it: 'Grande rassicurazione cristiana: tutto concorre al bene di coloro che amano Dio, e nulla potrà mai separarci dall’amore di Cristo.',
      en: 'Great Christian reassurance: all things work together for good for those who love God, and nothing can ever separate us from the love of Christ.'
    },
    refs: [{ book: 'gen', chapter: 50, verse: 20 }, { book: 'john', chapter: 10, verse: 28 }, { book: 'ps', chapter: 138, verse: 8 }]
  },
  {
    book: '1cor', chapter: 13, verse: 13, category: 'truth',
    text: {
      it: 'Inno alla Carità: i doni e le conoscenze passeranno, ma restano fede, speranza e carità — e la più grande di tutte è l’amore.',
      en: 'Hymn to Love: gifts and knowledge will pass away, but faith, hope, and love abide — and the greatest of these is love.'
    },
    refs: [{ book: '1jn', chapter: 4, verse: 8 }, { book: 'col', chapter: 3, verse: 14 }, { book: 'john', chapter: 15, verse: 12 }]
  },
  {
    book: '2cor', chapter: 12, verse: 9, category: 'reassurance',
    text: {
      it: 'Parola del Signore a Paolo nella debolezza: «Ti basta la mia grazia; la forza infatti si manifesta pienamente nella debolezza».',
      en: 'The Lord’s word to Paul in weakness: "My grace is sufficient for you, for My power is made perfect in weakness."'
    },
    refs: [{ book: 'isa', chapter: 40, verse: 29 }, { book: 'phil', chapter: 4, verse: 13 }, { book: 'heb', chapter: 4, verse: 16 }]
  },
  {
    book: 'gal', chapter: 5, verse: 22, category: 'truth',
    text: {
      it: 'Il frutto dello Spirito Santo si riconosce nella vita concreta: amore, gioia, pace, pazienza, benevolenza, bontà, fedeltà, mitezza, dominio di sé.',
      en: 'The fruit of the Holy Spirit is recognized in daily life: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.'
    },
    refs: [{ book: 'john', chapter: 15, verse: 5 }, { book: 'rom', chapter: 14, verse: 17 }, { book: 'eph', chapter: 5, verse: 9 }]
  },
  {
    book: 'eph', chapter: 2, verse: 8, category: 'truth',
    text: {
      it: 'La salvezza è dono gratuito di Dio mediante la fede, non conquista del nostro orgoglio; siamo creati in Cristo per compiere opere buone.',
      en: 'Salvation is a free gift of God through faith, not an achievement of our pride; we are created in Christ Jesus for good works.'
    },
    refs: [{ book: 'titus', chapter: 3, verse: 5 }, { book: 'rom', chapter: 3, verse: 24 }, { book: 'jas', chapter: 2, verse: 17 }]
  },
  {
    book: 'eph', chapter: 6, verse: 11, category: 'recommendation',
    text: {
      it: 'L’armatura spirituale del cristiano: verità, giustizia, Vangelo di pace, scudo della fede, elmo della salvezza e spada della Parola di Dio.',
      en: 'The Christian’s spiritual armor: truth, righteousness, Gospel of peace, shield of faith, helmet of salvation, and sword of God’s Word.'
    },
    refs: [{ book: '1thess', chapter: 5, verse: 8 }, { book: 'isa', chapter: 59, verse: 17 }, { book: '2cor', chapter: 10, verse: 4 }]
  },
  {
    book: 'phil', chapter: 4, verse: 6, category: 'recommendation',
    text: {
      it: 'Rimedio evangelico contro l’angoscia: «Non angustiatevi per nulla», ma presentate ogni richiesta a Dio con preghiera e ringraziamento; la pace di Dio custodirà il cuore.',
      en: 'Gospel remedy for anxiety: "Do not be anxious about anything," but present every request to God with prayer and thanksgiving; God’s peace will guard your heart.'
    },
    refs: [{ book: '1pet', chapter: 5, verse: 7 }, { book: 'matt', chapter: 6, verse: 25 }, { book: 'john', chapter: 14, verse: 27 }]
  },
  {
    book: 'col', chapter: 3, verse: 12, category: 'recommendation',
    text: {
      it: 'Stile di vita cristiano: rivestitevi di tenerezza, bontà, umiltà, mansuetudine e magnanimità, perdonandovi a vicenda come il Signore vi ha perdonato.',
      en: 'Christian way of life: clothe yourselves with compassion, kindness, humility, meekness, and patience, forgiving each other as the Lord forgave you.'
    },
    refs: [{ book: 'eph', chapter: 4, verse: 32 }, { book: 'matt', chapter: 6, verse: 14 }, { book: '1cor', chapter: 13, verse: 4 }]
  },
  {
    book: '1thess', chapter: 5, verse: 16, category: 'recommendation',
    text: {
      it: 'Tre regole d’oro di San Paolo per ogni giornata: siate sempre lieti, pregate ininterrottamente, in ogni cosa rendete grazie.',
      en: 'St. Paul’s three golden rules for every day: rejoice always, pray without ceasing, give thanks in all circumstances.'
    },
    refs: [{ book: 'phil', chapter: 4, verse: 4 }, { book: 'rom', chapter: 12, verse: 12 }, { book: 'ps', chapter: 34, verse: 1 }]
  },
  {
    book: '2thess', chapter: 3, verse: 3, category: 'reassurance',
    text: {
      it: 'Certezza nella lotta spirituale: «Ma il Signore è fedele; Egli vi renderà saldi e vi custodirà dal Maligno».',
      en: 'Certainty in spiritual struggle: "But the Lord is faithful; He will establish you and guard you against the evil one."'
    },
    refs: [{ book: 'john', chapter: 17, verse: 15 }, { book: '1cor', chapter: 10, verse: 13 }, { book: 'ps', chapter: 121, verse: 7 }]
  },
  {
    book: '1tim', chapter: 2, verse: 5, category: 'truth',
    text: {
      it: 'Verità cristologica: «Uno solo è Dio e uno solo il mediatore fra Dio e gli uomini, l’uomo Cristo Gesù», che ha dato se stesso in riscatto per tutti.',
      en: 'Christological truth: "There is one God, and one mediator between God and men, the man Christ Jesus," who gave Himself as a ransom for all.'
    },
    refs: [{ book: 'heb', chapter: 9, verse: 15 }, { book: 'john', chapter: 14, verse: 6 }, { book: '1jn', chapter: 2, verse: 1 }]
  },
  {
    book: '2tim', chapter: 1, verse: 7, category: 'reassurance',
    text: {
      it: 'Dio non ci ha dato uno spirito di timidezza o paura, ma di forza, di amore e di saggezza.',
      en: 'God has not given us a spirit of fear or timidity, but of power, love, and self-control.'
    },
    refs: [{ book: 'rom', chapter: 8, verse: 15 }, { book: '1jn', chapter: 4, verse: 18 }, { book: 'josh', chapter: 1, verse: 9 }]
  },
  {
    book: 'titus', chapter: 3, verse: 4, category: 'truth',
    text: {
      it: 'Egli ci ha salvati non per opere giuste da noi compiute, ma per la Sua misericordia, mediante il lavacro di rigenerazione e rinnovamento nello Spirito Santo.',
      en: 'He saved us not because of righteous works we had done, but according to His own mercy, by the washing of regeneration and renewal of the Holy Spirit.'
    },
    refs: [{ book: 'eph', chapter: 2, verse: 8 }, { book: 'john', chapter: 3, verse: 5 }, { book: '1pet', chapter: 1, verse: 3 }]
  },
  {
    book: 'phlm', chapter: 1, verse: 16, category: 'recommendation',
    text: {
      it: 'Il Vangelo trasforma i rapporti umani dal profondo: Onesimo non è più trattato come schiavo, ma come fratello amatissimo in Cristo.',
      en: 'The Gospel transforms human relationships from within: Onesimus is no longer treated as a slave, but as a beloved brother in Christ.'
    },
    refs: [{ book: 'gal', chapter: 3, verse: 28 }, { book: 'col', chapter: 3, verse: 11 }, { book: 'matt', chapter: 23, verse: 8 }]
  },
  {
    book: 'heb', chapter: 4, verse: 16, category: 'reassurance',
    text: {
      it: 'Cristo conosce le nostre debolezze: «Accostiamoci dunque con piena fiducia al trono della grazia per ricevere misericordia e trovare grazia».',
      en: 'Christ knows our weaknesses: "Let us then with confidence draw near to the throne of grace, that we may receive mercy and find grace."'
    },
    refs: [{ book: 'heb', chapter: 10, verse: 19 }, { book: 'rom', chapter: 5, verse: 2 }, { book: 'ps', chapter: 103, verse: 13 }]
  },
  {
    book: 'heb', chapter: 11, verse: 1, category: 'truth',
    text: {
      it: 'Definizione biblica della fede: «La fede è fondamento di ciò che si spera e prova di ciò che non si vede».',
      en: 'Biblical definition of faith: "Faith is the assurance of things hoped for, the conviction of things not seen."'
    },
    refs: [{ book: '2cor', chapter: 4, verse: 18 }, { book: 'rom', chapter: 8, verse: 24 }, { book: 'gen', chapter: 15, verse: 6 }]
  },
  {
    book: 'jas', chapter: 1, verse: 5, category: 'recommendation',
    text: {
      it: 'Promessa pratica per chi cerca luce: «Se qualcuno di voi manca di sapienza, la domandi a Dio, che dona a tutti generosamente e senza rinfacciare».',
      en: 'Practical promise for those seeking light: "If any of you lacks wisdom, let him ask God, who gives generously to all without reproach."'
    },
    refs: [{ book: 'prov', chapter: 2, verse: 6 }, { book: 'matt', chapter: 7, verse: 7 }, { book: 'wis', chapter: 7, verse: 7 }]
  },
  {
    book: '1pet', chapter: 5, verse: 7, category: 'reassurance',
    text: {
      it: 'Invito alla pace interiore: «Gettate in Lui ogni vostra preoccupazione, perché Egli ha cura di voi».',
      en: 'Invitation to inner peace: "Cast all your anxieties on Him, because He cares for you."'
    },
    refs: [{ book: 'ps', chapter: 55, verse: 22 }, { book: 'matt', chapter: 6, verse: 26 }, { book: 'phil', chapter: 4, verse: 6 }]
  },
  {
    book: '2pet', chapter: 3, verse: 9, category: 'truth',
    text: {
      it: 'Il Signore non ritarda nel compiere la Sua promessa, ma usa pazienza verso di noi, non volendo che alcuno perisca ma che tutti giungano alla conversione.',
      en: 'The Lord is not slow to fulfill His promise, but is patient toward us, not wishing that any should perish, but that all should reach repentance.'
    },
    refs: [{ book: '1tim', chapter: 2, verse: 4 }, { book: 'ezek', chapter: 33, verse: 11 }, { book: 'rom', chapter: 2, verse: 4 }]
  },
  {
    book: '1jn', chapter: 4, verse: 8, category: 'truth',
    text: {
      it: 'Rivelazione suprema della natura divina: «Dio è amore» — e nell’amore perfetto non c’è timore.',
      en: 'Supreme revelation of the divine nature: "God is love" — and in perfected love there is no fear.'
    },
    refs: [{ book: '1jn', chapter: 4, verse: 18 }, { book: 'john', chapter: 3, verse: 16 }, { book: '1cor', chapter: 13, verse: 13 }]
  },
  {
    book: '2jn', chapter: 1, verse: 6, category: 'recommendation',
    text: {
      it: 'Amore e verità sono inseparabili: amare significa camminare secondo i comandamenti del Signore, custodendo la dottrina di Cristo.',
      en: 'Love and truth are inseparable: to love is to walk according to the Lord’s commandments, abiding in the teaching of Christ.'
    },
    refs: [{ book: 'john', chapter: 14, verse: 15 }, { book: '1jn', chapter: 5, verse: 3 }, { book: 'eph', chapter: 4, verse: 15 }]
  },
  {
    book: '3jn', chapter: 1, verse: 11, category: 'recommendation',
    text: {
      it: 'Consiglio cristiano essenziale: «Non imitare il male, ma il bene. Chi fa il bene è da Dio».',
      en: 'Essential Christian counsel: "Do not imitate evil, but imitate good. Whoever does good is from God."'
    },
    refs: [{ book: 'rom', chapter: 12, verse: 21 }, { book: '1pet', chapter: 3, verse: 11 }, { book: 'ps', chapter: 34, verse: 14 }]
  },
  {
    book: 'jude', chapter: 1, verse: 24, category: 'reassurance',
    text: {
      it: 'Dossologia di chiusura: Dio ha il potere di preservarvi da ogni caduta e di presentarvi davanti alla Sua gloria irreprensibili e nella gioia.',
      en: 'Closing doxology: God is able to keep you from stumbling and to present you blameless before His glory with great joy.'
    },
    refs: [{ book: 'rom', chapter: 16, verse: 25 }, { book: 'john', chapter: 10, verse: 29 }, { book: '1thess', chapter: 5, verse: 23 }]
  },

  // ==========================================
  // 80: APOCALYPSE / REVELATION
  // ==========================================
  {
    book: 'rev', chapter: 3, verse: 20, category: 'reassurance',
    text: {
      it: 'Cristo bussa con rispetto alla porta del cuore: «Se qualcuno ascolta la mia voce e apre la porta, io verrò da lui, cenerò con lui ed egli con me».',
      en: 'Christ knocks respectfully at the door of the heart: "If anyone hears My voice and opens the door, I will come in to him and eat with him, and he with Me."'
    },
    refs: [{ book: 'john', chapter: 14, verse: 23 }, { book: 'song', chapter: 5, verse: 2 }, { book: 'matt', chapter: 7, verse: 7 }]
  },
  {
    book: 'rev', chapter: 21, verse: 4, category: 'reassurance',
    text: {
      it: 'Promessa finale di tutta la Sacra Scrittura: Dio asciugherà ogni lacrima dai loro occhi; non vi sarà più morte, né lutto, né lamento, né affanno.',
      en: 'Final promise of all Sacred Scripture: God will wipe away every tear from their eyes; death shall be no more, neither mourning, nor crying, nor pain.'
    },
    refs: [{ book: 'isa', chapter: 25, verse: 8 }, { book: 'john', chapter: 16, verse: 22 }, { book: '1cor', chapter: 15, verse: 54 }]
  }
];

/**
 * Returns official notes for the given book and chapter, with cross-references
 * strictly filtered to books allowed by the user's selected Christian canon.
 */
export function getNotesForBookChapter(bookId, chapterNum, allowedBookIds) {
  const allowed = allowedBookIds instanceof Set ? allowedBookIds : new Set(allowedBookIds || []);
  const filterRefs = (notes) =>
    notes
      .map((note) => {
        const i18nKey = `${note.book}_${note.chapter}_${note.verse}`;
        const extraTexts = BIBLE_NOTES_I18N[i18nKey] || {};
        return {
          ...note,
          text: { ...note.text, ...extraTexts },
          refs: (note.refs || []).filter((ref) => allowed.size === 0 || allowed.has(ref.book))
        };
      });

  const exactChapterNotes = BIBLE_NOTES.filter((n) => n.book === bookId && n.chapter === chapterNum);
  if (exactChapterNotes.length > 0) {
    return { isExactChapter: true, notes: filterRefs(exactChapterNotes) };
  }

  const bookNotes = BIBLE_NOTES.filter((n) => n.book === bookId);
  return { isExactChapter: false, notes: filterRefs(bookNotes) };
}
