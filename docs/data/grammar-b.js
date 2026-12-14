// Grammar lessons B1-B2. Same format as grammar-a.js.

export const GRAMMAR_B = [
  {
    id: "pp-vs-ps", level: "B1", title: "Present Perfect или Past Simple",
    text: `<p><b>Past Simple</b> — указано или понятно, <b>когда</b> (yesterday, in 2019, when I was a child, ago). Действие в законченном периоде.</p>
<p><b>Present Perfect</b> — время не важно / не указано, период ещё не закончился (today, this week, ever), есть результат сейчас.</p>
<p><i>I <b>have lost</b> my phone</i> (его нет сейчас) — <i>I <b>lost</b> my phone last week</i> (рассказ о прошлом).</p>
<p>Вопрос <b>When…?</b> — всегда Past Simple: <i>When did you arrive?</i></p>`,
    examples: [["I've been to Paris. I went there in 2022.", "Я был в Париже. Ездил туда в 2022-м."], ["Have you seen Tom today?", "Ты видел Тома сегодня?"]],
    ex: [
      { q: "I ___ my wallet. Can you lend me some money?", o: ["lost", "have lost"], a: ["have lost"] },
      { q: "She ___ to Japan in 2018.", o: ["went", "has gone"], a: ["went"] },
      { q: "When ___ the film start?", o: ["did", "has"], a: ["did"] },
      { q: "We ___ three tests this week (неделя ещё идёт).", o: ["had", "have had"], a: ["have had"] },
      { q: "Shakespeare ___ many plays.", o: ["wrote", "has written"], a: ["wrote"] },
      { q: "I ___ (know) her since school.", a: ["have known", "'ve known"] },
    ],
  },
  {
    id: "ppc", level: "B1", title: "Present Perfect Continuous",
    text: `<p>Действие началось в прошлом и <b>длится до сих пор</b> (или только что закончилось, и виден след). Акцент на <b>длительности</b>.</p>
<p>Формула: <b>have / has been + -ing</b>.</p>
<p><i>I <b>have been waiting</b> for an hour.</i> <i>Your eyes are red. <b>Have you been crying</b>?</i></p>
<p>Сравните: <i>I've read the book</i> (результат, прочитал) — <i>I've been reading the book</i> (процесс, ещё читаю).</p>
<p>Глаголы состояния (know, have = иметь, like) — только Present Perfect: <i>I've known him for years.</i></p>`,
    examples: [["How long have you been learning English?", "Как долго ты учишь английский?"], ["It has been raining all day.", "Весь день идёт дождь."]],
    ex: [
      { q: "She ___ (work) here since March.", a: ["has been working", "'s been working"] },
      { q: "I'm tired. I ___ (run).", a: ["have been running", "'ve been running"] },
      { q: "I ___ him for ten years.", o: ["have known", "have been knowing"], a: ["have known"] },
      { q: "How long ___ you been waiting?", o: ["did", "have", "are"], a: ["have"] },
      { q: "I ___ three emails this morning (готово, количество).", o: ["have written", "have been writing"], a: ["have written"] },
    ],
  },
  {
    id: "conditionals-1-2", level: "B1", title: "Условные предложения: 0, 1 и 2 тип",
    text: `<table><tr><th>тип</th><th>if-часть</th><th>результат</th><th>смысл</th></tr>
<tr><td>0</td><td>if + Present</td><td>Present</td><td>всегда так: If you heat ice, it melts.</td></tr>
<tr><td>1</td><td>if + Present</td><td>will + V</td><td>реально в будущем: If it rains, I'll stay home.</td></tr>
<tr><td>2</td><td>if + Past</td><td>would + V</td><td>нереально / маловероятно сейчас: If I had money, I would travel.</td></tr></table>
<p>Во 2-м типе часто <b>were</b> для всех лиц: <i>If I <b>were</b> you, I'd…</i></p>
<p><b>unless</b> = if not: <i>Unless you hurry, you'll be late.</i></p>`,
    examples: [["If you study, you'll pass.", "Если будешь заниматься, сдашь."], ["If I lived by the sea, I'd swim every day.", "Если бы я жил у моря, плавал бы каждый день."]],
    ex: [
      { q: "If it ___ (rain) tomorrow, we'll stay at home.", a: ["rains"] },
      { q: "If I ___ (have) a car, I would drive to work.", a: ["had"] },
      { q: "If I were you, I ___ apologise.", o: ["will", "would"], a: ["would"] },
      { q: "If you mix red and blue, you ___ purple.", o: ["get", "would get"], a: ["get"] },
      { q: "We'll miss the bus ___ we leave now.", o: ["if", "unless"], a: ["unless"] },
      { q: "If she ___ (know) the answer, she would tell us.", a: ["knew"] },
    ],
  },
  {
    id: "passive", level: "B1", title: "Пассивный залог",
    text: `<p>Важно действие или объект, а не кто сделал: <i>The bridge <b>was built</b> in 1990.</i></p>
<p>Формула: <b>be (в нужном времени) + V3</b>.</p>
<table><tr><th>время</th><th>пример</th></tr>
<tr><td>Present Simple</td><td>English <b>is spoken</b> here.</td></tr>
<tr><td>Past Simple</td><td>The window <b>was broken</b>.</td></tr>
<tr><td>Present Perfect</td><td>The tickets <b>have been sold</b>.</td></tr>
<tr><td>Future / модальные</td><td>It <b>will be done</b>. It <b>must be signed</b>.</td></tr>
<tr><td>Continuous</td><td>The road <b>is being repaired</b>.</td></tr></table>
<p>Исполнитель — через <b>by</b>: <i>written by Abai</i>.</p>`,
    examples: [["The letter was sent yesterday.", "Письмо отправили вчера."], ["My car is being repaired.", "Мою машину ремонтируют."]],
    ex: [
      { q: "This house ___ (build) in 1950.", a: ["was built"] },
      { q: "Rice ___ (grow) in China.", a: ["is grown"] },
      { q: "The work ___ (finish) — you can go home now.", a: ["has been finished"] },
      { q: "The results will ___ announced tomorrow.", o: ["be", "been", "being"], a: ["be"] },
      { q: "'War and Peace' was written ___ Tolstoy.", o: ["from", "by", "with"], a: ["by"] },
      { q: "The room ___ cleaned at the moment.", o: ["is being", "is been", "has being"], a: ["is being"] },
    ],
  },
  {
    id: "reported", level: "B1", title: "Косвенная речь",
    text: `<p>Если глагол-вводка в прошедшем (said, told), время «сдвигается» назад:</p>
<table><tr><th>прямая</th><th>косвенная</th></tr>
<tr><td>Present Simple: "I'm tired"</td><td>Past: she said she <b>was</b> tired</td></tr>
<tr><td>Past / Present Perfect</td><td>Past Perfect: he said he <b>had seen</b> it</td></tr>
<tr><td>will</td><td>would</td></tr>
<tr><td>can / must</td><td>could / had to</td></tr></table>
<p>Меняются и слова: now → then, today → that day, tomorrow → the next day, here → there.</p>
<p><b>say</b> (something), <b>tell</b> + кому (told <b>me</b>). Вопросы — прямой порядок слов: <i>She asked where I <b>lived</b></i> (не where did I live). Да/нет-вопросы — через <b>if / whether</b>.</p>`,
    examples: [["He said (that) he would call.", "Он сказал, что позвонит."], ["She asked me if I liked jazz.", "Она спросила, люблю ли я джаз."]],
    ex: [
      { q: "\"I am busy.\" → She said she ___ busy.", o: ["is", "was", "were"], a: ["was"] },
      { q: "\"I will help.\" → He said he ___ help.", o: ["will", "would"], a: ["would"] },
      { q: "She ___ me that she was leaving.", o: ["said", "told"], a: ["told"] },
      { q: "\"Where do you live?\" → He asked me where I ___.", o: ["lived", "did live", "do live"], a: ["lived"] },
      { q: "\"Are you OK?\" → She asked ___ I was OK.", o: ["that", "if", "what"], a: ["if"] },
      { q: "\"I saw it.\" → He said he ___ it.", o: ["had seen", "has seen"], a: ["had seen"] },
    ],
  },
  {
    id: "relative", level: "B1", title: "Придаточные с who / which / that / whose / where",
    text: `<p><b>who</b> — о людях, <b>which</b> — о предметах, <b>that</b> — о тех и других (в разговоре), <b>whose</b> — чей, <b>where</b> — где, <b>when</b> — когда.</p>
<p>Если слово — <b>дополнение</b> в придаточном, who / which / that можно опустить: <i>The book (that) I bought is great.</i></p>
<p>Уточняющие придаточные в запятых — только who / which, без that: <i>My brother, <b>who</b> lives in Almaty, is a pilot.</i></p>`,
    examples: [["The woman who called you is my aunt.", "Женщина, которая тебе звонила, — моя тётя."], ["That's the town where I grew up.", "Это город, где я вырос."], ["I met a girl whose father is a pilot.", "Я познакомился с девушкой, чей отец — пилот."]],
    ex: [
      { q: "The man ___ lives next door is a doctor.", o: ["who", "which", "whose"], a: ["who"] },
      { q: "This is the phone ___ I bought yesterday.", o: ["who", "which", "where"], a: ["which"] },
      { q: "That's the café ___ we first met.", o: ["which", "where", "who"], a: ["where"] },
      { q: "He's the student ___ essay won the prize.", o: ["who", "whose", "which"], a: ["whose"] },
      { q: "Astana, ___ is the capital, is growing fast.", o: ["that", "which"], a: ["which"] },
    ],
  },
  {
    id: "used-to", level: "B1", title: "used to / would / be used to",
    text: `<p><b>used to + V</b> — раньше было (а теперь нет): <i>I <b>used to</b> live in Petropavl.</i> Вопрос/отрицание: <i>Did you <b>use</b> to…? I didn't <b>use</b> to…</i></p>
<p><b>would + V</b> — повторяющиеся действия в прошлом (не состояния!): <i>Every summer we <b>would</b> go to the lake.</i></p>
<p><b>be used to + -ing / сущ.</b> — привык: <i>I'<b>m used to</b> getting up early.</i> <b>get used to</b> — привыкать.</p>`,
    examples: [["She used to have long hair.", "Раньше у неё были длинные волосы."], ["I'm not used to the cold.", "Я не привык к холоду."]],
    ex: [
      { q: "I ___ play the piano, but I stopped.", o: ["used to", "am used to"], a: ["used to"] },
      { q: "Did you ___ to wear glasses?", o: ["used", "use"], a: ["use"] },
      { q: "He's used to ___ (work) at night.", a: ["working"] },
      { q: "When I was little, I ___ have a dog. (состояние)", o: ["would", "used to"], a: ["used to"] },
      { q: "It took me a month to get used to ___ on the left.", o: ["drive", "driving"], a: ["driving"] },
    ],
  },
  {
    id: "gerund-infinitive", level: "B1", title: "Герундий или инфинитив",
    text: `<p>После одних глаголов идёт <b>-ing</b>, после других — <b>to + V</b>. Это нужно запоминать.</p>
<p><b>-ing</b>: enjoy, avoid, finish, mind, suggest, keep, practise, consider, miss, can't stand, give up, look forward to, after предлогов (interested <b>in learning</b>).</p>
<p><b>to + V</b>: want, decide, hope, plan, agree, refuse, promise, manage, afford, learn, need, would like.</p>
<p>Меняют смысл: <b>stop</b> doing (перестать) / stop to do (остановиться, чтобы); <b>remember / forget</b> doing (помнить, что делал) / to do (не забыть сделать); <b>try</b> doing (попробовать как способ) / to do (стараться).</p>`,
    examples: [["I enjoy reading.", "Я люблю читать."], ["She decided to leave.", "Она решила уйти."], ["He stopped smoking.", "Он бросил курить."]],
    ex: [
      { q: "I'm looking forward to ___ you.", o: ["see", "to see", "seeing"], a: ["seeing"] },
      { q: "They decided ___ a new car.", o: ["buying", "to buy"], a: ["to buy"] },
      { q: "Do you mind ___ the window?", o: ["opening", "to open"], a: ["opening"] },
      { q: "Remember ___ the door when you leave!", o: ["locking", "to lock"], a: ["to lock"] },
      { q: "I can't afford ___ (travel) this year.", a: ["to travel"] },
      { q: "She's good at ___ (draw).", a: ["drawing"] },
      { q: "We stopped ___ a coffee on the way. (чтобы выпить)", o: ["having", "to have"], a: ["to have"] },
    ],
  },
  {
    id: "modals-deduction", level: "B1", title: "Модальные глаголы предположения",
    text: `<p>Насколько мы уверены <b>о настоящем</b>:</p>
<p><b>must</b> — наверняка (90%): <i>He must be tired.</i> · <b>might / may / could</b> — возможно: <i>She might be at home.</i> · <b>can't</b> — не может быть: <i>That can't be true.</i></p>
<p><b>О прошлом</b>: модальный + <b>have + V3</b>: <i>He <b>must have forgotten</b>. She <b>might have missed</b> the bus. They <b>can't have seen</b> us.</i></p>
<p><b>should have + V3</b> — следовало (но не сделал): <i>You should have told me.</i></p>`,
    examples: [["You must be joking!", "Ты, должно быть, шутишь!"], ["I can't find my keys — I must have left them at work.", "Не могу найти ключи — наверное, оставил на работе."]],
    ex: [
      { q: "He's been working for 12 hours. He ___ be exhausted.", o: ["must", "can't", "might not"], a: ["must"] },
      { q: "That ___ be Anna — she's in London now.", o: ["must", "can't"], a: ["can't"] },
      { q: "Take an umbrella. It ___ rain later.", o: ["might", "must"], a: ["might"] },
      { q: "The ground is wet. It must ___ rained.", o: ["have", "has", "be"], a: ["have"] },
      { q: "You ___ have told me earlier! (упрёк)", o: ["should", "must", "can"], a: ["should"] },
    ],
  },
  {
    id: "question-tags", level: "B1", title: "Разделительные вопросы и краткие ответы",
    text: `<p>«…, да? / …, не так ли?» — хвостик повторяет вспомогательный глагол с противоположным знаком:</p>
<p><i>You <b>are</b> a student, <b>aren't you</b>? She <b>doesn't</b> smoke, <b>does she</b>? They <b>went</b> home, <b>didn't they</b>?</i></p>
<p>Особые: <i>I am…, <b>aren't I</b>? Let's…, <b>shall we</b>? Open the door, <b>will you</b>?</i></p>
<p>Краткие ответы тоже через вспомогательный: <i>Do you like it? — Yes, I <b>do</b>. / No, I <b>don't</b>.</i> Согласие: <i>So do I. / Neither do I.</i></p>`,
    examples: [["It's cold today, isn't it?", "Сегодня холодно, да?"], ["— I love pizza. — So do I.", "— Обожаю пиццу. — Я тоже."]],
    ex: [
      { q: "You can swim, ___?", o: ["can you", "can't you", "don't you"], a: ["can't you"] },
      { q: "She lives here, ___?", o: ["doesn't she", "isn't she", "does she"], a: ["doesn't she"] },
      { q: "They haven't arrived, ___?", o: ["have they", "haven't they"], a: ["have they"] },
      { q: "Let's go, ___?", o: ["will we", "shall we", "don't we"], a: ["shall we"] },
      { q: "— I don't like horror films. — ___ do I.", o: ["So", "Neither"], a: ["Neither"] },
    ],
  },
  {
    id: "narrative", level: "B2", title: "Past Perfect и времена рассказа",
    text: `<p><b>Past Perfect (had + V3)</b> — действие произошло <b>раньше</b> другого действия в прошлом: <i>When I arrived, the train <b>had</b> already <b>left</b>.</i></p>
<p><b>Past Perfect Continuous (had been + -ing)</b> — длилось до момента в прошлом: <i>She was tired because she <b>had been working</b> all day.</i></p>
<p>В рассказе: Past Simple — основные события, Past Continuous — фон, Past Perfect — что было до.</p>
<p>Маркеры: by the time, before, after, already, just, never… before.</p>`,
    examples: [["I had never seen snow before I moved here.", "До переезда сюда я никогда не видел снега."], ["By the time we got there, the shop had closed.", "Когда мы добрались, магазин уже закрылся."]],
    ex: [
      { q: "When we arrived, the film ___ (already / start).", a: ["had already started"] },
      { q: "She was upset because she ___ (lose) her bag.", a: ["had lost"] },
      { q: "His eyes were red — he ___ crying.", o: ["had been", "has been", "was been"], a: ["had been"] },
      { q: "By the time I ___ home, everyone had gone to bed.", o: ["got", "had got"], a: ["got"] },
      { q: "I ___ that man before, so I didn't recognise him.", o: ["never saw", "had never seen"], a: ["had never seen"] },
    ],
  },
  {
    id: "conditionals-3", level: "B2", title: "3-й тип и смешанные условные",
    text: `<p><b>3-й тип</b> — нереальное прошлое (уже ничего не изменить): <b>if + had V3, would have V3</b>.</p>
<p><i>If I <b>had studied</b>, I <b>would have passed</b>.</i> (Не учил и не сдал.)</p>
<p><b>Смешанный</b>: прошлое условие → результат сейчас: <i>If I <b>had taken</b> the job, I <b>would be</b> rich now.</i></p>
<p>Вместо would можно could / might: <i>We could have won.</i> Без if (книжно): <i><b>Had I known</b>, I would have helped.</i></p>`,
    examples: [["If you had told me, I would have come.", "Если бы ты сказал, я бы пришёл."], ["If I hadn't missed the bus, I wouldn't be late now.", "Если бы я не опоздал на автобус, я бы сейчас не опаздывал."]],
    ex: [
      { q: "If she ___ (leave) earlier, she would have caught the train.", a: ["had left"] },
      { q: "If I had known, I ___ (help) you.", a: ["would have helped"] },
      { q: "If he hadn't eaten so much, he ___ feel sick now.", o: ["wouldn't", "wouldn't have"], a: ["wouldn't"] },
      { q: "We ___ have won if we had played better.", o: ["could", "can", "will"], a: ["could"] },
      { q: "___ I known, I would have called. (без if)", o: ["Had", "Have", "Did"], a: ["Had"] },
    ],
  },
  {
    id: "wish", level: "B2", title: "wish / if only / I'd rather",
    text: `<p><b>wish + Past</b> — сожаление о настоящем: <i>I wish I <b>knew</b> the answer</i> (жаль, что не знаю). С be — <b>were</b>.</p>
<p><b>wish + Past Perfect</b> — сожаление о прошлом: <i>I wish I <b>had listened</b>.</i></p>
<p><b>wish + would</b> — раздражение, хочу, чтобы кто-то изменил поведение: <i>I wish you <b>would</b> stop talking.</i></p>
<p><b>If only</b> — то же, но сильнее. <b>I'd rather</b> + V (предпочёл бы), <b>I'd rather you</b> + Past: <i>I'd rather you didn't smoke.</i></p>`,
    examples: [["I wish I lived closer.", "Жаль, что я не живу ближе."], ["If only I hadn't said that!", "Если бы только я этого не сказал!"]],
    ex: [
      { q: "I wish I ___ (have) more free time.", a: ["had"] },
      { q: "I wish I ___ (not / eat) that cake yesterday.", a: ["hadn't eaten", "had not eaten"] },
      { q: "I wish you ___ stop interrupting me!", o: ["would", "will", "had"], a: ["would"] },
      { q: "I wish I ___ taller.", o: ["am", "were", "would be"], a: ["were"] },
      { q: "I'd rather you ___ tell anyone.", o: ["don't", "didn't", "won't"], a: ["didn't"] },
    ],
  },
  {
    id: "future-advanced", level: "B2", title: "Future Continuous и Future Perfect",
    text: `<p><b>Future Continuous (will be + -ing)</b> — процесс в момент будущего: <i>This time tomorrow I'<b>ll be flying</b> to Dubai.</i> Также вежливый вопрос о планах: <i>Will you be using the car?</i></p>
<p><b>Future Perfect (will have + V3)</b> — будет завершено к моменту в будущем: <i>By 2030 I <b>will have graduated</b>.</i> Маркер: <b>by</b> (к).</p>
<p>Ещё способы о будущем: <b>be about to</b> (вот-вот), <b>be due to</b> (по плану), <b>be likely to</b> (вероятно).</p>`,
    examples: [["Don't call at 8 — I'll be having dinner.", "Не звони в 8 — я буду ужинать."], ["By Friday we will have finished the project.", "К пятнице мы закончим проект."]],
    ex: [
      { q: "At 10 am tomorrow I ___ (take) an exam.", a: ["will be taking", "'ll be taking"] },
      { q: "By the end of the year she ___ (save) $1000.", a: ["will have saved", "'ll have saved"] },
      { q: "Hurry up! The train is ___ to leave.", o: ["about", "due", "going"], a: ["about"] },
      { q: "I'll have finished the report ___ Monday.", o: ["until", "by", "since"], a: ["by"] },
      { q: "___ you be using your laptop tonight? (вежливо)", o: ["Will", "Are", "Do"], a: ["Will"] },
    ],
  },
  {
    id: "causative", level: "B2", title: "have / get something done",
    text: `<p>Когда за нас что-то делает другой человек (услуга): <b>have / get + предмет + V3</b>.</p>
<p><i>I <b>had my hair cut</b></i> — я подстригся (в парикмахерской). <i>We're <b>getting the roof repaired</b>.</i></p>
<p>Также о неприятностях: <i>She <b>had her bag stolen</b>.</i> — У неё украли сумку.</p>
<p>Сравните активные формы: <b>make</b> sb do (заставить), <b>let</b> sb do (разрешить), <b>get</b> sb to do (уговорить): <i>She made me wait. He let me go. I got him to help.</i></p>`,
    examples: [["I need to have my car serviced.", "Мне нужно отдать машину на техобслуживание."], ["They had their house painted.", "Им покрасили дом."]],
    ex: [
      { q: "I ___ my eyes tested last week.", o: ["had", "did", "made"], a: ["had"] },
      { q: "She's having her dress ___ (make).", a: ["made"] },
      { q: "We got our windows ___ (clean).", a: ["cleaned"] },
      { q: "My parents didn't ___ me go to the party.", o: ["let", "allow", "make to"], a: ["let"] },
      { q: "I finally got him ___ me with the move.", o: ["help", "to help", "helping"], a: ["to help"] },
    ],
  },
  {
    id: "linking", level: "B2", title: "Связки: although, despite, however, in order to",
    text: `<p><b>Уступка</b>: <i><b>although / even though</b> + предложение</i>; <i><b>despite / in spite of</b> + сущ. или -ing</i>: <i>Despite the rain, we went out. Although it was raining, we went out.</i></p>
<p><b>However</b> — однако, начинает новое предложение: <i>It was cheap. However, it broke quickly.</i></p>
<p><b>Цель</b>: <i>to / in order to / so as to + V</i>; <i><b>so that</b> + предложение</i>: <i>I left early so that I wouldn't be late.</i></p>
<p><b>Причина / результат</b>: because + предложение, <b>because of / due to</b> + сущ.; therefore, as a result.</p>`,
    examples: [["In spite of being tired, she kept working.", "Несмотря на усталость, она продолжала работать."], ["The flight was cancelled due to fog.", "Рейс отменили из-за тумана."]],
    ex: [
      { q: "___ the bad weather, the match went ahead.", o: ["Although", "Despite"], a: ["Despite"] },
      { q: "___ he is rich, he isn't happy.", o: ["Despite", "Although"], a: ["Although"] },
      { q: "I'm saving money ___ buy a laptop.", o: ["in order to", "so that"], a: ["in order to"] },
      { q: "The trains were late ___ the strike.", o: ["because", "because of"], a: ["because of"] },
      { q: "In spite of ___ (feel) ill, he went to work.", a: ["feeling"] },
      { q: "The plan was good. ___, it failed.", o: ["However", "Although", "Despite"], a: ["However"] },
    ],
  },
  {
    id: "word-formation", level: "B2", title: "Словообразование: приставки и суффиксы",
    text: `<p>На B2 (и на экзаменах) нужно уметь из одного слова сделать другое. В карточке каждого слова есть раздел «Однокоренные», а в тренажёре — режим «Словообразование».</p>
<table><tr><th>часть речи</th><th>суффиксы</th><th>пример</th></tr>
<tr><td>существительное</td><td>-tion, -ment, -ness, -ity, -ance/-ence, -er/-or, -ship, -hood</td><td>decide → decision, happy → happiness</td></tr>
<tr><td>прилагательное</td><td>-ful, -less, -ous, -ive, -able/-ible, -al, -ic, -y</td><td>danger → dangerous, help → helpful/helpless</td></tr>
<tr><td>глагол</td><td>-ise/-ize, -en, -ify</td><td>wide → widen, modern → modernise</td></tr>
<tr><td>наречие</td><td>-ly</td><td>careful → carefully</td></tr></table>
<p><b>Отрицательные приставки</b>: un- (unhappy), in- (incorrect), im- перед p/m (impossible), il- перед l (illegal), ir- перед r (irregular), dis- (dislike), mis- = неправильно (misunderstand). <b>re-</b> = снова, <b>over-</b> = слишком, <b>under-</b> = недостаточно.</p>`,
    examples: [["Her decision surprised everyone.", "Её решение всех удивило."], ["It's impossible to understand.", "Это невозможно понять."]],
    ex: [
      { q: "We need to make a ___ (decide) today.", a: ["decision"] },
      { q: "The film was very ___ (bore).", a: ["boring"] },
      { q: "Smoking is ___ (harm) to your health.", a: ["harmful"] },
      { q: "His answer was completely ___ (correct). (неправильный)", a: ["incorrect"] },
      { q: "She spoke very ___ (confident).", a: ["confidently"] },
      { q: "I'm sorry, I ___ (understand) you. (неправильно понял)", a: ["misunderstood"] },
      { q: "The ___ (friend) between them lasted for years.", a: ["friendship"] },
      { q: "It's ___ (legal) to park here.", a: ["illegal"] },
    ],
  },
];
