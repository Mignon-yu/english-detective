// 遊戲資料結構
const GAME_DATA = {
    // 玩家狀態
    player: {
        level: 1,
        xp: 0,
        streak: 0,
        totalCorrect: 0,
        totalQuestions: 0
    },

    // XP 系統
    xpSystem: {
        xpPerCorrect: 10,
        xpPerStreak: 5,
        xpToNextLevel: (level) => level * 100,
        maxStreakBonus: 50
    },

    // 題目資料庫 - 康軒八上 L3 過去進行式題目
    questions: [
        {
            id: 1,
            text: "昨天晚上 8 點鐘，我 _____ (watch) 電視。",
            correctAnswer: "was watching",
            options: ["was watching", "were watching", "watched", "watching"],
            tags: ["單數主詞", "過去進行式"],
            difficulty: 1,
            explanation: "主詞是單數「我」，所以使用 was + V-ing"
        },
        {
            id: 2,
            text: "他們 _____ (play) 足球時，突然下起雨來。",
            correctAnswer: "were playing",
            options: ["were playing", "was playing", "played", "playing"],
            tags: ["複數主詞", "過去進行式"],
            difficulty: 1,
            explanation: "主詞是複數「他們」，所以使用 were + V-ing"
        },
        {
            id: 3,
            text: "當老師進教室時，學生們 _____ (talk) 得很開心。",
            correctAnswer: "were talking",
            options: ["were talking", "was talking", "talked", "talking"],
            tags: ["複數主詞", "過去進行式"],
            difficulty: 2,
            explanation: "主詞是複數「學生們」，所以使用 were + V-ing"
        },
        {
            id: 4,
            text: "小明 _____ (do) 功課的時候，電話響了。",
            correctAnswer: "was doing",
            options: ["was doing", "were doing", "did", "doing"],
            tags: ["單數主詞", "過去進行式"],
            difficulty: 1,
            explanation: "主詞是單數「小明」，所以使用 was + V-ing"
        },
        {
            id: 5,
            text: "我們 _____ (wait) 公車時，看到老王跑過來。",
            correctAnswer: "were waiting",
            options: ["were waiting", "was waiting", "waited", "waiting"],
            tags: ["複數主詞", "過去進行式"],
            difficulty: 2,
            explanation: "主詞是複數「我們」，所以使用 were + V-ing"
        },
        {
            id: 6,
            text: "媽媽 _____ (cook) 晚餐時，我 _____ (help) 她。",
            correctAnswer: "was cooking",
            options: ["was cooking", "were cooking", "cooked", "cooking"],
            tags: ["單數主詞", "過去進行式", "家庭情境"],
            difficulty: 2,
            explanation: "主詞是單數「媽媽」，所以使用 was + V-ing"
        },
        {
            id: 7,
            text: "昨天早上，爸爸 _____ (read) 報紙的時候，妹妹 _____ (cry)。",
            correctAnswer: "was reading",
            options: ["was reading", "were reading", "read", "reading"],
            tags: ["單數主詞", "過去進行式", "家庭情境"],
            difficulty: 2,
            explanation: "主詞是單數「爸爸」，所以使用 was + V-ing"
        },
        {
            id: 8,
            text: "他們全家 _____ (have) 晚餐時，門鈴響了。",
            correctAnswer: "were having",
            options: ["were having", "was having", "had", "having"],
            tags: ["複數主詞", "過去進行式", "家庭情境"],
            difficulty: 2,
            explanation: "主詞是複數「他們全家」，所以使用 were + V-ing"
        },
        {
            id: 9,
            text: "小華 _____ (sleep) 的時候，外面 _____ (rain) 很大聲。",
            correctAnswer: "was sleeping",
            options: ["was sleeping", "were sleeping", "slept", "sleeping"],
            tags: ["單數主詞", "過去進行式", "天氣情境"],
            difficulty: 1,
            explanation: "主詞是單數「小華」，所以使用 was + V-ing"
        },
        {
            id: 10,
            text: "當我 _____ (walk) 在公園時，看到一隻小狗。",
            correctAnswer: "was walking",
            options: ["was walking", "were walking", "walked", "walking"],
            tags: ["單數主詞", "過去進行式", "戶外活動"],
            difficulty: 1,
            explanation: "主詞是單數「我」，所以使用 was + V-ing"
        },
        {
            id: 11,
            text: "老師 _____ (explain) 數學題時，同學們 _____ (listen) 很認真。",
            correctAnswer: "was explaining",
            options: ["was explaining", "were explaining", "explained", "explaining"],
            tags: ["單數主詞", "過去進行式", "學校情境"],
            difficulty: 2,
            explanation: "主詞是單數「老師」，所以使用 was + V-ing"
        },
        {
            id: 12,
            text: "我們 _____ (study) 英文時，電燈突然熄滅了。",
            correctAnswer: "were studying",
            options: ["were studying", "was studying", "studied", "studying"],
            tags: ["複數主詞", "過去進行式", "學校情境"],
            difficulty: 1,
            explanation: "主詞是複數「我們」，所以使用 were + V-ing"
        },
        {
            id: 13,
            text: "阿姨 _____ (clean) 房子時，發現了一個舊相簿。",
            correctAnswer: "was cleaning",
            options: ["was cleaning", "were cleaning", "cleaned", "cleaning"],
            tags: ["單數主詞", "過去進行式", "家居情境"],
            difficulty: 1,
            explanation: "主詞是單數「阿姨」，所以使用 was + V-ing"
        },
        {
            id: 14,
            text: "他們 _____ (run) 在操場上時，開始下起小雨。",
            correctAnswer: "were running",
            options: ["were running", "was running", "ran", "running"],
            tags: ["複數主詞", "過去進行式", "運動情境"],
            difficulty: 1,
            explanation: "主詞是複數「他們」，所以使用 were + V-ing"
        },
        {
            id: 15,
            text: "媽媽 _____ (wash) 衣服的時候，弟弟 _____ (break) 了杯子。",
            correctAnswer: "was washing",
            options: ["was washing", "were washing", "washed", "washing"],
            tags: ["單數主詞", "過去進行式", "家居情境"],
            difficulty: 3,
            explanation: "主詞是單數「媽媽」，所以使用 was + V-ing"
        },
        {
            id: 16,
            text: "當我 _____ (write) 信時，朋友打電話來。",
            correctAnswer: "was writing",
            options: ["was writing", "were writing", "wrote", "writing"],
            tags: ["單數主詞", "過去進行式", "日常生活"],
            difficulty: 1,
            explanation: "主詞是單數「我」，所以使用 was + V-ing"
        },
        {
            id: 17,
            text: "學生們 _____ (sing) 校歌時，校長進來了。",
            correctAnswer: "were singing",
            options: ["were singing", "was singing", "sang", "singing"],
            tags: ["複數主詞", "過去進行式", "學校情境"],
            difficulty: 1,
            explanation: "主詞是複數「學生們」，所以使用 were + V-ing"
        },
        {
            id: 18,
            text: "昨天晚上，奶奶 _____ (tell) 故事給我們聽。",
            correctAnswer: "was telling",
            options: ["was telling", "were telling", "told", "telling"],
            tags: ["單數主詞", "過去進行式", "家庭情境"],
            difficulty: 2,
            explanation: "主詞是單數「奶奶」，所以使用 was + V-ing"
        },
        {
            id: 19,
            text: "他們 _____ (dance) 在舞會上時，音樂突然停了。",
            correctAnswer: "were dancing",
            options: ["were dancing", "was dancing", "danced", "dancing"],
            tags: ["複數主詞", "過去進行式", "娛樂情境"],
            difficulty: 1,
            explanation: "主詞是複數「他們」，所以使用 were + V-ing"
        },
        {
            id: 20,
            text: "當我 _____ (eat) 早餐時，看到新聞報導。",
            correctAnswer: "was eating",
            options: ["was eating", "were eating", "ate", "eating"],
            tags: ["單數主詞", "過去進行式", "日常生活"],
            difficulty: 1,
            explanation: "主詞是單數「我」，所以使用 was + V-ing"
        },
        {
            id: 21,
            text: "小狗 _____ (bark) 得很厲害時，主人回來了。",
            correctAnswer: "was barking",
            options: ["was barking", "were barking", "barked", "barking"],
            tags: ["單數主詞", "過去進行式", "寵物情境"],
            difficulty: 1,
            explanation: "主詞是單數「小狗」，所以使用 was + V-ing"
        },
        {
            id: 22,
            text: "我們全班 _____ (prepare) 表演時，電風扇壞了。",
            correctAnswer: "were preparing",
            options: ["were preparing", "was preparing", "prepared", "preparing"],
            tags: ["複數主詞", "過去進行式", "學校情境"],
            difficulty: 2,
            explanation: "主詞是複數「我們全班」，所以使用 were + V-ing"
        },
        {
            id: 23,
            text: "爸爸 _____ (drive) 車時，聽到收音機新聞。",
            correctAnswer: "was driving",
            options: ["was driving", "were driving", "drove", "driving"],
            tags: ["單數主詞", "過去進行式", "交通情境"],
            difficulty: 1,
            explanation: "主詞是單數「爸爸」，所以使用 was + V-ing"
        },
        {
            id: 24,
            text: "鳥兒們 _____ (fly) 在天空時，下起大雨。",
            correctAnswer: "were flying",
            options: ["were flying", "was flying", "flew", "flying"],
            tags: ["複數主詞", "過去進行式", "自然情境"],
            difficulty: 1,
            explanation: "主詞是複數「鳥兒們」，所以使用 were + V-ing"
        },
        {
            id: 25,
            text: "當我 _____ (draw) 圖畫時，媽媽進來房間。",
            correctAnswer: "was drawing",
            options: ["was drawing", "were drawing", "drew", "drawing"],
            tags: ["單數主詞", "過去進行式", "創意活動"],
            difficulty: 1,
            explanation: "主詞是單數「我」，所以使用 was + V-ing"
        },
        {
            id: 26,
            text: "他們 _____ (build) 沙堡時，海浪沖過來了。",
            correctAnswer: "were building",
            options: ["were building", "was building", "built", "building"],
            tags: ["複數主詞", "過去進行式", "戶外活動"],
            difficulty: 2,
            explanation: "主詞是複數「他們」，所以使用 were + V-ing"
        },
        {
            id: 27,
            text: "老師 _____ (teach) 歷史課時，學生們很專注。",
            correctAnswer: "was teaching",
            options: ["was teaching", "were teaching", "taught", "teaching"],
            tags: ["單數主詞", "過去進行式", "學校情境"],
            difficulty: 2,
            explanation: "主詞是單數「老師」，所以使用 was + V-ing"
        },
        {
            id: 28,
            text: "我們 _____ (swim) 在游泳池時，看到彩虹。",
            correctAnswer: "were swimming",
            options: ["were swimming", "was swimming", "swam", "swimming"],
            tags: ["複數主詞", "過去進行式", "運動情境"],
            difficulty: 1,
            explanation: "主詞是複數「我們」，所以使用 were + V-ing"
        },
        {
            id: 29,
            text: "阿公 _____ (fish) 在河邊時，釣到大魚。",
            correctAnswer: "was fishing",
            options: ["was fishing", "were fishing", "fished", "fishing"],
            tags: ["單數主詞", "過去進行式", "休閒活動"],
            difficulty: 1,
            explanation: "主詞是單數「阿公」，所以使用 was + V-ing"
        },
        {
            id: 30,
            text: "花朵們 _____ (bloom) 在春天時，蜜蜂飛來了。",
            correctAnswer: "were blooming",
            options: ["were blooming", "was blooming", "bloomed", "blooming"],
            tags: ["複數主詞", "過去進行式", "自然情境"],
            difficulty: 2,
            explanation: "主詞是複數「花朵們」，所以使用 were + V-ing"
        },

        // === L1: 基本句型 (Subject + Verb) ===
        {
            id: 31,
            text: "I _____ a student.",
            correctAnswer: "am",
            options: ["am", "is", "are", "be"],
            tags: ["基本句型", "現在簡單式", "單數主詞"],
            difficulty: 1,
            explanation: "I (單數第一人稱) + am"
        },
        {
            id: 32,
            text: "She _____ my sister.",
            correctAnswer: "is",
            options: ["is", "am", "are", "be"],
            tags: ["基本句型", "現在簡單式", "單數主詞"],
            difficulty: 1,
            explanation: "She (單數第三人稱) + is"
        },
        {
            id: 33,
            text: "We _____ friends.",
            correctAnswer: "are",
            options: ["are", "am", "is", "be"],
            tags: ["基本句型", "現在簡單式", "複數主詞"],
            difficulty: 1,
            explanation: "We (複數第一人稱) + are"
        },
        {
            id: 34,
            text: "Tom and Mary _____ classmates.",
            correctAnswer: "are",
            options: ["are", "is", "am", "be"],
            tags: ["基本句型", "現在簡單式", "複數主詞"],
            difficulty: 1,
            explanation: "Tom and Mary (複數) + are"
        },
        {
            id: 35,
            text: "The book _____ on the desk.",
            correctAnswer: "is",
            options: ["is", "are", "am", "be"],
            tags: ["基本句型", "現在簡單式", "單數主詞"],
            difficulty: 1,
            explanation: "The book (單數) + is"
        },

        // === L2: 現在進行式 (am/are/is + V-ing) ===
        {
            id: 36,
            text: "I _____ (listen) to music now.",
            correctAnswer: "am listening",
            options: ["am listening", "is listening", "are listening", "listen"],
            tags: ["現在進行式", "單數主詞", "當下動作"],
            difficulty: 1,
            explanation: "I (單數) + am + listening"
        },
        {
            id: 37,
            text: "She _____ (write) a letter.",
            correctAnswer: "is writing",
            options: ["is writing", "am writing", "are writing", "writes"],
            tags: ["現在進行式", "單數主詞", "當下動作"],
            difficulty: 1,
            explanation: "She (單數) + is + writing"
        },
        {
            id: 38,
            text: "They _____ (play) basketball.",
            correctAnswer: "are playing",
            options: ["are playing", "is playing", "am playing", "play"],
            tags: ["現在進行式", "複數主詞", "當下動作"],
            difficulty: 1,
            explanation: "They (複數) + are + playing"
        },
        {
            id: 39,
            text: "We _____ (have) dinner now.",
            correctAnswer: "are having",
            options: ["are having", "is having", "am having", "have"],
            tags: ["現在進行式", "複數主詞", "當下動作"],
            difficulty: 1,
            explanation: "We (複數) + are + having"
        },
        {
            id: 40,
            text: "Tom _____ (run) in the park.",
            correctAnswer: "is running",
            options: ["is running", "are running", "am running", "runs"],
            tags: ["現在進行式", "單數主詞", "當下動作"],
            difficulty: 2,
            explanation: "Tom (單數) + is + running"
        },

        // === L4: 一般未來式 (will + V) ===
        {
            id: 41,
            text: "I _____ (go) to school tomorrow.",
            correctAnswer: "will go",
            options: ["will go", "go", "went", "am going"],
            tags: ["一般未來式", "未來計劃"],
            difficulty: 1,
            explanation: "未來的事使用 will + go"
        },
        {
            id: 42,
            text: "She _____ (buy) a new book next week.",
            correctAnswer: "will buy",
            options: ["will buy", "buys", "bought", "is buying"],
            tags: ["一般未來式", "未來計劃"],
            difficulty: 1,
            explanation: "未來的事使用 will + buy"
        },
        {
            id: 43,
            text: "They _____ (visit) their grandparents.",
            correctAnswer: "will visit",
            options: ["will visit", "visit", "visited", "are visiting"],
            tags: ["一般未來式", "未來計劃"],
            difficulty: 1,
            explanation: "未來的事使用 will + visit"
        },
        {
            id: 44,
            text: "We _____ (have) a party on Saturday.",
            correctAnswer: "will have",
            options: ["will have", "have", "had", "are having"],
            tags: ["一般未來式", "未來計劃"],
            difficulty: 1,
            explanation: "未來的事使用 will + have"
        },
        {
            id: 45,
            text: "Tom _____ (call) you later.",
            correctAnswer: "will call",
            options: ["will call", "calls", "called", "is calling"],
            tags: ["一般未來式", "未來計劃"],
            difficulty: 2,
            explanation: "未來的事使用 will + call"
        },

        // === L5: 現在簡單式 (am/are/is + V) ===
        {
            id: 46,
            text: "I _____ (like) chocolate ice cream.",
            correctAnswer: "like",
            options: ["like", "likes", "liked", "am liking"],
            tags: ["現在簡單式", "單數主詞", "習慣"],
            difficulty: 1,
            explanation: "I (第一人稱單數) + like (原形動詞)"
        },
        {
            id: 47,
            text: "She _____ (live) in Taipei.",
            correctAnswer: "lives",
            options: ["lives", "live", "lived", "is living"],
            tags: ["現在簡單式", "單數主詞", "事實"],
            difficulty: 1,
            explanation: "She (第三人稱單數) + lives (加s)"
        },
        {
            id: 48,
            text: "They _____ (speak) English.",
            correctAnswer: "speak",
            options: ["speak", "speaks", "spoke", "are speaking"],
            tags: ["現在簡單式", "複數主詞", "習慣"],
            difficulty: 1,
            explanation: "They (複數) + speak (原形動詞)"
        },
        {
            id: 49,
            text: "The sun _____ (rise) in the east.",
            correctAnswer: "rises",
            options: ["rises", "rise", "rose", "is rising"],
            tags: ["現在簡單式", "單數主詞", "真理"],
            difficulty: 2,
            explanation: "The sun (單數) + rises (加s)"
        },
        {
            id: 50,
            text: "We _____ (love) our family.",
            correctAnswer: "love",
            options: ["love", "loves", "loved", "are loving"],
            tags: ["現在簡單式", "複數主詞", "情感"],
            difficulty: 1,
            explanation: "We (複數) + love (原形動詞)"
        },

        // === L6: 過去簡單式 (V-ed) ===
        {
            id: 51,
            text: "I _____ (watch) TV last night.",
            correctAnswer: "watched",
            options: ["watched", "watch", "watches", "was watching"],
            tags: ["過去簡單式", "過去事件"],
            difficulty: 1,
            explanation: "過去的事使用 watch + ed"
        },
        {
            id: 52,
            text: "She _____ (go) to school yesterday.",
            correctAnswer: "went",
            options: ["went", "go", "goes", "was going"],
            tags: ["過去簡單式", "不規則動詞", "過去事件"],
            difficulty: 1,
            explanation: "go 的過去式是 went"
        },
        {
            id: 53,
            text: "They _____ (play) games after dinner.",
            correctAnswer: "played",
            options: ["played", "play", "plays", "were playing"],
            tags: ["過去簡單式", "過去事件"],
            difficulty: 1,
            explanation: "過去的事使用 play + ed"
        },
        {
            id: 54,
            text: "He _____ (buy) a new bike last week.",
            correctAnswer: "bought",
            options: ["bought", "buy", "buys", "was buying"],
            tags: ["過去簡單式", "不規則動詞", "過去事件"],
            difficulty: 2,
            explanation: "buy 的過去式是 bought"
        },
        {
            id: 55,
            text: "We _____ (visit) our aunt on Sunday.",
            correctAnswer: "visited",
            options: ["visited", "visit", "visits", "were visiting"],
            tags: ["過去簡單式", "過去事件"],
            difficulty: 1,
            explanation: "過去的事使用 visit + ed"
        },

        // === L7: 現在完成式 (have/has + V-en) ===
        {
            id: 56,
            text: "I _____ (finish) my homework.",
            correctAnswer: "have finished",
            options: ["have finished", "has finished", "finished", "am finishing"],
            tags: ["現在完成式", "經驗"],
            difficulty: 2,
            explanation: "I (第一人稱) + have + finished"
        },
        {
            id: 57,
            text: "She _____ (see) that movie twice.",
            correctAnswer: "has seen",
            options: ["has seen", "have seen", "saw", "is seeing"],
            tags: ["現在完成式", "經驗"],
            difficulty: 2,
            explanation: "She (第三人稱單數) + has + seen"
        },
        {
            id: 58,
            text: "They _____ (live) here for five years.",
            correctAnswer: "have lived",
            options: ["have lived", "has lived", "lived", "are living"],
            tags: ["現在完成式", "持續狀態"],
            difficulty: 2,
            explanation: "They (複數) + have + lived"
        },
        {
            id: 59,
            text: "Tom _____ (eat) breakfast already.",
            correctAnswer: "has eaten",
            options: ["has eaten", "have eaten", "ate", "is eating"],
            tags: ["現在完成式", "完成動作"],
            difficulty: 2,
            explanation: "Tom (第三人稱單數) + has + eaten"
        },
        {
            id: 60,
            text: "We _____ (learn) English for three years.",
            correctAnswer: "have learned",
            options: ["have learned", "has learned", "learned", "are learning"],
            tags: ["現在完成式", "持續狀態"],
            difficulty: 3,
            explanation: "We (複數) + have + learned"
        },

        // === L8: 過去完成式 (had + V-en) ===
        {
            id: 61,
            text: "I _____ (finish) my homework before dinner.",
            correctAnswer: "had finished",
            options: ["had finished", "have finished", "finished", "was finishing"],
            tags: ["過去完成式", "先後順序"],
            difficulty: 3,
            explanation: "過去之前完成的動作使用 had + finished"
        },
        {
            id: 62,
            text: "She _____ (see) the movie before I told her about it.",
            correctAnswer: "had seen",
            options: ["had seen", "has seen", "saw", "was seeing"],
            tags: ["過去完成式", "先後順序"],
            difficulty: 3,
            explanation: "過去之前完成的動作使用 had + seen"
        },
        {
            id: 63,
            text: "They _____ (leave) before we arrived.",
            correctAnswer: "had left",
            options: ["had left", "have left", "left", "were leaving"],
            tags: ["過去完成式", "先後順序"],
            difficulty: 3,
            explanation: "過去之前完成的動作使用 had + left"
        },
        {
            id: 64,
            text: "Tom _____ (eat) lunch when I called him.",
            correctAnswer: "had eaten",
            options: ["had eaten", "has eaten", "ate", "was eating"],
            tags: ["過去完成式", "先後順序"],
            difficulty: 3,
            explanation: "過去之前完成的動作使用 had + eaten"
        },
        {
            id: 65,
            text: "We _____ (live) here for two years before moving.",
            correctAnswer: "had lived",
            options: ["had lived", "have lived", "lived", "were living"],
            tags: ["過去完成式", "持續狀態"],
            difficulty: 3,
            explanation: "過去之前持續的狀態使用 had + lived"
        },

        // === L11: 被動語態 ===
        {
            id: 66,
            text: "The cake _____ (eat) by the children.",
            correctAnswer: "was eaten",
            options: ["was eaten", "ate", "is eaten", "were eaten"],
            tags: ["被動語態", "過去簡單式"],
            difficulty: 2,
            explanation: "動作 eat 被動化為 was + eaten"
        },
        {
            id: 67,
            text: "English _____ (speak) in many countries.",
            correctAnswer: "is spoken",
            options: ["is spoken", "speaks", "spoke", "are spoken"],
            tags: ["被動語態", "現在簡單式"],
            difficulty: 2,
            explanation: "動作 speak 被動化為 is + spoken"
        },
        {
            id: 68,
            text: "The homework _____ (do) yesterday.",
            correctAnswer: "was done",
            options: ["was done", "did", "is done", "were done"],
            tags: ["被動語態", "過去簡單式"],
            difficulty: 2,
            explanation: "動作 do 被動化為 was + done"
        },
        {
            id: 69,
            text: "The book _____ (read) by many students.",
            correctAnswer: "is read",
            options: ["is read", "reads", "read", "are read"],
            tags: ["被動語態", "現在簡單式"],
            difficulty: 3,
            explanation: "動作 read 被動化為 is + read"
        },
        {
            id: 70,
            text: "The letter _____ (write) last week.",
            correctAnswer: "was written",
            options: ["was written", "wrote", "is written", "were written"],
            tags: ["被動語態", "過去簡單式"],
            difficulty: 2,
            explanation: "動作 write 被動化為 was + written"
        }
    ],

    // 複習系統
    reviewSystem: {
        intervals: [3, 7, 14], // 天數
        maxConsecutiveWrong: 3,
        reviewQuestions: new Map(), // 儲存需要複習的題目
        tagWrongCounts: new Map() // 記錄各標籤的連續錯誤次數
    }
};

// DOM 元素引用
const elements = {
    playerLevel: document.getElementById('player-level'),
    xpFill: document.getElementById('xp-fill'),
    xpText: document.getElementById('xp-text'),
    streak: document.getElementById('streak'),
    missionPanel: document.getElementById('mission-panel'),
    missionType: document.getElementById('mission-type'),
    missionContent: document.getElementById('mission-content'),
    questionText: document.getElementById('question-text'),
    questionOptions: document.getElementById('question-options'),
    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackText: document.getElementById('feedback-text'),
    hintBtn: document.getElementById('hint-btn'),
    submitBtn: document.getElementById('submit-btn'),
    nextBtn: document.getElementById('next-btn'),
    reviewNotifications: document.getElementById('review-notifications')
};

// Web Audio API 音效系統
const AudioSystem = {
    audioContext: null,

    init() {
        // 創建 AudioContext（處理瀏覽器兼容性）
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
        }
    },

    // 生成 beep 聲音
    createBeep(frequency, duration, volume = 0.3, type = 'sine') {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = type;

        // 音量包絡線
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    },

    // 答對音效 - 高頻快節奏 beep
    playCorrect() {
        this.createBeep(800, 0.15, 0.4); // 高頻短 beep
        setTimeout(() => this.createBeep(1000, 0.1, 0.3), 100); // 更高頻確認音
    },

    // 答錯音效 - 低頻長 beep
    playWrong() {
        this.createBeep(200, 0.4, 0.5); // 低頻長 beep
        setTimeout(() => this.createBeep(150, 0.3, 0.4), 200); // 更低頻延續
    },

    // 升級音效 - 上升音階序列
    playLevelUp() {
        const frequencies = [400, 500, 600, 800, 1000, 1200]; // 上升音階
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                this.createBeep(freq, 0.2, 0.6 - index * 0.08, 'square'); // 音量逐漸減小
            }, index * 150);
        });

        // 添加一些科技感的特殊效果
        setTimeout(() => {
            this.createBeep(1500, 0.1, 0.3, 'sawtooth'); // 高頻 sawtooth 音
        }, frequencies.length * 150 + 100);
    },

    // 通用音效播放函數
    playSound(soundName) {
        if (!this.audioContext) {
            // 如果 AudioContext 未初始化，嘗試初始化
            this.init();
            if (!this.audioContext) return;
        }

        switch (soundName) {
            case 'correct':
                this.playCorrect();
                break;
            case 'wrong':
                this.playWrong();
                break;
            case 'levelUp':
                this.playLevelUp();
                break;
        }
    }
};

// 遊戲狀態
let currentQuestion = null;
let selectedAnswer = null;
let gameState = 'waiting'; // waiting, answering, feedback, reviewing
let answeredQuestions = new Set(); // 記錄本次會話已答題目

// 初始化遊戲
function initGame() {
    loadPlayerData();
    loadReviewData();
    updateUI();
    showNextQuestion();
    setupEventListeners();

    // 初始化音效系統
    AudioSystem.init();
}

// 載入玩家資料
function loadPlayerData() {
    const saved = localStorage.getItem('timeDetective_player');
    if (saved) {
        GAME_DATA.player = { ...GAME_DATA.player, ...JSON.parse(saved) };
    }
}

// 儲存玩家資料
function savePlayerData() {
    localStorage.setItem('timeDetective_player', JSON.stringify(GAME_DATA.player));
}

// 載入複習資料
function loadReviewData() {
    const saved = localStorage.getItem('timeDetective_reviews');
    if (saved) {
        const reviewData = JSON.parse(saved);
        GAME_DATA.reviewSystem.reviewQuestions = new Map(reviewData.reviewQuestions);
        GAME_DATA.reviewSystem.tagWrongCounts = new Map(reviewData.tagWrongCounts);
    }
}

// 儲存複習資料
function saveReviewData() {
    const reviewData = {
        reviewQuestions: Array.from(GAME_DATA.reviewSystem.reviewQuestions.entries()),
        tagWrongCounts: Array.from(GAME_DATA.reviewSystem.tagWrongCounts.entries())
    };
    localStorage.setItem('timeDetective_reviews', JSON.stringify(reviewData));
}

// 更新 UI
function updateUI() {
    elements.playerLevel.textContent = GAME_DATA.player.level;
    elements.streak.textContent = GAME_DATA.player.streak;

    const xpNeeded = GAME_DATA.xpSystem.xpToNextLevel(GAME_DATA.player.level);
    const xpPercent = (GAME_DATA.player.xp / xpNeeded) * 100;
    elements.xpFill.style.width = `${xpPercent}%`;
    elements.xpText.textContent = `${GAME_DATA.player.xp}/${xpNeeded}`;
}

// 顯示下一題
function showNextQuestion() {
    // 檢查是否有需要複習的題目
    const reviewQuestion = getReviewQuestion();
    if (reviewQuestion) {
        currentQuestion = reviewQuestion;
        elements.missionType.textContent = '複習任務';
        elements.missionContent.textContent = '回顧之前答錯的題目，鞏固學習效果！';
    } else {
        // 隨機選擇新題目，避免重複
        let availableQuestions = GAME_DATA.questions.filter(q =>
            !GAME_DATA.reviewSystem.reviewQuestions.has(q.id) &&
            !answeredQuestions.has(q.id)
        );

        if (availableQuestions.length === 0) {
            // 本次會話題目已答完，清除會話記錄但保留複習記錄
            answeredQuestions.clear();
            availableQuestions = GAME_DATA.questions.filter(q =>
                !GAME_DATA.reviewSystem.reviewQuestions.has(q.id)
            );

            if (availableQuestions.length === 0) {
                // 所有題目都已完成，重新開始
                GAME_DATA.reviewSystem.reviewQuestions.clear();
                answeredQuestions.clear();
                currentQuestion = GAME_DATA.questions[Math.floor(Math.random() * GAME_DATA.questions.length)];
            } else {
                currentQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
            }
        } else {
            currentQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
        }
        elements.missionType.textContent = '一般練習';
        elements.missionContent.textContent = '根據句子內容選擇正確的文法形式';
    }

    elements.questionText.textContent = currentQuestion.text;
    renderOptions();
    resetQuestionState();
}

// 取得需要複習的題目
function getReviewQuestion() {
    const now = Date.now();
    for (const [questionId, reviewData] of GAME_DATA.reviewSystem.reviewQuestions) {
        if (now >= reviewData.nextReview) {
            return GAME_DATA.questions.find(q => q.id === questionId);
        }
    }
    return null;
}

// 渲染選項
function renderOptions() {
    elements.questionOptions.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.dataset.index = index;
        button.addEventListener('click', () => selectOption(button, option));
        elements.questionOptions.appendChild(button);
    });
}

// 選擇選項
function selectOption(button, answer) {
    // 移除之前的選擇
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    // 選擇當前選項
    button.classList.add('selected');
    selectedAnswer = answer;
    elements.submitBtn.disabled = false;
}

// 重置題目狀態
function resetQuestionState() {
    selectedAnswer = null;
    gameState = 'answering';
    elements.submitBtn.disabled = true;
    elements.submitBtn.style.display = 'inline-block';
    elements.nextBtn.style.display = 'none';
    elements.feedbackPanel.style.display = 'none';

    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected', 'correct', 'wrong');
    });
}

// 檢查答案
function checkAnswer() {
    if (!selectedAnswer || gameState !== 'answering') return;

    gameState = 'feedback';
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    GAME_DATA.player.totalQuestions++;

    // 更新選項樣式
    document.querySelectorAll('.option-btn').forEach(btn => {
        if (btn.textContent === currentQuestion.correctAnswer) {
            btn.classList.add('correct');
        } else if (btn.textContent === selectedAnswer && !isCorrect) {
            btn.classList.add('wrong');
        }
    });

    // 顯示反饋
    showFeedback(isCorrect);

    // 處理答題結果
    handleAnswerResult(isCorrect);

    // 播放音效
    playSound(isCorrect ? 'correct' : 'wrong');

    elements.submitBtn.style.display = 'none';
    elements.nextBtn.style.display = 'inline-block';
}

// 顯示反饋
function showFeedback(isCorrect) {
    elements.feedbackPanel.style.display = 'block';
    elements.feedbackPanel.className = `feedback-panel ${isCorrect ? 'correct' : 'wrong'}`;
    elements.feedbackIcon.textContent = isCorrect ? '✓' : '✗';
    elements.feedbackText.textContent = isCorrect ?
        '太棒了！答案正確！' :
        `答錯了。正確答案是：${currentQuestion.correctAnswer}`;

    // 顯示解釋
    if (!isCorrect) {
        setTimeout(() => {
            elements.feedbackText.innerHTML += `<br><small>${currentQuestion.explanation}</small>`;
        }, 1000);
    }
}

// 處理答題結果
function handleAnswerResult(isCorrect) {
    if (isCorrect) {
        GAME_DATA.player.totalCorrect++;
        GAME_DATA.player.streak++;

        // 計算經驗值
        let xpGained = GAME_DATA.xpSystem.xpPerCorrect;
        xpGained += Math.min(GAME_DATA.player.streak * GAME_DATA.xpSystem.xpPerStreak, GAME_DATA.xpSystem.maxStreakBonus);

        addXP(xpGained);

        // 重置標籤錯誤計數
        currentQuestion.tags.forEach(tag => {
            GAME_DATA.reviewSystem.tagWrongCounts.set(tag, 0);
        });

        // 從複習列表中移除
        GAME_DATA.reviewSystem.reviewQuestions.delete(currentQuestion.id);
    } else {
        GAME_DATA.player.streak = 0;

        // 增加標籤錯誤計數
        currentQuestion.tags.forEach(tag => {
            const currentCount = GAME_DATA.reviewSystem.tagWrongCounts.get(tag) || 0;
            GAME_DATA.reviewSystem.tagWrongCounts.set(tag, currentCount + 1);

            // 檢查是否需要生成補強訓練關卡
            if (currentCount + 1 >= GAME_DATA.reviewSystem.maxConsecutiveWrong) {
                generateReinforcementMission(tag);
            }
        });

        // 加入複習列表
        scheduleReview(currentQuestion.id);
    }

    // 記錄本次會話已答題目（避免重複）
    answeredQuestions.add(currentQuestion.id);

    savePlayerData();
    saveReviewData();
}

// 增加經驗值
function addXP(amount) {
    GAME_DATA.player.xp += amount;

    const xpNeeded = GAME_DATA.xpSystem.xpToNextLevel(GAME_DATA.player.level);
    if (GAME_DATA.player.xp >= xpNeeded) {
        levelUp();
    }

    updateUI();
}

// 等級提升
function levelUp() {
    GAME_DATA.player.level++;
    GAME_DATA.player.xp = 0;

    // 播放等級提升音效
    playSound('levelUp');

    // 顯示等級提升動畫
    showLevelUpAnimation();

    updateUI();
}

// 顯示等級提升動畫
function showLevelUpAnimation() {
    const animation = document.createElement('div');
    animation.className = 'level-up-animation';
    animation.textContent = `LEVEL UP! ${GAME_DATA.player.level}`;
    document.body.appendChild(animation);

    setTimeout(() => {
        document.body.removeChild(animation);
    }, 2000);
}

// 安排複習
function scheduleReview(questionId) {
    const now = Date.now();
    const interval = GAME_DATA.reviewSystem.intervals[0]; // 3 天後
    const nextReview = now + (interval * 24 * 60 * 60 * 1000);

    GAME_DATA.reviewSystem.reviewQuestions.set(questionId, {
        nextReview: nextReview,
        intervalIndex: 0,
        wrongCount: 1
    });
}

// 生成補強訓練關卡
function generateReinforcementMission(tag) {
    const notification = document.createElement('div');
    notification.className = 'review-notification';
    notification.innerHTML = `
        <h4>⚠️ 補強訓練激活</h4>
        <p>標籤「${tag}」連續答錯 3 次！已生成專屬複習關卡。</p>
    `;

    elements.reviewNotifications.appendChild(notification);

    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// 播放音效（已替換為合成音效）
function playSound(soundName) {
    AudioSystem.playSound(soundName);
}

// 設定事件監聽器
function setupEventListeners() {
    elements.submitBtn.addEventListener('click', checkAnswer);
    elements.nextBtn.addEventListener('click', showNextQuestion);
    elements.hintBtn.addEventListener('click', showHint);
}

// 顯示提示
function showHint() {
    if (!currentQuestion) return;

    alert(`提示：${currentQuestion.explanation}`);
}

// 頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', initGame);
