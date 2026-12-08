// data.js
const DATA_VERSION = '2026-12-08b'; // Bump dit bij elke wijziging: zo zie je meteen of je de nieuwste data draait

const kanaData = [
    // ==========================================
    // BASIS HIRAGANA (46 tekens)
    // ==========================================
    { kana: 'あ', romaji: 'a', groep: 'Hira: Klinkers', type: 'Hiragana' },
    { kana: 'い', romaji: 'i', groep: 'Hira: Klinkers', type: 'Hiragana' },
    { kana: 'う', romaji: 'u', groep: 'Hira: Klinkers', type: 'Hiragana' },
    { kana: 'え', romaji: 'e', groep: 'Hira: Klinkers', type: 'Hiragana' },
    { kana: 'お', romaji: 'o', groep: 'Hira: Klinkers', type: 'Hiragana' },

    { kana: 'か', romaji: 'ka', groep: 'Hira: K-Reeks', type: 'Hiragana' },
    { kana: 'き', romaji: 'ki', groep: 'Hira: K-Reeks', type: 'Hiragana' },
    { kana: 'く', romaji: 'ku', groep: 'Hira: K-Reeks', type: 'Hiragana' },
    { kana: 'け', romaji: 'ke', groep: 'Hira: K-Reeks', type: 'Hiragana' },
    { kana: 'こ', romaji: 'ko', groep: 'Hira: K-Reeks', type: 'Hiragana' },

    { kana: 'さ', romaji: 'sa', groep: 'Hira: S-Reeks', type: 'Hiragana' },
    { kana: 'し', romaji: 'shi', groep: 'Hira: S-Reeks', type: 'Hiragana' },
    { kana: 'す', romaji: 'su', groep: 'Hira: S-Reeks', type: 'Hiragana' },
    { kana: 'せ', romaji: 'se', groep: 'Hira: S-Reeks', type: 'Hiragana' },
    { kana: 'そ', romaji: 'so', groep: 'Hira: S-Reeks', type: 'Hiragana' },

    { kana: 'た', romaji: 'ta', groep: 'Hira: T-Reeks', type: 'Hiragana' },
    { kana: 'ち', romaji: 'chi', groep: 'Hira: T-Reeks', type: 'Hiragana' },
    { kana: 'つ', romaji: 'tsu', groep: 'Hira: T-Reeks', type: 'Hiragana' },
    { kana: 'て', romaji: 'te', groep: 'Hira: T-Reeks', type: 'Hiragana' },
    { kana: 'と', romaji: 'to', groep: 'Hira: T-Reeks', type: 'Hiragana' },

    { kana: 'な', romaji: 'na', groep: 'Hira: N-Reeks', type: 'Hiragana' },
    { kana: 'に', romaji: 'ni', groep: 'Hira: N-Reeks', type: 'Hiragana' },
    { kana: 'ぬ', romaji: 'nu', groep: 'Hira: N-Reeks', type: 'Hiragana' },
    { kana: 'ね', romaji: 'ne', groep: 'Hira: N-Reeks', type: 'Hiragana' },
    { kana: 'の', romaji: 'no', groep: 'Hira: N-Reeks', type: 'Hiragana' },

    { kana: 'は', romaji: 'ha', groep: 'Hira: H-Reeks', type: 'Hiragana' },
    { kana: 'ひ', romaji: 'hi', groep: 'Hira: H-Reeks', type: 'Hiragana' },
    { kana: 'ふ', romaji: 'fu', groep: 'Hira: H-Reeks', type: 'Hiragana' },
    { kana: 'へ', romaji: 'he', groep: 'Hira: H-Reeks', type: 'Hiragana' },
    { kana: 'ほ', romaji: 'ho', groep: 'Hira: H-Reeks', type: 'Hiragana' },

    { kana: 'ま', romaji: 'ma', groep: 'Hira: M-Reeks', type: 'Hiragana' },
    { kana: 'み', romaji: 'mi', groep: 'Hira: M-Reeks', type: 'Hiragana' },
    { kana: 'む', romaji: 'mu', groep: 'Hira: M-Reeks', type: 'Hiragana' },
    { kana: 'め', romaji: 'me', groep: 'Hira: M-Reeks', type: 'Hiragana' },
    { kana: 'も', romaji: 'mo', groep: 'Hira: M-Reeks', type: 'Hiragana' },

    { kana: 'や', romaji: 'ya', groep: 'Hira: Y-Reeks', type: 'Hiragana' },
    { kana: 'ゆ', romaji: 'yu', groep: 'Hira: Y-Reeks', type: 'Hiragana' },
    { kana: 'よ', romaji: 'yo', groep: 'Hira: Y-Reeks', type: 'Hiragana' },

    { kana: 'ら', romaji: 'ra', groep: 'Hira: R-Reeks', type: 'Hiragana' },
    { kana: 'り', romaji: 'ri', groep: 'Hira: R-Reeks', type: 'Hiragana' },
    { kana: 'る', romaji: 'ru', groep: 'Hira: R-Reeks', type: 'Hiragana' },
    { kana: 'れ', romaji: 're', groep: 'Hira: R-Reeks', type: 'Hiragana' },
    { kana: 'ろ', romaji: 'ro', groep: 'Hira: R-Reeks', type: 'Hiragana' },

    { kana: 'わ', romaji: 'wa', groep: 'Hira: W/N-Reeks', type: 'Hiragana' },
    { kana: 'を', romaji: 'wo', groep: 'Hira: W/N-Reeks', type: 'Hiragana' },
    { kana: 'ん', romaji: 'n',  groep: 'Hira: W/N-Reeks', type: 'Hiragana' },

    // ==========================================
    // HIRAGANA DAKUTEN & HANDAKUTEN (25 tekens)
    // ==========================================
    { kana: 'が', romaji: 'ga', groep: 'Hira: G-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ぎ', romaji: 'gi', groep: 'Hira: G-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ぐ', romaji: 'gu', groep: 'Hira: G-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'げ', romaji: 'ge', groep: 'Hira: G-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ご', romaji: 'go', groep: 'Hira: G-Reeks (Dakuten)', type: 'Hiragana' },

    { kana: 'ざ', romaji: 'za', groep: 'Hira: Z-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'じ', romaji: 'ji', groep: 'Hira: Z-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ず', romaji: 'zu', groep: 'Hira: Z-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ぜ', romaji: 'ze', groep: 'Hira: Z-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ぞ', romaji: 'zo', groep: 'Hira: Z-Reeks (Dakuten)', type: 'Hiragana' },

    { kana: 'だ', romaji: 'da', groep: 'Hira: D-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ぢ', romaji: 'dji', groep: 'Hira: D-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'づ', romaji: 'dzu', groep: 'Hira: D-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'で', romaji: 'de', groep: 'Hira: D-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ど', romaji: 'do', groep: 'Hira: D-Reeks (Dakuten)', type: 'Hiragana' },

    { kana: 'ば', romaji: 'ba', groep: 'Hira: B-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'び', romaji: 'bi', groep: 'Hira: B-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ぶ', romaji: 'bu', groep: 'Hira: B-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'べ', romaji: 'be', groep: 'Hira: B-Reeks (Dakuten)', type: 'Hiragana' },
    { kana: 'ぼ', romaji: 'bo', groep: 'Hira: B-Reeks (Dakuten)', type: 'Hiragana' },

    { kana: 'ぱ', romaji: 'pa', groep: 'Hira: P-Reeks (Handakuten)', type: 'Hiragana' },
    { kana: 'ぴ', romaji: 'pi', groep: 'Hira: P-Reeks (Handakuten)', type: 'Hiragana' },
    { kana: 'ぷ', romaji: 'pu', groep: 'Hira: P-Reeks (Handakuten)', type: 'Hiragana' },
    { kana: 'ぺ', romaji: 'pe', groep: 'Hira: P-Reeks (Handakuten)', type: 'Hiragana' },
    { kana: 'ぽ', romaji: 'po', groep: 'Hira: P-Reeks (Handakuten)', type: 'Hiragana' },

    // ==========================================
    // HIRAGANA COMBINATIES (YŌON), KLEINE っ EN LANGE KLINKERS
    // ==========================================
    { kana: 'きゃ', romaji: 'kya', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'きゅ', romaji: 'kyu', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'きょ', romaji: 'kyo', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'しゃ', romaji: 'sha/sya', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'しゅ', romaji: 'shu/syu', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'しょ', romaji: 'sho/syo', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'ちゃ', romaji: 'cha/tya', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'ちゅ', romaji: 'chu/tyu', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'ちょ', romaji: 'cho/tyo', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'にゃ', romaji: 'nya', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'にゅ', romaji: 'nyu', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'にょ', romaji: 'nyo', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'ひゃ', romaji: 'hya', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'ひゅ', romaji: 'hyu', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'ひょ', romaji: 'hyo', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'みゃ', romaji: 'mya', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'みゅ', romaji: 'myu', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'みょ', romaji: 'myo', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'りゃ', romaji: 'rya', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'りゅ', romaji: 'ryu', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'りょ', romaji: 'ryo', groep: 'Hira: Combinaties', type: 'Hiragana' },
    { kana: 'ぎゃ', romaji: 'gya', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'ぎゅ', romaji: 'gyu', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'ぎょ', romaji: 'gyo', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'じゃ', romaji: 'ja/jya/zya', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'じゅ', romaji: 'ju/jyu/zyu', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'じょ', romaji: 'jo/jyo/zyo', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'びゃ', romaji: 'bya', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'びゅ', romaji: 'byu', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'びょ', romaji: 'byo', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'ぴゃ', romaji: 'pya', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'ぴゅ', romaji: 'pyu', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'ぴょ', romaji: 'pyo', groep: 'Hira: Combinaties (Dakuten)', type: 'Hiragana' },
    { kana: 'きって', romaji: 'kitte', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'postzegel' },
    { kana: 'ざっし', romaji: 'zasshi', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'tijdschrift' },
    { kana: 'いっしょ', romaji: 'issho', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'samen' },
    { kana: 'もっと', romaji: 'motto', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'meer' },
    { kana: 'ちょっと', romaji: 'chotto/tyotto', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'een beetje' },
    { kana: 'きっぷ', romaji: 'kippu', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'kaartje' },
    { kana: 'がっき', romaji: 'gakki', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'muziekinstrument' },
    { kana: 'まっちゃ', romaji: 'maccha/matcha', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'matcha-thee' },
    { kana: 'せっけん', romaji: 'sekken', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'zeep' },
    { kana: 'にっき', romaji: 'nikki', groep: 'Hira: Kleine っ', type: 'Hiragana', uitleg: 'dagboek' },
    { kana: 'くうき', romaji: 'kuuki/kūki', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'lucht (om in te ademen)' },
    { kana: 'すうがく', romaji: 'suugaku/sūgaku', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'wiskunde' },
    { kana: 'えいが', romaji: 'eiga', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'film' },
    { kana: 'ゆうき', romaji: 'yuuki/yūki', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'moed' },
    { kana: 'ふうせん', romaji: 'fuusen/fūsen', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'ballon' },
    { kana: 'こおり', romaji: 'koori/kōri', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'ijs' },
    { kana: 'おおさか', romaji: 'oosaka/ōsaka/osaka', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'Osaka' },
    { kana: 'ぎゅうにゅう', romaji: 'gyuunyuu/gyūnyū', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'melk' },
    { kana: 'りょこう', romaji: 'ryokou/ryokoo/ryokō', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'reis' },
    { kana: 'へいわ', romaji: 'heiwa', groep: 'Hira: Lange klinkers', type: 'Hiragana', uitleg: 'vrede' },

    // ==========================================
    // BASIS KATAKANA (46 tekens)
    // ==========================================
    { kana: 'ア', romaji: 'a', groep: 'Kata: Klinkers', type: 'Katakana' },
    { kana: 'イ', romaji: 'i', groep: 'Kata: Klinkers', type: 'Katakana' },
    { kana: 'ウ', romaji: 'u', groep: 'Kata: Klinkers', type: 'Katakana' },
    { kana: 'エ', romaji: 'e', groep: 'Kata: Klinkers', type: 'Katakana' },
    { kana: 'オ', romaji: 'o', groep: 'Kata: Klinkers', type: 'Katakana' },

    { kana: 'カ', romaji: 'ka', groep: 'Kata: K-Reeks', type: 'Katakana' },
    { kana: 'キ', romaji: 'ki', groep: 'Kata: K-Reeks', type: 'Katakana' },
    { kana: 'ク', romaji: 'ku', groep: 'Kata: K-Reeks', type: 'Katakana' },
    { kana: 'ケ', romaji: 'ke', groep: 'Kata: K-Reeks', type: 'Katakana' },
    { kana: 'コ', romaji: 'ko', groep: 'Kata: K-Reeks', type: 'Katakana' },

    { kana: 'サ', romaji: 'sa', groep: 'Kata: S-Reeks', type: 'Katakana' },
    { kana: 'シ', romaji: 'shi', groep: 'Kata: S-Reeks', type: 'Katakana' },
    { kana: 'ス', romaji: 'su', groep: 'Kata: S-Reeks', type: 'Katakana' },
    { kana: 'セ', romaji: 'se', groep: 'Kata: S-Reeks', type: 'Katakana' },
    { kana: 'ソ', romaji: 'so', groep: 'Kata: S-Reeks', type: 'Katakana' },

    { kana: 'タ', romaji: 'ta', groep: 'Kata: T-Reeks', type: 'Katakana' },
    { kana: 'チ', romaji: 'chi', groep: 'Kata: T-Reeks', type: 'Katakana' },
    { kana: 'ツ', romaji: 'tsu', groep: 'Kata: T-Reeks', type: 'Katakana' },
    { kana: 'テ', romaji: 'te', groep: 'Kata: T-Reeks', type: 'Katakana' },
    { kana: 'ト', romaji: 'to', groep: 'Kata: T-Reeks', type: 'Katakana' },

    { kana: 'ナ', romaji: 'na', groep: 'Kata: N-Reeks', type: 'Katakana' },
    { kana: 'ニ', romaji: 'ni', groep: 'Kata: N-Reeks', type: 'Katakana' },
    { kana: 'ヌ', romaji: 'nu', groep: 'Kata: N-Reeks', type: 'Katakana' },
    { kana: 'ネ', romaji: 'ne', groep: 'Kata: N-Reeks', type: 'Katakana' },
    { kana: 'ノ', romaji: 'no', groep: 'Kata: N-Reeks', type: 'Katakana' },

    { kana: 'ハ', romaji: 'ha', groep: 'Kata: H-Reeks', type: 'Katakana' },
    { kana: 'ヒ', romaji: 'hi', groep: 'Kata: H-Reeks', type: 'Katakana' },
    { kana: 'フ', romaji: 'fu', groep: 'Kata: H-Reeks', type: 'Katakana' },
    { kana: 'ヘ', romaji: 'he', groep: 'Kata: H-Reeks', type: 'Katakana' },
    { kana: 'ホ', romaji: 'ho', groep: 'Kata: H-Reeks', type: 'Katakana' },

    { kana: 'マ', romaji: 'ma', groep: 'Kata: M-Reeks', type: 'Katakana' },
    { kana: 'ミ', romaji: 'mi', groep: 'Kata: M-Reeks', type: 'Katakana' },
    { kana: 'ム', romaji: 'mu', groep: 'Kata: M-Reeks', type: 'Katakana' },
    { kana: 'メ', romaji: 'me', groep: 'Kata: M-Reeks', type: 'Katakana' },
    { kana: 'モ', romaji: 'mo', groep: 'Kata: M-Reeks', type: 'Katakana' },

    { kana: 'ヤ', romaji: 'ya', groep: 'Kata: Y-Reeks', type: 'Katakana' },
    { kana: 'ユ', romaji: 'yu', groep: 'Kata: Y-Reeks', type: 'Katakana' },
    { kana: 'ヨ', romaji: 'yo', groep: 'Kata: Y-Reeks', type: 'Katakana' },

    { kana: 'ラ', romaji: 'ra', groep: 'Kata: R-Reeks', type: 'Katakana' },
    { kana: 'リ', romaji: 'ri', groep: 'Kata: R-Reeks', type: 'Katakana' },
    { kana: 'ル', romaji: 'ru', groep: 'Kata: R-Reeks', type: 'Katakana' },
    { kana: 'レ', romaji: 're', groep: 'Kata: R-Reeks', type: 'Katakana' },
    { kana: 'ロ', romaji: 'ro', groep: 'Kata: R-Reeks', type: 'Katakana' },

    { kana: 'ワ', romaji: 'wa', groep: 'Kata: W/N-Reeks', type: 'Katakana' },
    { kana: 'ヲ', romaji: 'wo', groep: 'Kata: W/N-Reeks', type: 'Katakana' },
    { kana: 'ン', romaji: 'n',  groep: 'Kata: W/N-Reeks', type: 'Katakana' },

    // ==========================================
    // KATAKANA DAKUTEN & HANDAKUTEN (25 tekens)
    // ==========================================
    { kana: 'ガ', romaji: 'ga', groep: 'Kata: G-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ギ', romaji: 'gi', groep: 'Kata: G-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'グ', romaji: 'gu', groep: 'Kata: G-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ゲ', romaji: 'ge', groep: 'Kata: G-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ゴ', romaji: 'go', groep: 'Kata: G-Reeks (Dakuten)', type: 'Katakana' },

    { kana: 'ザ', romaji: 'za', groep: 'Kata: Z-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ジ', romaji: 'ji', groep: 'Kata: Z-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ズ', romaji: 'zu', groep: 'Kata: Z-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ゼ', romaji: 'ze', groep: 'Kata: Z-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ゾ', romaji: 'zo', groep: 'Kata: Z-Reeks (Dakuten)', type: 'Katakana' },

    { kana: 'ダ', romaji: 'da', groep: 'Kata: D-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ヂ', romaji: 'dji', groep: 'Kata: D-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ヅ', romaji: 'dzu', groep: 'Kata: D-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'デ', romaji: 'de', groep: 'Kata: D-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ド', romaji: 'do', groep: 'Kata: D-Reeks (Dakuten)', type: 'Katakana' },

    { kana: 'バ', romaji: 'ba', groep: 'Kata: B-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ビ', romaji: 'bi', groep: 'Kata: B-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ブ', romaji: 'bu', groep: 'Kata: B-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ベ', romaji: 'be', groep: 'Kata: B-Reeks (Dakuten)', type: 'Katakana' },
    { kana: 'ボ', romaji: 'bo', groep: 'Kata: B-Reeks (Dakuten)', type: 'Katakana' },

    { kana: 'パ', romaji: 'pa', groep: 'Kata: P-Reeks (Handakuten)', type: 'Katakana' },
    { kana: 'ピ', romaji: 'pi', groep: 'Kata: P-Reeks (Handakuten)', type: 'Katakana' },
    { kana: 'プ', romaji: 'pu', groep: 'Kata: P-Reeks (Handakuten)', type: 'Katakana' },
    { kana: 'ペ', romaji: 'pe', groep: 'Kata: P-Reeks (Handakuten)', type: 'Katakana' },
    { kana: 'ポ', romaji: 'po', groep: 'Kata: P-Reeks (Handakuten)', type: 'Katakana' },

    // ==========================================
    // KATAKANA COMBINATIES, KLEINE ッ, LANGE KLINKERS (ー) EN EXTRA KLANKEN
    // ==========================================
    { kana: 'キャ', romaji: 'kya', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'キュ', romaji: 'kyu', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'キョ', romaji: 'kyo', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'シャ', romaji: 'sha/sya', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'シュ', romaji: 'shu/syu', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ショ', romaji: 'sho/syo', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'チャ', romaji: 'cha/tya', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'チュ', romaji: 'chu/tyu', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'チョ', romaji: 'cho/tyo', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ニャ', romaji: 'nya', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ニュ', romaji: 'nyu', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ニョ', romaji: 'nyo', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ヒャ', romaji: 'hya', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ヒュ', romaji: 'hyu', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ヒョ', romaji: 'hyo', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ミャ', romaji: 'mya', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ミュ', romaji: 'myu', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ミョ', romaji: 'myo', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'リャ', romaji: 'rya', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'リュ', romaji: 'ryu', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'リョ', romaji: 'ryo', groep: 'Kata: Combinaties', type: 'Katakana' },
    { kana: 'ギャ', romaji: 'gya', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ギュ', romaji: 'gyu', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ギョ', romaji: 'gyo', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ジャ', romaji: 'ja/jya/zya', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ジュ', romaji: 'ju/jyu/zyu', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ジョ', romaji: 'jo/jyo/zyo', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ビャ', romaji: 'bya', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ビュ', romaji: 'byu', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ビョ', romaji: 'byo', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ピャ', romaji: 'pya', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ピュ', romaji: 'pyu', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ピョ', romaji: 'pyo', groep: 'Kata: Combinaties (Dakuten)', type: 'Katakana' },
    { kana: 'ベッド', romaji: 'beddo', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: 'bed' },
    { kana: 'ネット', romaji: 'netto', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: 'internet / net' },
    { kana: 'ポケット', romaji: 'poketto', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: '(broek)zak' },
    { kana: 'チケット', romaji: 'chiketto', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: 'ticket' },
    { kana: 'サッカー', romaji: 'sakkaa/sakkā', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: 'voetbal' },
    { kana: 'カップ', romaji: 'kappu', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: 'kopje' },
    { kana: 'ロボット', romaji: 'robotto', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: 'robot' },
    { kana: 'クッキー', romaji: 'kukkii/kukkī', groep: 'Kata: Kleine ッ', type: 'Katakana', uitleg: 'koekje' },
    { kana: 'ケーキ', romaji: 'keeki/kēki', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'taart' },
    { kana: 'スキー', romaji: 'sukii/sukī', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'skiën' },
    { kana: 'ゲーム', romaji: 'geemu/gēmu', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'spel / game' },
    { kana: 'スープ', romaji: 'suupu/sūpu', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'soep' },
    { kana: 'タクシー', romaji: 'takushii/takushī', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'taxi' },
    { kana: 'メール', romaji: 'meeru/mēru', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'e-mail' },
    { kana: 'ボール', romaji: 'booru/bōru', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'bal' },
    { kana: 'カレー', romaji: 'karee/karē', groep: 'Kata: Lange klinkers (ー)', type: 'Katakana', uitleg: 'curry' },
    { kana: 'ティ', romaji: 'ti', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'ti (bijv. パーティー = feest)' },
    { kana: 'ディ', romaji: 'di', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'di (bijv. ディズニー)' },
    { kana: 'ファ', romaji: 'fa', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'fa (bijv. ファン = fan)' },
    { kana: 'フィ', romaji: 'fi', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'fi (bijv. フィルム = film)' },
    { kana: 'フェ', romaji: 'fe', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'fe (bijv. カフェ = café)' },
    { kana: 'フォ', romaji: 'fo', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'fo (bijv. フォーク = vork)' },
    { kana: 'ウィ', romaji: 'wi', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'wi (bijv. ウィーン = Wenen)' },
    { kana: 'ウェ', romaji: 'we', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'we (bijv. ウェブ = web)' },
    { kana: 'ウォ', romaji: 'wo', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'wo (bijv. ウォーター)' },
    { kana: 'チェ', romaji: 'che', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'che (bijv. チェック = check)' },
    { kana: 'シェ', romaji: 'she', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'she (bijv. シェフ = chef)' },
    { kana: 'ジェ', romaji: 'je', groep: 'Kata: Extra klanken', type: 'Katakana', uitleg: 'je (bijv. ジェット = jet)' }
];

const woordenData = [
    // ==========================================
    // THEMA: DIEREN
    // ==========================================
    { kana: 'いぬ', romaji: 'inu', betekenis: 'Hond', type: 'Woord', thema: 'Dieren', niveau: 'N5' },
    { kana: 'ねこ', romaji: 'neko', betekenis: 'Kat', type: 'Woord', thema: 'Dieren', niveau: 'N5' },
    { kana: 'とり', romaji: 'tori', betekenis: 'Vogel', type: 'Woord', thema: 'Dieren', niveau: 'N5' },
    { kana: 'うし', romaji: 'ushi', betekenis: 'Koe', type: 'Woord', thema: 'Dieren', niveau: 'N4' },
    { kana: 'うま', romaji: 'uma', betekenis: 'Paard', type: 'Woord', thema: 'Dieren', niveau: 'N4' },
    { kana: 'さる', romaji: 'saru', betekenis: 'Aap', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'くま', romaji: 'kuma', betekenis: 'Beer', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'かめ', romaji: 'kame', betekenis: 'Schildpad', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'へび', romaji: 'hebi', betekenis: 'Slang', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'ぞう', romaji: 'zou', betekenis: 'Olifant', type: 'Woord', thema: 'Dieren', niveau: 'N3' }, 
    { kana: 'とら', romaji: 'tora', betekenis: 'Tijger', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'しか', romaji: 'shika', betekenis: 'Hert', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'かに', romaji: 'kani', betekenis: 'Krab', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'きつね', romaji: 'kitsune', betekenis: 'Vos', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'ぶた', romaji: 'buta', betekenis: 'Varken', type: 'Woord', thema: 'Dieren', niveau: 'N4' }, 
    { kana: 'かば', romaji: 'kaba', betekenis: 'Nijlpaard', type: 'Woord', thema: 'Dieren', niveau: 'N3' }, 
    { kana: 'パンダ', romaji: 'panda', betekenis: 'Panda', type: 'Woord', thema: 'Dieren', niveau: 'N3' }, 
    { kana: 'ペンギン', romaji: 'pengin', betekenis: 'Pinguïn', type: 'Woord', thema: 'Dieren', niveau: 'N3' }, 

    // ==========================================
    // THEMA: INSECTEN (NIEUW)
    // ==========================================
    { kana: 'あり', romaji: 'ari', betekenis: 'Mier', type: 'Woord', thema: 'Insecten', niveau: 'N3' },
    { kana: 'むし', romaji: 'mushi', betekenis: 'Insect / Kever', type: 'Woord', thema: 'Insecten', niveau: 'N4' },
    { kana: 'す', romaji: 'su', betekenis: 'Nest / Web', type: 'Woord', thema: 'Insecten', niveau: 'N3' },
    { kana: 'くも', romaji: 'kumo', betekenis: 'Spin', type: 'Woord', thema: 'Insecten', niveau: 'N3' },
    { kana: 'はち', romaji: 'hachi', betekenis: 'Bij', type: 'Woord', thema: 'Insecten', niveau: 'N3' },

    // ==========================================
    // THEMA: NATUUR
    // ==========================================
    { kana: 'うみ', romaji: 'umi', betekenis: 'Zee', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'やま', romaji: 'yama', betekenis: 'Berg', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'ゆき', romaji: 'yuki', betekenis: 'Sneeuw', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'あめ', romaji: 'ame', betekenis: 'Regen', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'はな', romaji: 'hana', betekenis: 'Bloem', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'はる', romaji: 'haru', betekenis: 'Lente', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'なつ', romaji: 'natsu', betekenis: 'Zomer', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'あき', romaji: 'aki', betekenis: 'Herfst', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'ふゆ', romaji: 'fuyu', betekenis: 'Winter', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'かわ', romaji: 'kawa', betekenis: 'Rivier', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'そら', romaji: 'sora', betekenis: 'Lucht / Hemel', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'つき', romaji: 'tsuki', betekenis: 'Maan', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'かぜ', romaji: 'kaze', betekenis: 'Wind', type: 'Woord', thema: 'Natuur', niveau: 'N5' }, 
    { kana: 'ほし', romaji: 'hoshi', betekenis: 'Ster', type: 'Woord', thema: 'Natuur', niveau: 'N4' },
    { kana: 'いし', romaji: 'ishi', betekenis: 'Steen', type: 'Woord', thema: 'Natuur', niveau: 'N4' },

    // ==========================================
    // THEMA: GROENTEN & TUIN (NIEUW)
    // ==========================================
    { kana: 'きゅうり', romaji: 'kyuuri', betekenis: 'Komkommer', type: 'Woord', thema: 'Groenten & Tuin', niveau: 'N3' },
    { kana: 'ブロッコリー', romaji: 'burokkorii', betekenis: 'Broccoli', type: 'Woord', thema: 'Groenten & Tuin', niveau: 'N3' },
    { kana: 'ズッキーニ', romaji: 'zukkiini', betekenis: 'Courgette / Zucchini', type: 'Woord', thema: 'Groenten & Tuin', niveau: 'N3' },
    { kana: 'トマト', romaji: 'tomato', betekenis: 'Tomaat', type: 'Woord', thema: 'Groenten & Tuin', niveau: 'N3' },
    { kana: 'にんじん', romaji: 'ninjin', betekenis: 'Wortel', type: 'Woord', thema: 'Groenten & Tuin', niveau: 'N3' },
    { kana: 'はっぱ', romaji: 'happa', betekenis: 'Blad', type: 'Woord', thema: 'Groenten & Tuin', niveau: 'N3' },
    { kana: 'き', romaji: 'ki', betekenis: 'Boom / Hout', type: 'Woord', thema: 'Groenten & Tuin', niveau: 'N5' },

    // ==========================================
    // THEMA: ETEN & DRINKEN
    // ==========================================
    { kana: 'すし', romaji: 'sushi', betekenis: 'Sushi', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' },
    { kana: 'にく', romaji: 'niku', betekenis: 'Vlees', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' },
    { kana: 'さけ', romaji: 'sake', betekenis: 'Rijstwijn / Zalm', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N4' },
    { kana: 'パン', romaji: 'pan', betekenis: 'Brood', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' }, 
    { kana: 'ツナ', romaji: 'tsuna', betekenis: 'Tonijn', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'みず', romaji: 'mizu', betekenis: 'Water', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' }, 
    { kana: 'お茶', romaji: 'ocha', betekenis: 'Groene Thee', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' },
    { kana: 'ピザ', romaji: 'piza', betekenis: 'Pizza', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' }, 
    { kana: 'みかん', romaji: 'mikan', betekenis: 'Mandarijn', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'りんご', romaji: 'ringo', betekenis: 'Appel', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N4' }, 
    { kana: 'ごはん', romaji: 'gohan', betekenis: 'Rijst / Maaltijd', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' }, 

    // ==========================================
    // THEMA: KLEUREN (NIEUW)
    // ==========================================
    { kana: 'あか', romaji: 'aka', betekenis: 'Rood', type: 'Woord', thema: 'Kleuren', niveau: 'N5' },
    { kana: 'あお', romaji: 'ao', betekenis: 'Blauw', type: 'Woord', thema: 'Kleuren', niveau: 'N5' },
    { kana: 'みどり', romaji: 'midori', betekenis: 'Groen', type: 'Woord', thema: 'Kleuren', niveau: 'N5' },
    { kana: 'くろ', romaji: 'kuro', betekenis: 'Zwart', type: 'Woord', thema: 'Kleuren', niveau: 'N5' },
    { kana: 'しろ', romaji: 'shiro', betekenis: 'Wit', type: 'Woord', thema: 'Kleuren', niveau: 'N5' },
    { kana: 'きいろ', romaji: 'kiiro', betekenis: 'Geel', type: 'Woord', thema: 'Kleuren', niveau: 'N5' },

    // ==========================================
    // THEMA: BOUW & CONSTRUCTIE (NIEUW)
    // ==========================================
    { kana: 'たてもの', romaji: 'tatemono', betekenis: 'Gebouw', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N5' },
    { kana: 'いえ', romaji: 'ie', betekenis: 'Huis', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N5' },
    { kana: 'はし', romaji: 'hashi', betekenis: 'Brug', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N5' },
    { kana: 'てつ', romaji: 'tetsu', betekenis: 'IJzer / Staal', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N3' },
    { kana: 'かべ', romaji: 'kabe', betekenis: 'Muur', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N4' },
    { kana: 'やね', romaji: 'yane', betekenis: 'Dak', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N3' },

    // ==========================================
    // THEMA: OBJECTEN & DIVERSEN
    // ==========================================
    { kana: 'ほん', romaji: 'hon', betekenis: 'Boek', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'バス', romaji: 'basu', betekenis: 'Bus', type: 'Woord', thema: 'Objecten', niveau: 'N5' }, 
    { kana: 'ドア', romaji: 'doa', betekenis: 'Deur', type: 'Woord', thema: 'Objecten', niveau: 'N5' }, 
    { kana: 'ペン', romaji: 'pen', betekenis: 'Pen', type: 'Woord', thema: 'Objecten', niveau: 'N5' }, 
    { kana: 'メモ', romaji: 'memo', betekenis: 'Notitie', type: 'Woord', thema: 'Objecten', niveau: 'N4' },
    { kana: 'かさ', romaji: 'kasa', betekenis: 'Paraplu', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'くつ', romaji: 'kutsu', betekenis: 'Schoenen', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'かぎ', romaji: 'kagi', betekenis: 'Sleutel', type: 'Woord', thema: 'Objecten', niveau: 'N5' }, 
    { kana: 'まど', romaji: 'mado', betekenis: 'Raam', type: 'Woord', thema: 'Objecten', niveau: 'N5' }, 
    { kana: 'かばん', romaji: 'kaban', betekenis: 'Tas', type: 'Woord', thema: 'Objecten', niveau: 'N5' }, 
    { kana: 'つくえ', romaji: 'tsukue', betekenis: 'Bureau', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'いす', romaji: 'isu', betekenis: 'Stoel', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'てがみ', romaji: 'tegami', betekenis: 'Brief', type: 'Woord', thema: 'Objecten', niveau: 'N5' }, 

    // ==========================================
    // THEMA: LICHAAMSDELEN
    // ==========================================
    { kana: 'かお', romaji: 'kao', betekenis: 'Gezicht', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'あたま', romaji: 'atama', betekenis: 'Hoofd', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'みみ', romaji: 'mimi', betekenis: 'Oor', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'め', romaji: 'me', betekenis: 'Oog', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'はな', romaji: 'hana', betekenis: 'Neus', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'くち', romaji: 'kuchi', betekenis: 'Mond', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'て', romaji: 'te', betekenis: 'Hand', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'あし', romaji: 'ashi', betekenis: 'Voet / Been', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'ゆび', romaji: 'yubi', betekenis: 'Vinger', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N4' }, 
    { kana: 'うで', romaji: 'ude', betekenis: 'Arm', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N4' }, 
    { kana: 'ひざ', romaji: 'hiza', betekenis: 'Knie', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N3' },

    // ==========================================
    // UITBREIDING: BESTAANDE THEMA'S AANGEVULD
    // ==========================================

    // --- Kleuren (uitgebreid) ---
    { kana: 'ちゃいろ', romaji: 'chairo', betekenis: 'Bruin', type: 'Woord', thema: 'Kleuren', niveau: 'N5' },
    { kana: 'オレンジ', romaji: 'orenji', betekenis: 'Oranje', type: 'Woord', thema: 'Kleuren', niveau: 'N4' },
    { kana: 'ピンク', romaji: 'pinku', betekenis: 'Roze', type: 'Woord', thema: 'Kleuren', niveau: 'N4' },
    { kana: 'むらさき', romaji: 'murasaki', betekenis: 'Paars', type: 'Woord', thema: 'Kleuren', niveau: 'N3' },
    { kana: 'はいいろ', romaji: 'haiiro', betekenis: 'Grijs', type: 'Woord', thema: 'Kleuren', niveau: 'N3' },
    { kana: 'きんいろ', romaji: 'kiniro', betekenis: 'Goud', type: 'Woord', thema: 'Kleuren', niveau: 'N3' },
    { kana: 'ぎんいろ', romaji: 'giniro', betekenis: 'Zilver', type: 'Woord', thema: 'Kleuren', niveau: 'N3' },
    { kana: 'みずいろ', romaji: 'mizuiro', betekenis: 'Lichtblauw', type: 'Woord', thema: 'Kleuren', niveau: 'N3' },

    // --- Dieren (uitgebreid) ---
    { kana: 'かえる', romaji: 'kaeru', betekenis: 'Kikker', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'さかな', romaji: 'sakana', betekenis: 'Vis', type: 'Woord', thema: 'Dieren', niveau: 'N5' },
    { kana: 'たこ', romaji: 'tako', betekenis: 'Octopus', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'くじら', romaji: 'kujira', betekenis: 'Walvis', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'いか', romaji: 'ika', betekenis: 'Inktvis', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'たぬき', romaji: 'tanuki', betekenis: 'Wasbeer / Tanuki', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'うさぎ', romaji: 'usagi', betekenis: 'Konijn', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'ねずみ', romaji: 'nezumi', betekenis: 'Muis / Rat', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'きりん', romaji: 'kirin', betekenis: 'Giraf', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'ライオン', romaji: 'raion', betekenis: 'Leeuw', type: 'Woord', thema: 'Dieren', niveau: 'N3' },
    { kana: 'サメ', romaji: 'same', betekenis: 'Haai', type: 'Woord', thema: 'Dieren', niveau: 'N3' },

    // --- Eten & Drinken (uitgebreid) ---
    { kana: 'ラーメン', romaji: 'raamen', betekenis: 'Ramen', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'てんぷら', romaji: 'tenpura', betekenis: 'Tempura', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'おにぎり', romaji: 'onigiri', betekenis: 'Rijstbal', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'たまご', romaji: 'tamago', betekenis: 'Ei', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' },
    { kana: 'とうふ', romaji: 'toufu', betekenis: 'Tofu', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'バナナ', romaji: 'banana', betekenis: 'Banaan', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N4' },
    { kana: 'いちご', romaji: 'ichigo', betekenis: 'Aardbei', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'ぶどう', romaji: 'budou', betekenis: 'Druif', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'コーヒー', romaji: 'koohii', betekenis: 'Koffie', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' },
    { kana: 'ビール', romaji: 'biiru', betekenis: 'Bier', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N4' },
    { kana: 'みそ', romaji: 'miso', betekenis: 'Miso', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'しお', romaji: 'shio', betekenis: 'Zout', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N4' },
    { kana: 'さとう', romaji: 'satou', betekenis: 'Suiker', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N5' },
    { kana: 'やきとり', romaji: 'yakitori', betekenis: 'Yakitori', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'うどん', romaji: 'udon', betekenis: 'Udon', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },
    { kana: 'そば', romaji: 'soba', betekenis: 'Soba', type: 'Woord', thema: 'Eten & Drinken', niveau: 'N3' },

    // --- Natuur (uitgebreid) ---
    { kana: 'くも', romaji: 'kumo', betekenis: 'Wolk', type: 'Woord', thema: 'Natuur', niveau: 'N4' },
    { kana: 'かみなり', romaji: 'kaminari', betekenis: 'Donder / Bliksem', type: 'Woord', thema: 'Natuur', niveau: 'N3' },
    { kana: 'にじ', romaji: 'niji', betekenis: 'Regenboog', type: 'Woord', thema: 'Natuur', niveau: 'N3' },
    { kana: 'しぜん', romaji: 'shizen', betekenis: 'Natuur', type: 'Woord', thema: 'Natuur', niveau: 'N3' },
    { kana: 'もり', romaji: 'mori', betekenis: 'Bos', type: 'Woord', thema: 'Natuur', niveau: 'N4' },
    { kana: 'いけ', romaji: 'ike', betekenis: 'Vijver', type: 'Woord', thema: 'Natuur', niveau: 'N5' },
    { kana: 'たいよう', romaji: 'taiyou', betekenis: 'Zon', type: 'Woord', thema: 'Natuur', niveau: 'N3' },
    { kana: 'しま', romaji: 'shima', betekenis: 'Eiland', type: 'Woord', thema: 'Natuur', niveau: 'N4' },

    // --- Objecten (uitgebreid) ---
    { kana: 'でんわ', romaji: 'denwa', betekenis: 'Telefoon', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'テレビ', romaji: 'terebi', betekenis: 'Televisie', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'カメラ', romaji: 'kamera', betekenis: 'Camera', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'じてんしゃ', romaji: 'jitensha', betekenis: 'Fiets', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'くるま', romaji: 'kuruma', betekenis: 'Auto', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'でんしゃ', romaji: 'densha', betekenis: 'Trein', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'とけい', romaji: 'tokei', betekenis: 'Klok', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'めがね', romaji: 'megane', betekenis: 'Bril', type: 'Woord', thema: 'Objecten', niveau: 'N5' },
    { kana: 'ふとん', romaji: 'futon', betekenis: 'Futon / Slaapmat', type: 'Woord', thema: 'Objecten', niveau: 'N4' },
    { kana: 'はさみ', romaji: 'hasami', betekenis: 'Schaar', type: 'Woord', thema: 'Objecten', niveau: 'N3' },
    { kana: 'ごみ', romaji: 'gomi', betekenis: 'Afval', type: 'Woord', thema: 'Objecten', niveau: 'N4' },

    // --- Lichaamsdelen (uitgebreid) ---
    { kana: 'せなか', romaji: 'senaka', betekenis: 'Rug', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N4' },
    { kana: 'おなか', romaji: 'onaka', betekenis: 'Buik', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },
    { kana: 'くび', romaji: 'kubi', betekenis: 'Nek', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N4' },
    { kana: 'かた', romaji: 'kata', betekenis: 'Schouder', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N3' },
    { kana: 'むね', romaji: 'mune', betekenis: 'Borst', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N4' },
    { kana: 'まゆ', romaji: 'mayu', betekenis: 'Wenkbrauw', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N3' },
    { kana: 'くちびる', romaji: 'kuchibiru', betekenis: 'Lip', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N3' },
    { kana: 'は', romaji: 'ha', betekenis: 'Tand', type: 'Woord', thema: 'Lichaamsdelen', niveau: 'N5' },

    // --- Bouw & Constructie (uitgebreid) ---
    { kana: 'ゆか', romaji: 'yuka', betekenis: 'Vloer', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N3' },
    { kana: 'かいだん', romaji: 'kaidan', betekenis: 'Trap', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N5' },
    { kana: 'へや', romaji: 'heya', betekenis: 'Kamer', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N5' },
    { kana: 'にわ', romaji: 'niwa', betekenis: 'Tuin', type: 'Woord', thema: 'Bouw & Constructie', niveau: 'N5' },

    // ==========================================
    // NIEUWE THEMA'S
    // ==========================================

    // --- Getallen & Tijd ---
    { kana: 'いち', romaji: 'ichi', betekenis: 'Één', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'に', romaji: 'ni', betekenis: 'Twee', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'さん', romaji: 'san', betekenis: 'Drie', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'よん', romaji: 'yon', betekenis: 'Vier', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'ご', romaji: 'go', betekenis: 'Vijf', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'ろく', romaji: 'roku', betekenis: 'Zes', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'なな', romaji: 'nana', betekenis: 'Zeven', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'はち', romaji: 'hachi', betekenis: 'Acht', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'きゅう', romaji: 'kyuu', betekenis: 'Negen', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'じゅう', romaji: 'juu', betekenis: 'Tien', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'ひゃく', romaji: 'hyaku', betekenis: 'Honderd', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'せん', romaji: 'sen', betekenis: 'Duizend', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'いま', romaji: 'ima', betekenis: 'Nu', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'きょう', romaji: 'kyou', betekenis: 'Vandaag', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'あした', romaji: 'ashita', betekenis: 'Morgen', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'きのう', romaji: 'kinou', betekenis: 'Gisteren', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'あさ', romaji: 'asa', betekenis: 'Ochtend', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'ひる', romaji: 'hiru', betekenis: 'Middag', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'よる', romaji: 'yoru', betekenis: 'Avond / Nacht', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'まいにち', romaji: 'mainichi', betekenis: 'Elke dag', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'らいしゅう', romaji: 'raishuu', betekenis: 'Volgende week', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },
    { kana: 'せんしゅう', romaji: 'senshuu', betekenis: 'Vorige week', type: 'Woord', thema: 'Getallen & Tijd', niveau: 'N5' },

    // --- Familie & Mensen ---
    { kana: 'おとうさん', romaji: 'otousan', betekenis: 'Vader', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おかあさん', romaji: 'okaasan', betekenis: 'Moeder', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おにいさん', romaji: 'oniisan', betekenis: 'Oudere broer', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おねえさん', romaji: 'oneesan', betekenis: 'Oudere zus', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おとうと', romaji: 'otouto', betekenis: 'Jongere broer', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'いもうと', romaji: 'imouto', betekenis: 'Jongere zus', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おじいさん', romaji: 'ojiisan', betekenis: 'Grootvader', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おばあさん', romaji: 'obaasan', betekenis: 'Grootmoeder', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'ともだち', romaji: 'tomodachi', betekenis: 'Vriend', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'せんせい', romaji: 'sensei', betekenis: 'Leraar', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'がくせい', romaji: 'gakusei', betekenis: 'Student', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'こども', romaji: 'kodomo', betekenis: 'Kind', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おとこ', romaji: 'otoko', betekenis: 'Man', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'おんな', romaji: 'onna', betekenis: 'Vrouw', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },
    { kana: 'ひと', romaji: 'hito', betekenis: 'Persoon', type: 'Woord', thema: 'Familie & Mensen', niveau: 'N5' },

    // --- Werkwoorden (basis) ---
    { kana: 'たべる', romaji: 'taberu', betekenis: 'Eten', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'のむ', romaji: 'nomu', betekenis: 'Drinken', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'みる', romaji: 'miru', betekenis: 'Kijken / Zien', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'きく', romaji: 'kiku', betekenis: 'Luisteren / Horen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'はなす', romaji: 'hanasu', betekenis: 'Spreken', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'かく', romaji: 'kaku', betekenis: 'Schrijven', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'よむ', romaji: 'yomu', betekenis: 'Lezen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'いく', romaji: 'iku', betekenis: 'Gaan', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'くる', romaji: 'kuru', betekenis: 'Komen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'ねる', romaji: 'neru', betekenis: 'Slapen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'おきる', romaji: 'okiru', betekenis: 'Opstaan', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'かう', romaji: 'kau', betekenis: 'Kopen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'あそぶ', romaji: 'asobu', betekenis: 'Spelen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'はたらく', romaji: 'hataraku', betekenis: 'Werken', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'まつ', romaji: 'matsu', betekenis: 'Wachten', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'わかる', romaji: 'wakaru', betekenis: 'Begrijpen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'しる', romaji: 'shiru', betekenis: 'Weten', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'おもう', romaji: 'omou', betekenis: 'Denken / Vinden', type: 'Woord', thema: 'Werkwoorden', niveau: 'N4' },
    { kana: 'つかう', romaji: 'tsukau', betekenis: 'Gebruiken', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'かえる', romaji: 'kaeru', betekenis: 'Teruggaan', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'あう', romaji: 'au', betekenis: 'Ontmoeten', type: 'Woord', thema: 'Werkwoorden', niveau: 'N5' },
    { kana: 'うる', romaji: 'uru', betekenis: 'Verkopen', type: 'Woord', thema: 'Werkwoorden', niveau: 'N4' },

    // --- Bijvoeglijke naamwoorden ---
    { kana: 'おおきい', romaji: 'ookii', betekenis: 'Groot', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'ちいさい', romaji: 'chiisai', betekenis: 'Klein', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'たかい', romaji: 'takai', betekenis: 'Hoog / Duur', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'やすい', romaji: 'yasui', betekenis: 'Goedkoop', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'あたらしい', romaji: 'atarashii', betekenis: 'Nieuw', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'ふるい', romaji: 'furui', betekenis: 'Oud', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'はやい', romaji: 'hayai', betekenis: 'Snel / Vroeg', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'おそい', romaji: 'osoi', betekenis: 'Langzaam / Laat', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'あつい', romaji: 'atsui', betekenis: 'Heet / Warm', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'さむい', romaji: 'samui', betekenis: 'Koud', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'つめたい', romaji: 'tsumetai', betekenis: 'Koel (aanraking)', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'おいしい', romaji: 'oishii', betekenis: 'Lekker', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'まずい', romaji: 'mazui', betekenis: 'Niet lekker', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'かわいい', romaji: 'kawaii', betekenis: 'Schattig', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'かっこいい', romaji: 'kakkoii', betekenis: 'Cool / Stoer', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N3' },
    { kana: 'むずかしい', romaji: 'muzukashii', betekenis: 'Moeilijk', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'やさしい', romaji: 'yasashii', betekenis: 'Makkelijk / Vriendelijk', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'たのしい', romaji: 'tanoshii', betekenis: 'Leuk / Plezierig', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N5' },
    { kana: 'かなしい', romaji: 'kanashii', betekenis: 'Verdrietig', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N4' },
    { kana: 'こわい', romaji: 'kowai', betekenis: 'Eng / Beangstigend', type: 'Woord', thema: 'Bijvoeglijke naamwoorden', niveau: 'N4' },

    // --- Plaatsen ---
    { kana: 'えき', romaji: 'eki', betekenis: 'Station', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'びょういん', romaji: 'byouin', betekenis: 'Ziekenhuis', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'がっこう', romaji: 'gakkou', betekenis: 'School', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'としょかん', romaji: 'toshokan', betekenis: 'Bibliotheek', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'スーパー', romaji: 'suupaa', betekenis: 'Supermarkt', type: 'Woord', thema: 'Plaatsen', niveau: 'N4' },
    { kana: 'レストラン', romaji: 'resutoran', betekenis: 'Restaurant', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'ホテル', romaji: 'hoteru', betekenis: 'Hotel', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'くうこう', romaji: 'kuukou', betekenis: 'Luchthaven', type: 'Woord', thema: 'Plaatsen', niveau: 'N4' },
    { kana: 'こうえん', romaji: 'kouen', betekenis: 'Park', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'ゆうびんきょく', romaji: 'yuubinkyoku', betekenis: 'Postkantoor', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'ぎんこう', romaji: 'ginkou', betekenis: 'Bank', type: 'Woord', thema: 'Plaatsen', niveau: 'N5' },
    { kana: 'おてら', romaji: 'otera', betekenis: 'Tempel', type: 'Woord', thema: 'Plaatsen', niveau: 'N4' },
    { kana: 'じんじゃ', romaji: 'jinja', betekenis: 'Schrijn', type: 'Woord', thema: 'Plaatsen', niveau: 'N4' },
    { kana: 'うみべ', romaji: 'umibe', betekenis: 'Strand', type: 'Woord', thema: 'Plaatsen', niveau: 'N3' },

    // --- Kleding ---
    { kana: 'シャツ', romaji: 'shatsu', betekenis: 'Shirt', type: 'Woord', thema: 'Kleding', niveau: 'N5' },
    { kana: 'ズボン', romaji: 'zubon', betekenis: 'Broek', type: 'Woord', thema: 'Kleding', niveau: 'N5' },
    { kana: 'スカート', romaji: 'sukaato', betekenis: 'Rok', type: 'Woord', thema: 'Kleding', niveau: 'N5' },
    { kana: 'コート', romaji: 'kooto', betekenis: 'Jas', type: 'Woord', thema: 'Kleding', niveau: 'N5' },
    { kana: 'ぼうし', romaji: 'boushi', betekenis: 'Hoed / Pet', type: 'Woord', thema: 'Kleding', niveau: 'N5' },
    { kana: 'マフラー', romaji: 'mafuraa', betekenis: 'Sjaal', type: 'Woord', thema: 'Kleding', niveau: 'N3' },
    { kana: 'てぶくろ', romaji: 'tebukuro', betekenis: 'Handschoenen', type: 'Woord', thema: 'Kleding', niveau: 'N4' },
    { kana: 'くつした', romaji: 'kutsushita', betekenis: 'Sokken', type: 'Woord', thema: 'Kleding', niveau: 'N5' },
    { kana: 'ふく', romaji: 'fuku', betekenis: 'Kleding', type: 'Woord', thema: 'Kleding', niveau: 'N5' },
    { kana: 'きもの', romaji: 'kimono', betekenis: 'Kimono', type: 'Woord', thema: 'Kleding', niveau: 'N5' },

    // --- Weer ---
    { kana: 'はれ', romaji: 'hare', betekenis: 'Zonnig', type: 'Woord', thema: 'Weer', niveau: 'N5' },
    { kana: 'くもり', romaji: 'kumori', betekenis: 'Bewolkt', type: 'Woord', thema: 'Weer', niveau: 'N5' },
    { kana: 'たいふう', romaji: 'taifuu', betekenis: 'Tyfoon', type: 'Woord', thema: 'Weer', niveau: 'N4' },
    { kana: 'きり', romaji: 'kiri', betekenis: 'Mist', type: 'Woord', thema: 'Weer', niveau: 'N3' },
    { kana: 'あつさ', romaji: 'atsusa', betekenis: 'Hitte', type: 'Woord', thema: 'Weer', niveau: 'N4' },
    { kana: 'さむさ', romaji: 'samusa', betekenis: 'Kou', type: 'Woord', thema: 'Weer', niveau: 'N4' },
    { kana: 'てんき', romaji: 'tenki', betekenis: 'Weer', type: 'Woord', thema: 'Weer', niveau: 'N5' },

    // --- Richting & Positie ---
    { kana: 'うえ', romaji: 'ue', betekenis: 'Boven', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'した', romaji: 'shita', betekenis: 'Onder', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'みぎ', romaji: 'migi', betekenis: 'Rechts', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'ひだり', romaji: 'hidari', betekenis: 'Links', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'まえ', romaji: 'mae', betekenis: 'Voor', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'うしろ', romaji: 'ushiro', betekenis: 'Achter', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'なか', romaji: 'naka', betekenis: 'Binnen / Midden', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'そと', romaji: 'soto', betekenis: 'Buiten', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'となり', romaji: 'tonari', betekenis: 'Naast', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'ちかく', romaji: 'chikaku', betekenis: 'Dichtbij', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'とおく', romaji: 'tooku', betekenis: 'Ver weg', type: 'Woord', thema: 'Richting', niveau: 'N5' },
    { kana: 'まっすぐ', romaji: 'massugu', betekenis: 'Rechtdoor', type: 'Woord', thema: 'Richting', niveau: 'N4' },

    // --- School ---
    { kana: 'えんぴつ', romaji: 'enpitsu', betekenis: 'Potlood', type: 'Woord', thema: 'School', niveau: 'N5' },
    { kana: 'けしごむ', romaji: 'keshigomu', betekenis: 'Gum', type: 'Woord', thema: 'School', niveau: 'N4' },
    { kana: 'ノート', romaji: 'nooto', betekenis: 'Schrift', type: 'Woord', thema: 'School', niveau: 'N5' },
    { kana: 'きょうかしょ', romaji: 'kyoukasho', betekenis: 'Leerboek', type: 'Woord', thema: 'School', niveau: 'N4' },
    { kana: 'じしょ', romaji: 'jisho', betekenis: 'Woordenboek', type: 'Woord', thema: 'School', niveau: 'N5' },
    { kana: 'しゅくだい', romaji: 'shukudai', betekenis: 'Huiswerk', type: 'Woord', thema: 'School', niveau: 'N5' },
    { kana: 'テスト', romaji: 'tesuto', betekenis: 'Toets / Test', type: 'Woord', thema: 'School', niveau: 'N5' },
    { kana: 'べんきょう', romaji: 'benkyou', betekenis: 'Studeren', type: 'Woord', thema: 'School', niveau: 'N5' },
    { kana: 'にほんご', romaji: 'nihongo', betekenis: 'Japans (taal)', type: 'Woord', thema: 'School', niveau: 'N5' },
    { kana: 'クラス', romaji: 'kurasu', betekenis: 'Klas', type: 'Woord', thema: 'School', niveau: 'N5' },

];

const zinnenData = [
    // Gedag zeggen
    { kana: "おはようございます", romaji: "ohayou gozaimasu", betekenis: "Goedemorgen", thema: "Gedag zeggen", niveau: 'N5' },
    { kana: "こんにちは", romaji: "konnichiwa", betekenis: "Hallo / Goedemiddag", thema: "Gedag zeggen", niveau: 'N5' },
    { kana: "こんばんは", romaji: "konbanwa", betekenis: "Goedenavond", thema: "Gedag zeggen", niveau: 'N5' },
    { kana: "ありがとうございます", romaji: "arigatou gozaimasu", betekenis: "Dank u wel", thema: "Gedag zeggen", niveau: 'N5' },
    { kana: "さようなら", romaji: "sayounara", betekenis: "Tot ziens", thema: "Gedag zeggen", niveau: 'N5' },

    // Eten bestellen
    { kana: "メニューをお願いします", romaji: "menyuu o onegaishimasu", betekenis: "Mag ik het menu, alstublieft?", thema: "Eten bestellen", niveau: 'N5' },
    { kana: "これをお願いします", romaji: "kore o onegaishimasu", betekenis: "Ik wil graag dit bestellen", thema: "Eten bestellen", niveau: 'N5' },
    { kana: "おいしいです", romaji: "oishii desu", betekenis: "Het is erg lekker!", thema: "Eten bestellen", niveau: 'N5' },
    { kana: "お会計をお願いします", romaji: "okaikei o onegaishimasu", betekenis: "Mag ik de rekening, alstublieft?", thema: "Eten bestellen", niveau: 'N4' },
    { kana: "水をお願いします", romaji: "mizu o onegaishimasu", betekenis: "Mag ik wat water, alstublieft?", thema: "Eten bestellen", niveau: 'N5' },

    // De weg vragen
    { kana: "すみません、駅はどこですか", romaji: "sumimasen, eki wa doko desu ka", betekenis: "Pardon, waar is het station?", thema: "De weg vragen", niveau: 'N5' },
    { kana: "トイレはどこですか", romaji: "toire wa doko desu ka", betekenis: "Waar is het toilet?", thema: "De weg vragen", niveau: 'N5' },
    { kana: "まっすぐ行ってください", romaji: "massugu itte kudasai", betekenis: "Ga rechtdoor", thema: "De weg vragen", niveau: 'N5' },
    { kana: "右に曲がってください", romaji: "migi ni magatte kudasai", betekenis: "Sla rechtsaf", thema: "De weg vragen", niveau: 'N4' },
    { kana: "左に曲がってください", romaji: "hidari ni magatte kudasai", betekenis: "Sla linksaf", thema: "De weg vragen", niveau: 'N4' },

    // Noodgevallen / Handig
    { kana: "英語を話せますか", romaji: "eigo o hanasemasu ka", betekenis: "Spreekt u Engels?", thema: "Handig op reis", niveau: 'N4' },
    { kana: "わかりません", romaji: "wakarimasen", betekenis: "Ik begrijp het niet", thema: "Handig op reis", niveau: 'N5' },
    { kana: "助けてください", romaji: "tasukete kudasai", betekenis: "Help mij alstublieft", thema: "Handig op reis", niveau: 'N4' },
    { kana: "クレジットカードは使えますか", romaji: "kurejitto kaado wa tsukaemasu ka", betekenis: "Kan ik met creditcard betalen?", thema: "Handig op reis", niveau: 'N4' },
    // Jezelf voorstellen
    { kana: "はじめまして", romaji: "hajimemashite", betekenis: "Aangenaam (bij de eerste kennismaking)", thema: "Jezelf voorstellen", niveau: "N5" },
    { kana: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", betekenis: "Prettig kennis te maken", thema: "Jezelf voorstellen", niveau: "N5" },
    { kana: "わたしはオランダ人です", romaji: "watashi wa orandajin desu", betekenis: "Ik ben Nederlander", thema: "Jezelf voorstellen", niveau: "N5" },
    { kana: "オランダから来ました", romaji: "oranda kara kimashita", betekenis: "Ik kom uit Nederland", thema: "Jezelf voorstellen", niveau: "N5" },
    { kana: "お名前は何ですか", romaji: "onamae wa nan desu ka", betekenis: "Hoe heet u?", thema: "Jezelf voorstellen", niveau: "N5" },
    { kana: "しごとはエンジニアです", romaji: "shigoto wa enjinia desu", betekenis: "Ik ben ingenieur van beroep", thema: "Jezelf voorstellen", niveau: "N5" },
    { kana: "日本語をべんきょうしています", romaji: "nihongo o benkyou shite imasu", betekenis: "Ik ben Japans aan het leren", thema: "Jezelf voorstellen", niveau: "N5" },
    { kana: "日本語がすこし話せます", romaji: "nihongo ga sukoshi hanasemasu", betekenis: "Ik spreek een beetje Japans", thema: "Jezelf voorstellen", niveau: "N4" },

    // Beleefdheid
    { kana: "すみません", romaji: "sumimasen", betekenis: "Pardon / Excuseer", thema: "Beleefdheid", niveau: "N5" },
    { kana: "ごめんなさい", romaji: "gomennasai", betekenis: "Het spijt me", thema: "Beleefdheid", niveau: "N5" },
    { kana: "どういたしまして", romaji: "dou itashimashite", betekenis: "Graag gedaan", thema: "Beleefdheid", niveau: "N5" },
    { kana: "いただきます", romaji: "itadakimasu", betekenis: "Eet smakelijk (vóór het eten)", thema: "Beleefdheid", niveau: "N5" },
    { kana: "ごちそうさまでした", romaji: "gochisousama deshita", betekenis: "Bedankt voor het eten (na het eten)", thema: "Beleefdheid", niveau: "N5" },
    { kana: "だいじょうぶです", romaji: "daijoubu desu", betekenis: "Het is goed / Geen probleem", thema: "Beleefdheid", niveau: "N5" },
    { kana: "おやすみなさい", romaji: "oyasuminasai", betekenis: "Welterusten", thema: "Beleefdheid", niveau: "N5" },
    { kana: "もう一度おねがいします", romaji: "mou ichido onegaishimasu", betekenis: "Nog een keer, alstublieft", thema: "Beleefdheid", niveau: "N5" },
    { kana: "ゆっくり話してください", romaji: "yukkuri hanashite kudasai", betekenis: "Wilt u langzaam praten?", thema: "Beleefdheid", niveau: "N5" },

    // Winkelen
    { kana: "これはいくらですか", romaji: "kore wa ikura desu ka", betekenis: "Hoeveel kost dit?", thema: "Winkelen", niveau: "N5" },
    { kana: "これをください", romaji: "kore o kudasai", betekenis: "Ik neem deze, alstublieft", thema: "Winkelen", niveau: "N5" },
    { kana: "見ているだけです", romaji: "mite iru dake desu", betekenis: "Ik kijk alleen even rond", thema: "Winkelen", niveau: "N4" },
    { kana: "ほかの色はありますか", romaji: "hoka no iro wa arimasu ka", betekenis: "Heeft u een andere kleur?", thema: "Winkelen", niveau: "N4" },
    { kana: "もっと安いのはありますか", romaji: "motto yasui no wa arimasu ka", betekenis: "Heeft u iets goedkopers?", thema: "Winkelen", niveau: "N4" },
    { kana: "ふくろはいりません", romaji: "fukuro wa irimasen", betekenis: "Ik hoef geen tasje", thema: "Winkelen", niveau: "N4" },
    { kana: "しちゃくしてもいいですか", romaji: "shichaku shite mo ii desu ka", betekenis: "Mag ik dit passen?", thema: "Winkelen", niveau: "N4" },
    { kana: "カードでおねがいします", romaji: "kaado de onegaishimasu", betekenis: "Met de pinpas/kaart, alstublieft", thema: "Winkelen", niveau: "N5" },

    // Getallen & prijzen
    { kana: "ひとつください", romaji: "hitotsu kudasai", betekenis: "Eén stuk, alstublieft", thema: "Getallen & prijzen", niveau: "N5" },
    { kana: "ふたつください", romaji: "futatsu kudasai", betekenis: "Twee stuks, alstublieft", thema: "Getallen & prijzen", niveau: "N5" },
    { kana: "ぜんぶでいくらですか", romaji: "zenbu de ikura desu ka", betekenis: "Hoeveel is het bij elkaar?", thema: "Getallen & prijzen", niveau: "N5" },
    { kana: "千円です", romaji: "sen en desu", betekenis: "Dat is 1000 yen", thema: "Getallen & prijzen", niveau: "N5" },
    { kana: "三百五十円です", romaji: "sanbyaku gojuu en desu", betekenis: "Dat is 350 yen", thema: "Getallen & prijzen", niveau: "N5" },
    { kana: "いま何時ですか", romaji: "ima nanji desu ka", betekenis: "Hoe laat is het nu?", thema: "Getallen & prijzen", niveau: "N5" },
    { kana: "三時半です", romaji: "sanji han desu", betekenis: "Het is half vier", thema: "Getallen & prijzen", niveau: "N5" },
    { kana: "何名さまですか", romaji: "nanmei sama desu ka", betekenis: "Met hoeveel personen bent u? (restaurant)", thema: "Getallen & prijzen", niveau: "N4" },
    { kana: "ふたりです", romaji: "futari desu", betekenis: "Met z'n tweeën", thema: "Getallen & prijzen", niveau: "N5" },

    // Hotel
    { kana: "よやくしています", romaji: "yoyaku shite imasu", betekenis: "Ik heb gereserveerd", thema: "Hotel", niveau: "N4" },
    { kana: "チェックインをおねがいします", romaji: "chekkuin o onegaishimasu", betekenis: "Ik wil graag inchecken", thema: "Hotel", niveau: "N5" },
    { kana: "チェックアウトは何時ですか", romaji: "chekkuauto wa nanji desu ka", betekenis: "Hoe laat moet ik uitchecken?", thema: "Hotel", niveau: "N5" },
    { kana: "朝ごはんはありますか", romaji: "asagohan wa arimasu ka", betekenis: "Is er ontbijt?", thema: "Hotel", niveau: "N5" },
    { kana: "ワイファイのパスワードは何ですか", romaji: "waifai no pasuwaado wa nan desu ka", betekenis: "Wat is het wifi-wachtwoord?", thema: "Hotel", niveau: "N5" },
    { kana: "にもつをあずかってもらえますか", romaji: "nimotsu o azukatte moraemasu ka", betekenis: "Kunt u mijn bagage bewaren?", thema: "Hotel", niveau: "N3" },
    { kana: "へやのかぎをなくしました", romaji: "heya no kagi o nakushimashita", betekenis: "Ik ben de kamersleutel kwijt", thema: "Hotel", niveau: "N4" },

    // Trein & OV
    { kana: "きっぷはどこで買えますか", romaji: "kippu wa doko de kaemasu ka", betekenis: "Waar kan ik een kaartje kopen?", thema: "Trein & OV", niveau: "N4" },
    { kana: "この電車は東京に行きますか", romaji: "kono densha wa toukyou ni ikimasu ka", betekenis: "Gaat deze trein naar Tokio?", thema: "Trein & OV", niveau: "N5" },
    { kana: "つぎの駅は何ですか", romaji: "tsugi no eki wa nan desu ka", betekenis: "Wat is het volgende station?", thema: "Trein & OV", niveau: "N5" },
    { kana: "何番線ですか", romaji: "nanbansen desu ka", betekenis: "Van welk spoor vertrekt hij?", thema: "Trein & OV", niveau: "N4" },
    { kana: "大阪まで一枚ください", romaji: "oosaka made ichimai kudasai", betekenis: "Eén kaartje naar Osaka, alstublieft", thema: "Trein & OV", niveau: "N5" },
    { kana: "のりかえはどこですか", romaji: "norikae wa doko desu ka", betekenis: "Waar moet ik overstappen?", thema: "Trein & OV", niveau: "N4" },
    { kana: "バスていはどこですか", romaji: "basutei wa doko desu ka", betekenis: "Waar is de bushalte?", thema: "Trein & OV", niveau: "N5" },
    { kana: "タクシーをよんでください", romaji: "takushii o yonde kudasai", betekenis: "Wilt u een taxi voor me bellen?", thema: "Trein & OV", niveau: "N4" },
    { kana: "ここでおります", romaji: "koko de orimasu", betekenis: "Ik stap hier uit", thema: "Trein & OV", niveau: "N4" }
];

// ==========================================
// EZELSBRUGGETJES (mnemonics) voor tekens die vaak
// met elkaar verward worden. Sleutel = het kana-teken.
// Wordt opgezocht via de hint-knop in de quiz.
// ==========================================
const kanaMnemonics = {
    // --- Hiragana: klassieke verwarrende paren ---
    'あ': 'Lijkt op お, maar あ heeft een lus rechtsonder als een "a"-aap die aan een tak slingert.',
    'お': 'Lijkt op あ, maar お heeft een los streepje rechtsboven, als een vlaggetje op een "o"-orgel.',
    'さ': 'Lijkt op き, maar さ heeft maar twee kruisende lijnen — "sa" is simpeler, minder strepen dan き.',
    'き': 'Lijkt op さ, maar き heeft een extra lusje onderaan, als een sleuteltje ("ki" = key in het Engels).',
    'ぬ': 'Lijkt sterk op め, maar ぬ heeft een extra lusje rechtsonder — een "noedel" (nu) die om zichzelf kringelt.',
    'め': 'Lijkt sterk op ぬ, maar め is rustiger: één vloeiende lijn, net als een half geloken "me" = oog.',
    'る': 'Lijkt op ろ, maar る heeft een duidelijke lus onderaan, als een rollende "ru"-bal.',
    'ろ': 'Lijkt op る, maar ろ sluit niet af in een lus — het blijft open, als een "ro"-weg die doorloopt.',
    'わ': 'Lijkt op れ, maar わ heeft een lus rechtsonder, als een ring ("wa" = ring/cirkel-klank).',
    'れ': 'Lijkt op わ, maar れ heeft geen lus, alleen een sierlijke krul naar boven.',
    'ね': 'Familie van れ/わ/る, maar ね heeft een extra lusje linksonder — een kat ("neko") met een kringelende staart.',
    'は': 'Lijkt op ほ, maar は heeft maar één verticaal streepje rechts — "ha", net een lachende mond met 1 tand.',
    'ほ': 'Lijkt op は, maar ほ heeft twee streepjes rechts — net een ladder, "ho ho ho" met twee stappen.',
    'く': 'Eenvoudige hoek, net een opengeklapte "<"; denk aan ku = hoek van een vouw.',
    'へ': 'Eén vloeiende boog, een dak of berg — "he" als een huisje met puntdak.',

    // --- Hiragana dakuten verwarring ---
    'じ': 'じ = し (shi) met dakuten → wordt "ji". Twee stipjes = stemhebbend, dus van "sh" naar "j".',
    'ぢ': 'ぢ = ち (chi) met dakuten → klinkt ook als "ji", maar wordt alleen in specifieke woorden gebruikt.',
    'づ': 'づ = つ (tsu) met dakuten → klinkt als "zu", net als ず, maar dan vanuit つ.',

    // --- Katakana: klassieke verwarrende paren ---
    'シ': 'Lijkt op ツ, maar シ heeft strepen die meer verticaal/naar binnen buigen, als regendruppels die naar één punt vallen.',
    'ツ': 'Lijkt op シ, maar de strepen van ツ wijzen meer naar boven/buiten, als vlammetjes ("tsu" = punt van een vlam).',
    'ソ': 'Lijkt op ン, maar ソ heeft de streep linksboven beginnend en naar rechtsonder lopend.',
    'ン': 'Lijkt op ソ, maar ン begint rechtsboven en loopt naar linksonder — spiegelbeeld van ソ.',
    'ウ': 'Lijkt op ワ, maar ウ heeft een puntje (dakje) boven de boog, als een vogeltje (u = "uguisu").',
    'ワ': 'Lijkt op ウ, maar ワ mist het puntje boven — net een simpele kom of rondje.',
    'マ': 'Lijkt op ム, maar マ heeft een rechte lijn die niet terugkrult — "ma" als een vlag op een stok.',
    'ム': 'Lijkt op マ, maar ム krult aan het eind terug naar binnen, als een mug ("mu") die wegvliegt.',
    'ニ': 'Twee horizontale streepjes, simpelweg "ni" = twee (2) lijntjes, makkelijk te onthouden via het cijfer.',
    'メ': 'Een kruisje, als ogen dichtknijpen — "me" = oog dat een seconde dichtgaat.',
    'ホ': 'Lijkt op オ/ボ, maar ホ heeft twee losse zijstreepjes — een vuur met vonken (ho als in "hot").',
    'ル': 'Lijkt op ハ, maar ル heeft een duidelijke haak/lus rechtsonder.',
    'ハ': 'Lijkt op ル, maar ハ blijft open zonder afsluitende lus — als twee benen die uit elkaar staan.',
    'チ': 'Lijkt op テ, maar チ heeft een duidelijke knik/lus onderaan de verticale lijn.',
    'テ': 'Lijkt op チ, maar テ blijft strak en recht zonder lus — als een tafel ("te" → table).',
    // --- Hiragana: overige basistekens ---
    'い': 'Twee streepjes naast elkaar, als twee ijsstokjes (i) die rechtop in de grond staan.',
    'う': 'Een streepje met daaronder een boog, als iemand die met open mond "oe!" (u) roept terwijl er iets op zijn hoofd valt.',
    'え': 'Een kuifje bovenop en een lijf dat naar rechts wegloopt, als een eend (e) die met haar kuifje wegwaggelt.',
    'か': 'Een "k"-achtige vorm met een los streepje ernaast: een kat (ka) met een snorhaar.',
    'け': 'Een paal links en rechts een kruisje met lange poot: een keg (ke) tussen twee palen.',
    'こ': 'Twee korte streepjes boven elkaar, als een koekje (ko) dat in twee helften gebroken is.',
    'し': 'Eén lange haak, als een vishaak waar een schaap (shi) aan hangt.',
    'す': 'Een kruisje met een lusje in het midden, als een opgerolde sushi-rol (su) aan een stokje.',
    'せ': 'Lijkt op een stoel van opzij gezien met een hoge rugleuning: een zetel (se).',
    'そ': 'Eén zigzaggende lijn, als een draad die je naait: so(-k) stoppen.',
    'た': 'Bevat bijna letterlijk de letters "t" en "a": een kruisje (t) met rechts twee streepjes.',
    'ち': 'Lijkt op het cijfer 5 met een open buik: een cheerleader (chi) die met één arm zwaait.',
    'つ': 'Eén golvende boog, als een aanrollende tsunami-golf (tsu).',
    'て': 'Een lange streep met een haak omlaag, als een uitgestoken hand (te = hand).',
    'と': 'Een kort schuin streepje dat in een boog prikt: een splinter in je teen (to).',
    'な': 'Een kruisje links en een lusje rechtsonder: een non (na) die knielt bij een kruis.',
    'に': 'Een paal met twee streepjes ernaast — ni betekent "twee" (二), en dat zie je er letterlijk in.',
    'の': 'Eén ronde krul, als het rode rondje op een verbodsbord: "no!".',
    'ひ': 'Eén brede boog als een grijnzende mond: "hi-hi-hi" lachen.',
    'ふ': 'Een bergtop met zwevende stipjes eromheen: de berg Fuji (fu) in de wolken.',
    'ま': 'Een kruis met twee dwarsstrepen en een lus onderaan: een mama (ma) met haar haar in een knot.',
    'み': 'Een lus met een staart en een streepje, als het cijfer 21: "mi" is twintig-een.',
    'む': 'Een lus met rechtsboven een hoorntje: een koe die "moe" (mu) zegt.',
    'も': 'Een vishaak met twee dwarsstrepen: nog meer (mo) vissen aan de haak.',
    'や': 'Een gebogen hoorn met een stokje erdoor: de hoorns van een jak (ya).',
    'ゆ': 'Een U-bocht met een streep erdoor, als een vis met een staart: yu = U.',
    'よ': 'Een verticale lijn met een lus onderaan en een streepje: een jojo (yo) aan een touwtje.',
    'ら': 'Een streepje bovenop een "5"-vorm: een rapper (ra) met een pet scheef op.',
    'り': 'Twee streepjes naast elkaar, het rechter langer: twee rietjes (ri) in een glas.',
    'を': 'Een figuurtje dat zich bukt om iets op te pakken. Alleen gebruikt als partikel en uitgesproken als "o".',
    'ん': 'Lijkt op een kleine schrijfletter "n" met een staartje: n.',

    // --- Katakana: overige basistekens ---
    'ア': 'Lijkt op een bijl (axe) of een vaandel: a.',
    'イ': 'Een persoon die tegen een muur leunt: "ik" (i) leun even.',
    'エ': 'Een I-balk, zoals een stalen profiel in doorsnede: e van element.',
    'オ': 'Een kruis met een schuin wegspringend been: iemand die "oh!" (o) roept en wegspringt.',
    'カ': 'Hetzelfde als hiragana か, alleen zonder het losse streepje: ka.',
    'キ': 'Hetzelfde als hiragana き, maar zonder de lus onderaan: een sleutel (key → ki).',
    'ク': 'Een hoek met een kort kopje, als de hoek van een kubus (ku).',
    'ケ': 'Een schuin streepje met een kruisje en lange poot: een "k" die scheef hangt (ke).',
    'コ': 'Een open rechthoek, als een korf (ko) die je van opzij ziet.',
    'サ': 'Een kruis met een extra paal: twee gekruiste sabels (sa).',
    'ス': 'Een stokfiguur die met één been uitstapt, als een sushikok (su) die zijn mes zwaait.',
    'セ': 'Hoekige versie van hiragana せ: een zetel (se) met hoge rugleuning.',
    'タ': 'Een ク met een extra streepje in het midden: een tas (ta) met een hengsel.',
    'ト': 'Een totempaal (to) met één tak opzij.',
    'ナ': 'Een kruisje waarvan de verticale lijn omlaag buigt: een naald (na) met draad.',
    'ヌ': 'Een ス met een extra streepje: noedels (nu) die met stokjes worden opgepakt.',
    'ネ': 'Een figuurtje met armen en voetjes: een kat (neko → ne) die rechtop staat.',
    'ノ': 'Eén schuine streep, als een streep door iets heen: "no".',
    'ヒ': 'Een lachende mond van opzij gezien, net als hiragana ひ: hi.',
    'フ': 'Een gebogen 7, als een vlaggenstok die buigt in de wind (fuu = waaien).',
    'ヘ': 'Precies hetzelfde dakje als hiragana へ: he.',
    'ミ': 'Drie schuine streepjes: mi, van mittsu (drie).',
    'モ': 'Hiragana も zonder de haak onderaan: mo.',
    'ヤ': 'Lijkt op hiragana や: de hoorn van een jak (ya).',
    'ユ': 'Een U-vormige haak met een voet: yu = U.',
    'ヨ': 'Een gespiegelde E met drie tanden: een vork om jojo-spaghetti (yo) mee te eten.',
    'ラ': 'Een streepje met daaronder een haak: een hark (rake → ra).',
    'リ': 'Twee streepjes, net als hiragana り: twee rietjes (ri).',
    'レ': 'Een "L" met een schuin omhoog lopende poot: re.',
    'ロ': 'Een vierkant, als het hoofd van een robot (ro).',
    'ヲ': 'Een ヨ-achtige vorm met een schuine staart: wo. Wordt bijna nooit gebruikt.',

};


// ==========================================
// GRAMMATICA — partikels en beleefde vormen (N5)
// Per onderwerp: uitleg, voorbeelden en invuloefeningen. In 'zin' staat ＿ op de plek van het antwoord.
// Opties bevatten bewust GEEN tweede antwoord dat ook grammaticaal goed zou zijn.
// ==========================================
const grammaticaData = [
    {
        id: 'wa', titel: 'は — het onderwerp', kort: 'は', niveau: 'N5',
        uitleg: 'は (uitgesproken als "wa") zet het onderwerp neer: waar gaat de zin over? Het staat direct ná dat onderwerp. Vergelijk het met "wat … betreft".',
        voorbeelden: [['わたしはがくせいです。', 'watashi wa gakusei desu.', 'Ik ben student.'], ['これはほんです。', 'kore wa hon desu.', 'Dit is een boek.']],
        oefeningen: [
            { zin: 'わたし＿がくせいです。', romaji: 'watashi __ gakusei desu.', antwoord: 'は', opties: ['は', 'を', 'に', 'で'], vertaling: 'Ik ben student.' },
            { zin: 'これ＿わたしのかさです。', romaji: 'kore __ watashi no kasa desu.', antwoord: 'は', opties: ['は', 'を', 'で', 'へ'], vertaling: 'Dit is mijn paraplu.' },
            { zin: 'きょう＿さむいです。', romaji: 'kyou __ samui desu.', antwoord: 'は', opties: ['は', 'を', 'で', 'と'], vertaling: 'Vandaag is het koud.' },
            { zin: 'たなかさん＿せんせいです。', romaji: 'tanaka-san __ sensei desu.', antwoord: 'は', opties: ['は', 'を', 'に', 'で'], vertaling: 'Meneer Tanaka is leraar.' },
            { zin: 'えき＿あそこです。', romaji: 'eki __ asoko desu.', antwoord: 'は', opties: ['は', 'を', 'で', 'と'], vertaling: 'Het station is daar.' },
            { zin: 'あれ＿なんですか。', romaji: 'are __ nan desu ka.', antwoord: 'は', opties: ['は', 'を', 'に', 'で'], vertaling: 'Wat is dat (daarginds)?' }
        ]
    },
    {
        id: 'o', titel: 'を — het lijdend voorwerp', kort: 'を', niveau: 'N5',
        uitleg: 'を (uitgesproken als "o") staat ná het ding waar iets mee gebeurt: wát eet, drink, lees of koop je? Daarna volgt het werkwoord.',
        voorbeelden: [['パンをたべます。', 'pan o tabemasu.', 'Ik eet brood.'], ['ほんをよみます。', 'hon o yomimasu.', 'Ik lees een boek.']],
        oefeningen: [
            { zin: 'パン＿たべます。', romaji: 'pan __ tabemasu.', antwoord: 'を', opties: ['を', 'へ', 'に', 'の'], vertaling: 'Ik eet brood.' },
            { zin: 'みず＿のみます。', romaji: 'mizu __ nomimasu.', antwoord: 'を', opties: ['を', 'に', 'で', 'の'], vertaling: 'Ik drink water.' },
            { zin: 'テレビ＿みます。', romaji: 'terebi __ mimasu.', antwoord: 'を', opties: ['を', 'に', 'へ', 'と'], vertaling: 'Ik kijk televisie.' },
            { zin: 'てがみ＿かきます。', romaji: 'tegami __ kakimasu.', antwoord: 'を', opties: ['を', 'で', 'の', 'へ'], vertaling: 'Ik schrijf een brief.' },
            { zin: 'にほんご＿べんきょうします。', romaji: 'nihongo __ benkyou shimasu.', antwoord: 'を', opties: ['を', 'に', 'へ', 'の'], vertaling: 'Ik studeer Japans.' },
            { zin: 'おんがく＿ききます。', romaji: 'ongaku __ kikimasu.', antwoord: 'を', opties: ['を', 'に', 'で', 'へ'], vertaling: 'Ik luister naar muziek.' },
            { zin: 'スーパーでりんご＿かいます。', romaji: 'suupaa de ringo __ kaimasu.', antwoord: 'を', opties: ['を', 'に', 'で', 'の'], vertaling: 'Ik koop appels in de supermarkt.' }
        ]
    },
    {
        id: 'ni', titel: 'に — tijdstip, bestemming en plaats', kort: 'に', niveau: 'N5',
        uitleg: 'に wijst een punt aan: een tijdstip (7じに = om 7 uur), een bestemming (がっこうにいきます = naar school gaan), iemand aan wie je iets geeft of schrijft, of de plek waar iets ís (へやにねこがいます).',
        voorbeelden: [['7じにおきます。', 'shichi-ji ni okimasu.', 'Ik sta om 7 uur op.'], ['つくえのうえにほんがあります。', 'tsukue no ue ni hon ga arimasu.', 'Er ligt een boek op het bureau.']],
        oefeningen: [
            { zin: '7じ＿おきます。', romaji: 'shichi-ji __ okimasu.', antwoord: 'に', opties: ['に', 'を', 'で', 'の'], vertaling: 'Ik sta om 7 uur op.' },
            { zin: 'にちようび＿ともだちとあいます。', romaji: 'nichiyoubi __ tomodachi to aimasu.', antwoord: 'に', opties: ['に', 'を', 'で', 'が'], vertaling: 'Op zondag zie ik een vriend.' },
            { zin: 'つくえのうえ＿ほんがあります。', romaji: 'tsukue no ue __ hon ga arimasu.', antwoord: 'に', opties: ['に', 'を', 'で', 'と'], vertaling: 'Er ligt een boek op het bureau.' },
            { zin: 'ともだち＿てがみをかきます。', romaji: 'tomodachi __ tegami o kakimasu.', antwoord: 'に', opties: ['に', 'を', 'で', 'の'], vertaling: 'Ik schrijf een brief aan een vriend.' },
            { zin: 'へや＿ねこがいます。', romaji: 'heya __ neko ga imasu.', antwoord: 'に', opties: ['に', 'を', 'で', 'と'], vertaling: 'Er is een kat in de kamer.' },
            { zin: 'こうえん＿いきます。', romaji: 'kouen __ ikimasu.', antwoord: 'に', opties: ['に', 'が', 'で', 'の'], vertaling: 'Ik ga naar het park.' },
            { zin: 'でんしゃ＿のります。', romaji: 'densha __ norimasu.', antwoord: 'に', opties: ['に', 'を', 'で', 'の'], vertaling: 'Ik stap in de trein.' }
        ]
    },
    {
        id: 'de', titel: 'で — waar en waarmee', kort: 'で', niveau: 'N5',
        uitleg: 'で geeft aan wáár iets gebeurt (de plaats van de handeling) of wáármee je iets doet (bus, pen, eetstokjes, een taal). Let op het verschil: een plek waar iets ís krijgt に, een plek waar je iets dóét krijgt で.',
        voorbeelden: [['レストランでたべます。', 'resutoran de tabemasu.', 'Ik eet in een restaurant.'], ['バスでいきます。', 'basu de ikimasu.', 'Ik ga met de bus.']],
        oefeningen: [
            { zin: 'レストラン＿たべます。', romaji: 'resutoran __ tabemasu.', antwoord: 'で', opties: ['で', 'を', 'に', 'が'], vertaling: 'Ik eet in een restaurant.' },
            { zin: 'バス＿がっこうにいきます。', romaji: 'basu __ gakkou ni ikimasu.', antwoord: 'で', opties: ['で', 'を', 'に', 'の'], vertaling: 'Ik ga met de bus naar school.' },
            { zin: 'ペン＿かきます。', romaji: 'pen __ kakimasu.', antwoord: 'で', opties: ['で', 'に', 'へ', 'の'], vertaling: 'Ik schrijf met een pen.' },
            { zin: 'としょかん＿べんきょうします。', romaji: 'toshokan __ benkyou shimasu.', antwoord: 'で', opties: ['で', 'を', 'に', 'へ'], vertaling: 'Ik studeer in de bibliotheek.' },
            { zin: 'にほんご＿はなしてください。', romaji: 'nihongo __ hanashite kudasai.', antwoord: 'で', opties: ['で', 'に', 'へ', 'の'], vertaling: 'Praat alstublieft in het Japans.' },
            { zin: 'こうえん＿あそびます。', romaji: 'kouen __ asobimasu.', antwoord: 'で', opties: ['で', 'を', 'に', 'へ'], vertaling: 'Ik speel in het park.' },
            { zin: 'はし＿たべます。', romaji: 'hashi __ tabemasu.', antwoord: 'で', opties: ['で', 'に', 'へ', 'の'], vertaling: 'Ik eet met eetstokjes.' }
        ]
    },
    {
        id: 'ga', titel: 'が — er is / houden van / begrijpen', kort: 'が', niveau: 'N5',
        uitleg: 'が markeert het onderwerp wanneer iets nieuw of specifiek is. Het hoort vast bij あります/います (er is), すき (leuk vinden), わかります (begrijpen), ほしい (willen hebben) en vraagwoorden als だれ (wie).',
        voorbeelden: [['ねこがいます。', 'neko ga imasu.', 'Er is een kat.'], ['すしがすきです。', 'sushi ga suki desu.', 'Ik hou van sushi.']],
        oefeningen: [
            { zin: 'こうえんにいぬ＿います。', romaji: 'kouen ni inu __ imasu.', antwoord: 'が', opties: ['が', 'を', 'で', 'に'], vertaling: 'Er is een hond in het park.' },
            { zin: 'わたしはすし＿すきです。', romaji: 'watashi wa sushi __ suki desu.', antwoord: 'が', opties: ['が', 'を', 'に', 'で'], vertaling: 'Ik hou van sushi.' },
            { zin: 'にほんご＿すこしわかります。', romaji: 'nihongo __ sukoshi wakarimasu.', antwoord: 'が', opties: ['が', 'を', 'に', 'で'], vertaling: 'Ik begrijp een beetje Japans.' },
            { zin: 'きょうはじかん＿ありません。', romaji: 'kyou wa jikan __ arimasen.', antwoord: 'が', opties: ['が', 'を', 'に', 'で'], vertaling: 'Vandaag heb ik geen tijd.' },
            { zin: 'あたま＿いたいです。', romaji: 'atama __ itai desu.', antwoord: 'が', opties: ['が', 'を', 'に', 'で'], vertaling: 'Ik heb hoofdpijn.' },
            { zin: 'だれ＿きましたか。', romaji: 'dare __ kimashita ka.', antwoord: 'が', opties: ['が', 'を', 'に', 'で'], vertaling: 'Wie is er gekomen?' },
            { zin: 'あたらしいくるま＿ほしいです。', romaji: 'atarashii kuruma __ hoshii desu.', antwoord: 'が', opties: ['が', 'に', 'で', 'へ'], vertaling: 'Ik wil een nieuwe auto.' }
        ]
    },
    {
        id: 'no', titel: 'の — van (bezit en verband)', kort: 'の', niveau: 'N5',
        uitleg: 'の verbindt twee zelfstandige naamwoorden. Meestal betekent het bezit ("mijn", "van"), maar ook "over" of "uit": にほんごのほん = een boek over Japans, にほんのくるま = een Japanse auto.',
        voorbeelden: [['わたしのほんです。', 'watashi no hon desu.', 'Het is mijn boek.'], ['にほんごのせんせい', 'nihongo no sensei', 'leraar Japans']],
        oefeningen: [
            { zin: 'これはわたし＿ほんです。', romaji: 'kore wa watashi __ hon desu.', antwoord: 'の', opties: ['の', 'を', 'に', 'で'], vertaling: 'Dit is mijn boek.' },
            { zin: 'ともだち＿くるまです。', romaji: 'tomodachi __ kuruma desu.', antwoord: 'の', opties: ['の', 'を', 'で', 'へ'], vertaling: 'Het is de auto van mijn vriend.' },
            { zin: 'たなかさんはにほんご＿せんせいです。', romaji: 'tanaka-san wa nihongo __ sensei desu.', antwoord: 'の', opties: ['の', 'を', 'に', 'で'], vertaling: 'Meneer Tanaka is leraar Japans.' },
            { zin: 'これはだれ＿かさですか。', romaji: 'kore wa dare __ kasa desu ka.', antwoord: 'の', opties: ['の', 'を', 'に', 'で'], vertaling: 'Van wie is deze paraplu?' },
            { zin: 'えき＿まえでまちます。', romaji: 'eki __ mae de machimasu.', antwoord: 'の', opties: ['の', 'を', 'に', 'へ'], vertaling: 'Ik wacht vóór het station.' },
            { zin: 'にほん＿くるまはたかいですか。', romaji: 'nihon __ kuruma wa takai desu ka.', antwoord: 'の', opties: ['の', 'を', 'で', 'へ'], vertaling: 'Zijn Japanse auto\'s duur?' }
        ]
    },
    {
        id: 'to-mo-e', titel: 'と, も en へ — en, ook, naar', kort: 'と も へ', niveau: 'N5',
        uitleg: 'と = "en" tussen dingen (パンとミルク) of "samen met" (ともだちと). も = "ook"; het vervangt は, が of を. へ (uitgesproken als "e") = richting "naar", bijna hetzelfde als に.',
        voorbeelden: [['パンとミルクをかいます。', 'pan to miruku o kaimasu.', 'Ik koop brood en melk.'], ['わたしもがくせいです。', 'watashi mo gakusei desu.', 'Ik ben ook student.']],
        oefeningen: [
            { zin: 'パン＿ミルクをかいます。', romaji: 'pan __ miruku o kaimasu.', antwoord: 'と', opties: ['と', 'も', 'へ', 'で'], vertaling: 'Ik koop brood en melk.' },
            { zin: 'ともだち＿えいがをみます。', romaji: 'tomodachi __ eiga o mimasu.', antwoord: 'と', opties: ['と', 'を', 'へ', 'に'], vertaling: 'Ik kijk een film met een vriend.' },
            { zin: 'わたし＿がくせいです。', romaji: 'watashi __ gakusei desu.', antwoord: 'も', opties: ['も', 'を', 'へ', 'で'], vertaling: 'Ik ben óók student.' },
            { zin: 'これ＿おねがいします。', romaji: 'kore __ onegaishimasu.', antwoord: 'も', opties: ['も', 'へ', 'で', 'と'], vertaling: 'Deze ook graag.' },
            { zin: 'らいねんにほん＿いきます。', romaji: 'rainen nihon __ ikimasu.', antwoord: 'へ', opties: ['へ', 'を', 'で', 'と'], vertaling: 'Volgend jaar ga ik naar Japan.' },
            { zin: 'いぬ＿ねこがすきです。', romaji: 'inu __ neko ga suki desu.', antwoord: 'と', opties: ['と', 'へ', 'で', 'を'], vertaling: 'Ik hou van honden en katten.' }
        ]
    },
    {
        id: 'desu', titel: 'です — zijn (en niet zijn)', kort: 'です', niveau: 'N5',
        uitleg: 'です maakt een zin beleefd en betekent "is / ben / zijn". Ontkennend: じゃないです (of formeler じゃありません). Verleden tijd: でした. Een vraag: ですか.',
        voorbeelden: [['これはすしです。', 'kore wa sushi desu.', 'Dit is sushi.'], ['これはすしじゃないです。', 'kore wa sushi ja nai desu.', 'Dit is geen sushi.']],
        oefeningen: [
            { zin: 'わたしはがくせい＿。', romaji: 'watashi wa gakusei __.', antwoord: 'です', opties: ['です', 'じゃないです', 'でした', 'ですか'], vertaling: 'Ik ben student.' },
            { zin: 'これはすし＿。', romaji: 'kore wa sushi __.', antwoord: 'じゃないです', opties: ['です', 'じゃないです', 'でした', 'ですか'], vertaling: 'Dit is geen sushi.' },
            { zin: 'きのうはあめ＿。', romaji: 'kinou wa ame __.', antwoord: 'でした', opties: ['です', 'じゃないです', 'でした', 'ですか'], vertaling: 'Gisteren regende het.' },
            { zin: 'あなたはせんせい＿。', romaji: 'anata wa sensei __.', antwoord: 'ですか', opties: ['です', 'じゃないです', 'でした', 'ですか'], vertaling: 'Bent u leraar?' },
            { zin: 'あれはわたしのかさ＿。', romaji: 'are wa watashi no kasa __.', antwoord: 'じゃないです', opties: ['です', 'じゃないです', 'でした', 'ですか'], vertaling: 'Dat is niet mijn paraplu.' },
            { zin: 'きのうはにちようび＿。', romaji: 'kinou wa nichiyoubi __.', antwoord: 'でした', opties: ['です', 'じゃないです', 'でした', 'ですか'], vertaling: 'Gisteren was het zondag.' },
            { zin: 'トイレはどこ＿。', romaji: 'toire wa doko __.', antwoord: 'ですか', opties: ['です', 'じゃないです', 'でした', 'ですか'], vertaling: 'Waar is het toilet?' }
        ]
    },
    {
        id: 'masu', titel: 'ます-vormen — beleefde werkwoorden', kort: 'ます', niveau: 'N5',
        uitleg: 'Beleefde werkwoorden eindigen op ます. Ontkennend: ません. Verleden tijd: ました. Ontkennend verleden: ませんでした. Bijvoorbeeld たべます (ik eet), たべません (ik eet niet), たべました (ik at), たべませんでした (ik at niet).',
        voorbeelden: [['まいにちコーヒーをのみます。', 'mainichi koohii o nomimasu.', 'Ik drink elke dag koffie.'], ['きのうえいがをみました。', 'kinou eiga o mimashita.', 'Gisteren keek ik een film.']],
        oefeningen: [
            { zin: 'まいにちコーヒーをのみ＿。', romaji: 'mainichi koohii o nomi__.', antwoord: 'ます', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Ik drink elke dag koffie.' },
            { zin: 'わたしはおさけをのみ＿。', romaji: 'watashi wa osake o nomi__.', antwoord: 'ません', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Ik drink geen alcohol.' },
            { zin: 'きのうえいがをみ＿。', romaji: 'kinou eiga o mi__.', antwoord: 'ました', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Gisteren keek ik een film.' },
            { zin: 'きのうはべんきょうし＿。', romaji: 'kinou wa benkyou shi__.', antwoord: 'ませんでした', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Gisteren heb ik niet gestudeerd.' },
            { zin: 'あしたとうきょうにいき＿。', romaji: 'ashita toukyou ni iki__.', antwoord: 'ます', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Morgen ga ik naar Tokio.' },
            { zin: 'けさはなにもたべ＿。', romaji: 'kesa wa nani mo tabe__.', antwoord: 'ませんでした', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Vanochtend heb ik niets gegeten.' },
            { zin: 'せんしゅうともだちにあい＿。', romaji: 'senshuu tomodachi ni ai__.', antwoord: 'ました', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Vorige week heb ik een vriend gezien.' },
            { zin: 'わたしはにくをたべ＿。', romaji: 'watashi wa niku o tabe__.', antwoord: 'ません', opties: ['ます', 'ません', 'ました', 'ませんでした'], vertaling: 'Ik eet geen vlees.' }
        ]
    },
    {
        id: 'vragen', titel: 'Vragen stellen — か en vraagwoorden', kort: 'か?', niveau: 'N5',
        uitleg: 'Een vraag maak je door か achter de zin te zetten (een vraagteken is niet nodig). Belangrijke vraagwoorden: なに/なん (wat), どこ (waar), だれ (wie), いつ (wanneer), いくら (hoeveel kost het).',
        voorbeelden: [['トイレはどこですか。', 'toire wa doko desu ka.', 'Waar is het toilet?'], ['これはなんですか。', 'kore wa nan desu ka.', 'Wat is dit?']],
        oefeningen: [
            { zin: 'トイレは＿ですか。', romaji: 'toire wa __ desu ka.', antwoord: 'どこ', opties: ['どこ', 'だれ', 'いつ', 'いくら'], vertaling: 'Waar is het toilet?' },
            { zin: 'これは＿ですか。', romaji: 'kore wa __ desu ka.', antwoord: 'なん', opties: ['なん', 'だれ', 'いつ', 'どの'], vertaling: 'Wat is dit?' },
            { zin: 'あのひとは＿ですか。', romaji: 'ano hito wa __ desu ka.', antwoord: 'だれ', opties: ['だれ', 'なん', 'いくら', 'いつ'], vertaling: 'Wie is die persoon?' },
            { zin: 'このかばんは＿ですか。', romaji: 'kono kaban wa __ desu ka.', antwoord: 'いくら', opties: ['いくら', 'だれ', 'いつ', 'どの'], vertaling: 'Hoeveel kost deze tas?' },
            { zin: 'たんじょうびは＿ですか。', romaji: 'tanjoubi wa __ desu ka.', antwoord: 'いつ', opties: ['いつ', 'だれ', 'いくら', 'どこ'], vertaling: 'Wanneer is je verjaardag?' },
            { zin: 'きょうは＿をたべますか。', romaji: 'kyou wa __ o tabemasu ka.', antwoord: 'なに', opties: ['なに', 'だれ', 'どこ', 'いつ'], vertaling: 'Wat ga je vandaag eten?' },
            { zin: 'にほんごがわかります＿。', romaji: 'nihongo ga wakarimasu __.', antwoord: 'か', opties: ['か', 'を', 'の', 'へ'], vertaling: 'Begrijp je Japans?' }
        ]
    }
];

// ==========================================
// KANJI DATA — complete JLPT N5-set (+ enkele N4)
// Structuur: kana = de kanji, romaji = geaccepteerde lezingen (quiz-antwoord, gescheiden door /),
// betekenis = Nederlandse vertaling, thema = categorie, niveau = JLPT,
// on = Chinese lezing (katakana), kun = Japanse lezing (hiragana, uitgang tussen haakjes),
// voorbeelden = [woord, romaji, betekenis]
// ==========================================
const kanjiData = [
    // Getallen
    { kana: '一', romaji: 'ichi/hito', betekenis: 'één', thema: 'Getallen', niveau: 'N5', on: 'イチ・イツ', kun: 'ひと(つ)', voorbeelden: [['一つ', 'hitotsu', 'één (stuk)'], ['一月', 'ichigatsu', 'januari']] },
    { kana: '二', romaji: 'ni/futa', betekenis: 'twee', thema: 'Getallen', niveau: 'N5', on: 'ニ', kun: 'ふた(つ)', voorbeelden: [['二つ', 'futatsu', 'twee (stuks)'], ['二月', 'nigatsu', 'februari']] },
    { kana: '三', romaji: 'san/mi', betekenis: 'drie', thema: 'Getallen', niveau: 'N5', on: 'サン', kun: 'み・みっ(つ)', voorbeelden: [['三つ', 'mittsu', 'drie (stuks)'], ['三月', 'sangatsu', 'maart']] },
    { kana: '四', romaji: 'shi/yon/yo', betekenis: 'vier', thema: 'Getallen', niveau: 'N5', on: 'シ', kun: 'よ・よん・よっ(つ)', voorbeelden: [['四つ', 'yottsu', 'vier (stuks)'], ['四月', 'shigatsu', 'april']] },
    { kana: '五', romaji: 'go/itsu', betekenis: 'vijf', thema: 'Getallen', niveau: 'N5', on: 'ゴ', kun: 'いつ(つ)', voorbeelden: [['五つ', 'itsutsu', 'vijf (stuks)'], ['五月', 'gogatsu', 'mei']] },
    { kana: '六', romaji: 'roku/mu', betekenis: 'zes', thema: 'Getallen', niveau: 'N5', on: 'ロク', kun: 'む・むっ(つ)', voorbeelden: [['六つ', 'muttsu', 'zes (stuks)'], ['六月', 'rokugatsu', 'juni']] },
    { kana: '七', romaji: 'shichi/nana', betekenis: 'zeven', thema: 'Getallen', niveau: 'N5', on: 'シチ', kun: 'なな・なな(つ)', voorbeelden: [['七つ', 'nanatsu', 'zeven (stuks)'], ['七月', 'shichigatsu', 'juli']] },
    { kana: '八', romaji: 'hachi/ya', betekenis: 'acht', thema: 'Getallen', niveau: 'N5', on: 'ハチ', kun: 'や・やっ(つ)', voorbeelden: [['八つ', 'yattsu', 'acht (stuks)'], ['八月', 'hachigatsu', 'augustus']] },
    { kana: '九', romaji: 'ku/kyuu/kokono', betekenis: 'negen', thema: 'Getallen', niveau: 'N5', on: 'キュウ・ク', kun: 'ここの(つ)', voorbeelden: [['九つ', 'kokonotsu', 'negen (stuks)'], ['九月', 'kugatsu', 'september']] },
    { kana: '十', romaji: 'juu/too', betekenis: 'tien', thema: 'Getallen', niveau: 'N5', on: 'ジュウ', kun: 'とお', voorbeelden: [['十', 'too', 'tien (stuks)'], ['十月', 'juugatsu', 'oktober']] },
    { kana: '百', romaji: 'hyaku', betekenis: 'honderd', thema: 'Getallen', niveau: 'N5', on: 'ヒャク', kun: '', voorbeelden: [['百円', 'hyakuen', '100 yen'], ['三百', 'sanbyaku', 'driehonderd']] },
    { kana: '千', romaji: 'sen/chi', betekenis: 'duizend', thema: 'Getallen', niveau: 'N5', on: 'セン', kun: 'ち', voorbeelden: [['千円', 'sen en', '1000 yen'], ['三千', 'sanzen', 'drieduizend']] },
    { kana: '万', romaji: 'man/ban', betekenis: 'tienduizend', thema: 'Getallen', niveau: 'N5', on: 'マン・バン', kun: '', voorbeelden: [['一万円', 'ichiman en', '10.000 yen'], ['万年筆', 'mannenhitsu', 'vulpen']] },
    { kana: '円', romaji: 'en/marui', betekenis: 'yen / cirkel', thema: 'Getallen', niveau: 'N5', on: 'エン', kun: 'まる(い)', voorbeelden: [['百円', 'hyakuen', '100 yen'], ['円い', 'marui', 'rond']] },
    // Tijd
    { kana: '日', romaji: 'nichi/hi/ka/jitsu', betekenis: 'dag / zon', thema: 'Tijd', niveau: 'N5', on: 'ニチ・ジツ', kun: 'ひ・か', voorbeelden: [['毎日', 'mainichi', 'elke dag'], ['日曜日', 'nichiyoubi', 'zondag']] },
    { kana: '月', romaji: 'tsuki/getsu/gatsu', betekenis: 'maan / maand', thema: 'Tijd', niveau: 'N5', on: 'ゲツ・ガツ', kun: 'つき', voorbeelden: [['月曜日', 'getsuyoubi', 'maandag'], ['一月', 'ichigatsu', 'januari']] },
    { kana: '火', romaji: 'hi/ka', betekenis: 'vuur', thema: 'Natuur', niveau: 'N5', on: 'カ', kun: 'ひ', voorbeelden: [['火曜日', 'kayoubi', 'dinsdag'], ['花火', 'hanabi', 'vuurwerk']] },
    { kana: '水', romaji: 'mizu/sui', betekenis: 'water', thema: 'Natuur', niveau: 'N5', on: 'スイ', kun: 'みず', voorbeelden: [['水曜日', 'suiyoubi', 'woensdag'], ['水', 'mizu', 'water']] },
    { kana: '木', romaji: 'ki/moku/boku', betekenis: 'boom / hout', thema: 'Natuur', niveau: 'N5', on: 'モク・ボク', kun: 'き', voorbeelden: [['木曜日', 'mokuyoubi', 'donderdag'], ['木', 'ki', 'boom']] },
    { kana: '金', romaji: 'kane/kin/kon', betekenis: 'goud / geld', thema: 'Natuur', niveau: 'N5', on: 'キン・コン', kun: 'かね・かな', voorbeelden: [['金曜日', 'kin\'youbi', 'vrijdag'], ['お金', 'okane', 'geld']] },
    { kana: '土', romaji: 'tsuchi/do/to', betekenis: 'aarde / grond', thema: 'Natuur', niveau: 'N5', on: 'ド・ト', kun: 'つち', voorbeelden: [['土曜日', 'doyoubi', 'zaterdag'], ['土', 'tsuchi', 'aarde, grond']] },
    { kana: '年', romaji: 'nen/toshi', betekenis: 'jaar', thema: 'Tijd', niveau: 'N5', on: 'ネン', kun: 'とし', voorbeelden: [['今年', 'kotoshi', 'dit jaar'], ['来年', 'rainen', 'volgend jaar']] },
    { kana: '時', romaji: 'ji/toki', betekenis: 'uur / tijd', thema: 'Tijd', niveau: 'N5', on: 'ジ', kun: 'とき', voorbeelden: [['時間', 'jikan', 'tijd, uur (duur)'], ['一時', 'ichiji', 'één uur']] },
    { kana: '分', romaji: 'fun/pun/bun/wakaru', betekenis: 'minuut / deel', thema: 'Tijd', niveau: 'N5', on: 'ブン・フン・ブ', kun: 'わ(かる)・わ(ける)', voorbeelden: [['五分', 'gofun', 'vijf minuten'], ['分かる', 'wakaru', 'begrijpen']] },
    { kana: '週', romaji: 'shuu', betekenis: 'week', thema: 'Tijd', niveau: 'N5', on: 'シュウ', kun: '', voorbeelden: [['今週', 'konshuu', 'deze week'], ['来週', 'raishuu', 'volgende week']] },
    { kana: '今', romaji: 'ima/kon', betekenis: 'nu / huidig', thema: 'Tijd', niveau: 'N5', on: 'コン・キン', kun: 'いま', voorbeelden: [['今', 'ima', 'nu'], ['今日', 'kyou', 'vandaag']] },
    { kana: '先', romaji: 'sen/saki', betekenis: 'vorige / vooraf', thema: 'Tijd', niveau: 'N5', on: 'セン', kun: 'さき', voorbeelden: [['先週', 'senshuu', 'vorige week'], ['先に', 'saki ni', 'eerst, van tevoren']] },
    { kana: '来', romaji: 'rai/kuru/ki', betekenis: 'komen / volgend', thema: 'Tijd', niveau: 'N5', on: 'ライ', kun: 'く(る)・き(ます)', voorbeelden: [['来年', 'rainen', 'volgend jaar'], ['来る', 'kuru', 'komen']] },
    { kana: '午', romaji: 'go', betekenis: 'middag (12 uur)', thema: 'Tijd', niveau: 'N5', on: 'ゴ', kun: '', voorbeelden: [['午前', 'gozen', '\'s ochtends (a.m.)'], ['午後', 'gogo', '\'s middags (p.m.)']] },
    { kana: '半', romaji: 'han/nakaba', betekenis: 'half', thema: 'Tijd', niveau: 'N5', on: 'ハン', kun: 'なか(ば)', voorbeelden: [['三時半', 'sanji han', 'half vier'], ['半分', 'hanbun', 'de helft']] },
    { kana: '毎', romaji: 'mai', betekenis: 'elke', thema: 'Tijd', niveau: 'N5', on: 'マイ', kun: '', voorbeelden: [['毎日', 'mainichi', 'elke dag'], ['毎朝', 'maiasa', 'elke ochtend']] },
    { kana: '間', romaji: 'aida/ma/kan/ken', betekenis: 'tussen / periode', thema: 'Tijd', niveau: 'N5', on: 'カン・ケン', kun: 'あいだ・ま', voorbeelden: [['時間', 'jikan', 'tijd, uur (duur)'], ['間', 'aida', 'tussen, gedurende']] },
    // Mensen
    { kana: '人', romaji: 'hito/jin/nin', betekenis: 'mens / persoon', thema: 'Mensen', niveau: 'N5', on: 'ジン・ニン', kun: 'ひと', voorbeelden: [['日本人', 'nihonjin', 'Japanner'], ['三人', 'sannin', 'drie personen']] },
    { kana: '父', romaji: 'chichi/otou/fu', betekenis: 'vader', thema: 'Mensen', niveau: 'N5', on: 'フ', kun: 'ちち', voorbeelden: [['父', 'chichi', '(mijn) vader'], ['お父さん', 'otousan', 'vader (van een ander / aanspreekvorm)']] },
    { kana: '母', romaji: 'haha/okaa/bo', betekenis: 'moeder', thema: 'Mensen', niveau: 'N5', on: 'ボ', kun: 'はは', voorbeelden: [['母', 'haha', '(mijn) moeder'], ['お母さん', 'okaasan', 'moeder (van een ander / aanspreekvorm)']] },
    { kana: '子', romaji: 'ko/shi/su', betekenis: 'kind', thema: 'Mensen', niveau: 'N5', on: 'シ・ス', kun: 'こ', voorbeelden: [['子ども', 'kodomo', 'kind'], ['女の子', 'onna no ko', 'meisje']] },
    { kana: '女', romaji: 'onna/jo/nyo', betekenis: 'vrouw', thema: 'Mensen', niveau: 'N5', on: 'ジョ・ニョ', kun: 'おんな', voorbeelden: [['女の人', 'onna no hito', 'vrouw'], ['女性', 'josei', 'vrouw (formeel)']] },
    { kana: '男', romaji: 'otoko/dan/nan', betekenis: 'man', thema: 'Mensen', niveau: 'N5', on: 'ダン・ナン', kun: 'おとこ', voorbeelden: [['男の人', 'otoko no hito', 'man'], ['男性', 'dansei', 'man (formeel)']] },
    { kana: '友', romaji: 'tomo/yuu', betekenis: 'vriend', thema: 'Mensen', niveau: 'N5', on: 'ユウ', kun: 'とも', voorbeelden: [['友だち', 'tomodachi', 'vriend(in)'], ['友人', 'yuujin', 'vriend (formeel)']] },
    { kana: '名', romaji: 'na/mei/myou', betekenis: 'naam', thema: 'Mensen', niveau: 'N5', on: 'メイ・ミョウ', kun: 'な', voorbeelden: [['名前', 'namae', 'naam'], ['有名', 'yuumei', 'beroemd']] },
    { kana: '先生', romaji: 'sensei', betekenis: 'leraar', thema: 'Mensen', niveau: 'N5', on: 'セン + セイ', kun: '', voorbeelden: [['先生', 'sensei', 'leraar, dokter (aanspreekvorm)'], ['山田先生', 'Yamada-sensei', 'meester/juf Yamada']] },
    { kana: '学生', romaji: 'gakusei', betekenis: 'student', thema: 'Mensen', niveau: 'N5', on: 'ガク + セイ', kun: '', voorbeelden: [['学生', 'gakusei', 'student, leerling'], ['大学生', 'daigakusei', 'universiteitsstudent']] },
    // Lichaam
    { kana: '口', romaji: 'kuchi/kou/ku', betekenis: 'mond / opening', thema: 'Lichaam', niveau: 'N5', on: 'コウ・ク', kun: 'くち', voorbeelden: [['口', 'kuchi', 'mond'], ['入口', 'iriguchi', 'ingang']] },
    { kana: '目', romaji: 'me/moku', betekenis: 'oog', thema: 'Lichaam', niveau: 'N5', on: 'モク・ボク', kun: 'め', voorbeelden: [['目', 'me', 'oog'], ['一つ目', 'hitotsume', 'de eerste']] },
    { kana: '手', romaji: 'te/shu', betekenis: 'hand', thema: 'Lichaam', niveau: 'N5', on: 'シュ', kun: 'て', voorbeelden: [['手', 'te', 'hand'], ['上手', 'jouzu', 'goed in, handig']] },
    { kana: '耳', romaji: 'mimi/ji', betekenis: 'oor', thema: 'Lichaam', niveau: 'N5', on: 'ジ', kun: 'みみ', voorbeelden: [['耳', 'mimi', 'oor'], ['耳鼻科', 'jibika', 'KNO-arts']] },
    { kana: '足', romaji: 'ashi/soku/tariru', betekenis: 'voet / been', thema: 'Lichaam', niveau: 'N5', on: 'ソク', kun: 'あし・た(りる)', voorbeelden: [['足', 'ashi', 'voet, been'], ['足りる', 'tariru', 'genoeg zijn']] },
    // Natuur
    { kana: '山', romaji: 'yama/san', betekenis: 'berg', thema: 'Natuur', niveau: 'N5', on: 'サン', kun: 'やま', voorbeelden: [['山', 'yama', 'berg'], ['富士山', 'fujisan', 'de berg Fuji']] },
    { kana: '川', romaji: 'kawa/sen', betekenis: 'rivier', thema: 'Natuur', niveau: 'N5', on: 'セン', kun: 'かわ', voorbeelden: [['川', 'kawa', 'rivier'], ['小川', 'ogawa', 'beekje']] },
    { kana: '花', romaji: 'hana/ka', betekenis: 'bloem', thema: 'Natuur', niveau: 'N5', on: 'カ', kun: 'はな', voorbeelden: [['花見', 'hanami', 'kersenbloesem kijken'], ['花火', 'hanabi', 'vuurwerk']] },
    { kana: '空', romaji: 'sora/kuu/kara', betekenis: 'lucht / leeg', thema: 'Natuur', niveau: 'N5', on: 'クウ', kun: 'そら・あ(く)・から', voorbeelden: [['空', 'sora', 'lucht, hemel'], ['空港', 'kuukou', 'luchthaven']] },
    { kana: '雨', romaji: 'ame/u', betekenis: 'regen', thema: 'Natuur', niveau: 'N5', on: 'ウ', kun: 'あめ', voorbeelden: [['雨', 'ame', 'regen'], ['大雨', 'ooame', 'stortregen']] },
    { kana: '天', romaji: 'ten/ame', betekenis: 'hemel', thema: 'Natuur', niveau: 'N5', on: 'テン', kun: 'あま・あめ', voorbeelden: [['天気', 'tenki', 'weer'], ['天ぷら', 'tenpura', 'tempura']] },
    { kana: '気', romaji: 'ki/ke', betekenis: 'geest / energie / lucht', thema: 'Natuur', niveau: 'N5', on: 'キ・ケ', kun: '', voorbeelden: [['元気', 'genki', 'gezond, vol energie'], ['天気', 'tenki', 'weer']] },
    { kana: '魚', romaji: 'sakana/uo/gyo', betekenis: 'vis', thema: 'Natuur', niveau: 'N5', on: 'ギョ', kun: 'さかな・うお', voorbeelden: [['魚', 'sakana', 'vis'], ['金魚', 'kingyo', 'goudvis']] },
    // Richting
    { kana: '上', romaji: 'ue/jou/agaru/noboru', betekenis: 'boven / op', thema: 'Richting', niveau: 'N5', on: 'ジョウ', kun: 'うえ・あ(がる)・のぼ(る)', voorbeelden: [['上', 'ue', 'boven, op'], ['上手', 'jouzu', 'goed in, handig']] },
    { kana: '下', romaji: 'shita/ka/ge/sagaru/kudasai', betekenis: 'onder / omlaag', thema: 'Richting', niveau: 'N5', on: 'カ・ゲ', kun: 'した・さ(がる)・くだ(さい)', voorbeelden: [['下', 'shita', 'onder'], ['地下鉄', 'chikatetsu', 'metro']] },
    { kana: '右', romaji: 'migi/u/yuu', betekenis: 'rechts', thema: 'Richting', niveau: 'N5', on: 'ウ・ユウ', kun: 'みぎ', voorbeelden: [['右', 'migi', 'rechts'], ['右手', 'migite', 'rechterhand']] },
    { kana: '左', romaji: 'hidari/sa', betekenis: 'links', thema: 'Richting', niveau: 'N5', on: 'サ', kun: 'ひだり', voorbeelden: [['左', 'hidari', 'links'], ['左手', 'hidarite', 'linkerhand']] },
    { kana: '中', romaji: 'naka/chuu/juu', betekenis: 'midden / binnen', thema: 'Richting', niveau: 'N5', on: 'チュウ', kun: 'なか', voorbeelden: [['中', 'naka', 'binnen, midden'], ['中国', 'chuugoku', 'China']] },
    { kana: '外', romaji: 'soto/gai/hoka', betekenis: 'buiten', thema: 'Richting', niveau: 'N5', on: 'ガイ・ゲ', kun: 'そと・ほか', voorbeelden: [['外', 'soto', 'buiten'], ['外国', 'gaikoku', 'buitenland']] },
    { kana: '前', romaji: 'mae/zen', betekenis: 'voor / vóór', thema: 'Richting', niveau: 'N5', on: 'ゼン', kun: 'まえ', voorbeelden: [['名前', 'namae', 'naam'], ['午前', 'gozen', '\'s ochtends (a.m.)']] },
    { kana: '後', romaji: 'ato/ushiro/go/kou/nochi', betekenis: 'achter / na', thema: 'Richting', niveau: 'N5', on: 'ゴ・コウ', kun: 'うし(ろ)・あと・のち', voorbeelden: [['後ろ', 'ushiro', 'achter'], ['午後', 'gogo', '\'s middags (p.m.)']] },
    { kana: '東', romaji: 'higashi/tou', betekenis: 'oost', thema: 'Richting', niveau: 'N5', on: 'トウ', kun: 'ひがし', voorbeelden: [['東', 'higashi', 'oost'], ['東京', 'toukyou', 'Tokio']] },
    { kana: '西', romaji: 'nishi/sei/sai', betekenis: 'west', thema: 'Richting', niveau: 'N5', on: 'セイ・サイ', kun: 'にし', voorbeelden: [['西', 'nishi', 'west'], ['関西', 'kansai', 'Kansai (regio rond Osaka)']] },
    { kana: '南', romaji: 'minami/nan', betekenis: 'zuid', thema: 'Richting', niveau: 'N5', on: 'ナン', kun: 'みなみ', voorbeelden: [['南', 'minami', 'zuid'], ['南口', 'minamiguchi', 'zuiduitgang']] },
    { kana: '北', romaji: 'kita/hoku', betekenis: 'noord', thema: 'Richting', niveau: 'N5', on: 'ホク', kun: 'きた', voorbeelden: [['北', 'kita', 'noord'], ['北海道', 'hokkaidou', 'Hokkaido']] },
    // Stad & verkeer
    { kana: '国', romaji: 'kuni/koku', betekenis: 'land', thema: 'Stad & verkeer', niveau: 'N5', on: 'コク', kun: 'くに', voorbeelden: [['国', 'kuni', 'land'], ['外国人', 'gaikokujin', 'buitenlander']] },
    { kana: '駅', romaji: 'eki', betekenis: 'station', thema: 'Stad & verkeer', niveau: 'N5', on: 'エキ', kun: '', voorbeelden: [['駅', 'eki', 'station'], ['東京駅', 'toukyou eki', 'station Tokio']] },
    { kana: '車', romaji: 'kuruma/sha', betekenis: 'auto / voertuig', thema: 'Stad & verkeer', niveau: 'N5', on: 'シャ', kun: 'くるま', voorbeelden: [['車', 'kuruma', 'auto'], ['電車', 'densha', 'trein']] },
    { kana: '電', romaji: 'den', betekenis: 'elektriciteit', thema: 'Stad & verkeer', niveau: 'N5', on: 'デン', kun: '', voorbeelden: [['電車', 'densha', 'trein'], ['電話', 'denwa', 'telefoon']] },
    { kana: '道', romaji: 'michi/dou', betekenis: 'weg', thema: 'Stad & verkeer', niveau: 'N5', on: 'ドウ', kun: 'みち', voorbeelden: [['道', 'michi', 'weg, straat'], ['北海道', 'hokkaidou', 'Hokkaido']] },
    { kana: '店', romaji: 'mise/ten', betekenis: 'winkel', thema: 'Stad & verkeer', niveau: 'N5', on: 'テン', kun: 'みせ', voorbeelden: [['店', 'mise', 'winkel'], ['店員', 'ten\'in', 'winkelbediende']] },
    { kana: '社', romaji: 'sha/yashiro', betekenis: 'bedrijf / schrijn', thema: 'Stad & verkeer', niveau: 'N5', on: 'シャ', kun: 'やしろ', voorbeelden: [['会社', 'kaisha', 'bedrijf'], ['社長', 'shachou', 'directeur']] },
    // School
    { kana: '学', romaji: 'gaku/mana/manabu', betekenis: 'leren / studie', thema: 'School', niveau: 'N5', on: 'ガク', kun: 'まな(ぶ)', voorbeelden: [['大学', 'daigaku', 'universiteit'], ['学校', 'gakkou', 'school']] },
    { kana: '校', romaji: 'kou', betekenis: 'school', thema: 'School', niveau: 'N5', on: 'コウ', kun: '', voorbeelden: [['学校', 'gakkou', 'school'], ['高校', 'koukou', 'middelbare school']] },
    { kana: '本', romaji: 'hon/moto', betekenis: 'boek / oorsprong', thema: 'School', niveau: 'N5', on: 'ホン', kun: 'もと', voorbeelden: [['本', 'hon', 'boek'], ['日本', 'nihon', 'Japan']] },
    { kana: '書', romaji: 'kaku/ka/sho', betekenis: 'schrijven / boek', thema: 'School', niveau: 'N5', on: 'ショ', kun: 'か(く)', voorbeelden: [['書く', 'kaku', 'schrijven'], ['辞書', 'jisho', 'woordenboek']] },
    { kana: '読', romaji: 'yomu/yo/doku', betekenis: 'lezen', thema: 'School', niveau: 'N5', on: 'ドク・トク', kun: 'よ(む)', voorbeelden: [['読む', 'yomu', 'lezen'], ['読書', 'dokusho', 'lezen (als hobby)']] },
    { kana: '語', romaji: 'go/kata/kataru', betekenis: 'taal / woord', thema: 'School', niveau: 'N5', on: 'ゴ', kun: 'かた(る)', voorbeelden: [['日本語', 'nihongo', 'Japans (taal)'], ['英語', 'eigo', 'Engels']] },
    { kana: '文', romaji: 'bun/mon/fumi', betekenis: 'tekst / zin', thema: 'School', niveau: 'N4', on: 'ブン・モン', kun: 'ふみ', voorbeelden: [['文', 'bun', 'zin'], ['作文', 'sakubun', 'opstel']] },
    { kana: '字', romaji: 'ji', betekenis: 'karakter / letter', thema: 'School', niveau: 'N4', on: 'ジ', kun: 'あざ', voorbeelden: [['漢字', 'kanji', 'kanji'], ['字', 'ji', 'letter, handschrift']] },
    // Dagelijks
    { kana: '食', romaji: 'taberu/ta/shoku', betekenis: 'eten / voedsel', thema: 'Dagelijks', niveau: 'N5', on: 'ショク', kun: 'た(べる)・く(う)', voorbeelden: [['食べる', 'taberu', 'eten'], ['食堂', 'shokudou', 'kantine']] },
    { kana: '飲', romaji: 'nomu/no/in', betekenis: 'drinken', thema: 'Dagelijks', niveau: 'N5', on: 'イン', kun: 'の(む)', voorbeelden: [['飲む', 'nomu', 'drinken'], ['飲み物', 'nomimono', 'drankje']] },
    { kana: '見', romaji: 'miru/mi/ken', betekenis: 'zien / kijken', thema: 'Dagelijks', niveau: 'N5', on: 'ケン', kun: 'み(る)・み(せる)', voorbeelden: [['見る', 'miru', 'kijken, zien'], ['見物', 'kenbutsu', 'bezienswaardigheden bekijken']] },
    { kana: '行', romaji: 'iku/i/kou/gyou', betekenis: 'gaan', thema: 'Dagelijks', niveau: 'N5', on: 'コウ・ギョウ', kun: 'い(く)・おこな(う)', voorbeelden: [['行く', 'iku', 'gaan'], ['銀行', 'ginkou', 'bank']] },
    { kana: '休', romaji: 'yasumu/yasumi/kyuu', betekenis: 'rusten', thema: 'Dagelijks', niveau: 'N5', on: 'キュウ', kun: 'やす(む)', voorbeelden: [['休む', 'yasumu', 'rusten, vrij nemen'], ['休み', 'yasumi', 'vrije dag, vakantie']] },
    { kana: '何', romaji: 'nani/nan', betekenis: 'wat', thema: 'Dagelijks', niveau: 'N5', on: 'カ', kun: 'なに・なん', voorbeelden: [['何', 'nani', 'wat'], ['何時', 'nanji', 'hoe laat']] },
    { kana: '入', romaji: 'hairu/ireru/iri/nyuu', betekenis: 'binnengaan', thema: 'Dagelijks', niveau: 'N5', on: 'ニュウ', kun: 'はい(る)・い(れる)', voorbeelden: [['入る', 'hairu', 'binnengaan'], ['入口', 'iriguchi', 'ingang']] },
    { kana: '出', romaji: 'deru/dasu/de/shutsu', betekenis: 'naar buiten gaan', thema: 'Dagelijks', niveau: 'N5', on: 'シュツ', kun: 'で(る)・だ(す)', voorbeelden: [['出る', 'deru', 'naar buiten gaan, vertrekken'], ['出口', 'deguchi', 'uitgang']] },
    { kana: '立', romaji: 'tatsu/ritsu', betekenis: 'staan', thema: 'Dagelijks', niveau: 'N5', on: 'リツ', kun: 'た(つ)・た(てる)', voorbeelden: [['立つ', 'tatsu', 'staan, opstaan'], ['国立', 'kokuritsu', 'nationaal (van de staat)']] },
    { kana: '聞', romaji: 'kiku/ki/bun/mon', betekenis: 'horen / vragen', thema: 'Dagelijks', niveau: 'N5', on: 'ブン・モン', kun: 'き(く)・き(こえる)', voorbeelden: [['聞く', 'kiku', 'luisteren, vragen'], ['新聞', 'shinbun', 'krant']] },
    { kana: '言', romaji: 'iu/gen/gon/koto', betekenis: 'zeggen', thema: 'Dagelijks', niveau: 'N5', on: 'ゲン・ゴン', kun: 'い(う)・こと', voorbeelden: [['言う', 'iu', 'zeggen'], ['言葉', 'kotoba', 'woord, taal']] },
    { kana: '話', romaji: 'hanasu/hanashi/wa', betekenis: 'spreken / verhaal', thema: 'Dagelijks', niveau: 'N5', on: 'ワ', kun: 'はな(す)・はなし', voorbeelden: [['話す', 'hanasu', 'spreken'], ['電話', 'denwa', 'telefoon']] },
    { kana: '買', romaji: 'kau/ka/bai', betekenis: 'kopen', thema: 'Dagelijks', niveau: 'N5', on: 'バイ', kun: 'か(う)', voorbeelden: [['買う', 'kau', 'kopen'], ['買い物', 'kaimono', 'boodschappen, winkelen']] },
    { kana: '生', romaji: 'sei/shou/ikiru/umareru/nama', betekenis: 'leven / geboren worden', thema: 'Dagelijks', niveau: 'N5', on: 'セイ・ショウ', kun: 'い(きる)・う(まれる)・なま', voorbeelden: [['先生', 'sensei', 'leraar'], ['生ビール', 'nama biiru', 'tapbier']] },
    // Eigenschappen
    { kana: '大', romaji: 'ookii/oo/dai/tai', betekenis: 'groot', thema: 'Eigenschappen', niveau: 'N5', on: 'ダイ・タイ', kun: 'おお(きい)', voorbeelden: [['大きい', 'ookii', 'groot'], ['大学', 'daigaku', 'universiteit']] },
    { kana: '小', romaji: 'chiisai/chii/shou/ko', betekenis: 'klein', thema: 'Eigenschappen', niveau: 'N5', on: 'ショウ', kun: 'ちい(さい)・こ・お', voorbeelden: [['小さい', 'chiisai', 'klein'], ['小学校', 'shougakkou', 'basisschool']] },
    { kana: '高', romaji: 'takai/taka/kou', betekenis: 'hoog / duur', thema: 'Eigenschappen', niveau: 'N5', on: 'コウ', kun: 'たか(い)', voorbeelden: [['高い', 'takai', 'hoog, duur'], ['高校', 'koukou', 'middelbare school']] },
    { kana: '安', romaji: 'yasui/yasu/an', betekenis: 'goedkoop / veilig', thema: 'Eigenschappen', niveau: 'N5', on: 'アン', kun: 'やす(い)', voorbeelden: [['安い', 'yasui', 'goedkoop'], ['安心', 'anshin', 'gerustgesteld']] },
    { kana: '新', romaji: 'atarashii/atara/shin', betekenis: 'nieuw', thema: 'Eigenschappen', niveau: 'N5', on: 'シン', kun: 'あたら(しい)', voorbeelden: [['新しい', 'atarashii', 'nieuw'], ['新聞', 'shinbun', 'krant']] },
    { kana: '古', romaji: 'furui/furu/ko', betekenis: 'oud', thema: 'Eigenschappen', niveau: 'N5', on: 'コ', kun: 'ふる(い)', voorbeelden: [['古い', 'furui', 'oud (van dingen)'], ['中古', 'chuuko', 'tweedehands']] },
    { kana: '長', romaji: 'nagai/naga/chou', betekenis: 'lang / hoofd', thema: 'Eigenschappen', niveau: 'N5', on: 'チョウ', kun: 'なが(い)', voorbeelden: [['長い', 'nagai', 'lang'], ['社長', 'shachou', 'directeur']] },
    { kana: '白', romaji: 'shiroi/shiro/haku', betekenis: 'wit', thema: 'Eigenschappen', niveau: 'N5', on: 'ハク・ビャク', kun: 'しろ・しろ(い)', voorbeelden: [['白い', 'shiroi', 'wit'], ['面白い', 'omoshiroi', 'interessant, grappig']] },
    { kana: '多', romaji: 'ooi/oo/ta', betekenis: 'veel', thema: 'Eigenschappen', niveau: 'N5', on: 'タ', kun: 'おお(い)', voorbeelden: [['多い', 'ooi', 'veel'], ['多分', 'tabun', 'waarschijnlijk']] },
    { kana: '少', romaji: 'sukunai/sukoshi/shou', betekenis: 'weinig / een beetje', thema: 'Eigenschappen', niveau: 'N5', on: 'ショウ', kun: 'すく(ない)・すこ(し)', voorbeelden: [['少し', 'sukoshi', 'een beetje'], ['少ない', 'sukunai', 'weinig']] },
    { kana: '好', romaji: 'suki/kou/konomu', betekenis: 'leuk vinden / goed', thema: 'Eigenschappen', niveau: 'N4', on: 'コウ', kun: 'す(き)・この(む)', voorbeelden: [['好き', 'suki', 'leuk vinden, houden van'], ['大好き', 'daisuki', 'dol op']] }
];