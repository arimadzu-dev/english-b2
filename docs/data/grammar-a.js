// Grammar lessons A1-A2. Exercise: {q, a: [accepted answers], o?: [options for a choice]}.
// "___" in q marks the gap. Brackets in q hold the base word to use.

export const GRAMMAR_A = [
  {
    id: "be", level: "A1", title: "Глагол to be: am / is / are",
    text: `<p>В русском «я студент» — без глагола. В английском глагол <b>be</b> обязателен: <i>I <b>am</b> a student</i>.</p>
<table><tr><th></th><th>+</th><th>−</th><th>?</th></tr>
<tr><td>I</td><td>I am (I'm)</td><td>I'm not</td><td>Am I?</td></tr>
<tr><td>he / she / it</td><td>is ('s)</td><td>isn't</td><td>Is he?</td></tr>
<tr><td>you / we / they</td><td>are ('re)</td><td>aren't</td><td>Are you?</td></tr></table>
<p>Прошедшее: <b>was</b> (I, he, she, it) и <b>were</b> (you, we, they).</p>`,
    examples: [["She is tired.", "Она устала."], ["Are you from Kazakhstan?", "Ты из Казахстана?"], ["We were at home yesterday.", "Вчера мы были дома."]],
    ex: [
      { q: "My brother ___ a doctor.", o: ["am", "is", "are"], a: ["is"] },
      { q: "___ you hungry?", o: ["Am", "Is", "Are"], a: ["Are"] },
      { q: "I ___ not ready yet.", o: ["am", "is", "are"], a: ["am"] },
      { q: "They ___ at school yesterday.", o: ["was", "were", "are"], a: ["were"] },
      { q: "It ___ cold last night.", o: ["were", "was", "is"], a: ["was"] },
      { q: "___ your parents at home now? (be)", a: ["Are"] },
    ],
  },
  {
    id: "present-simple", level: "A1", title: "Present Simple",
    text: `<p>Для привычек, фактов и расписаний: <i>I <b>work</b> every day. Water <b>boils</b> at 100°C.</i></p>
<p>С <b>he / she / it</b> к глаголу добавляется <b>-s</b>: works, goes, watches, studies.</p>
<p>Отрицание и вопрос — через <b>do / does</b>, а сам глагол без -s: <i>She <b>doesn't</b> like tea. <b>Does</b> he play?</i></p>
<p>Слова-маркеры: always, usually, often, sometimes, never, every day.</p>`,
    examples: [["He gets up at seven.", "Он встаёт в семь."], ["We don't eat meat.", "Мы не едим мясо."], ["Does she speak English?", "Она говорит по-английски?"]],
    ex: [
      { q: "She ___ (live) in Astana.", a: ["lives"] },
      { q: "My father ___ (watch) the news every evening.", a: ["watches"] },
      { q: "They ___ like coffee.", o: ["doesn't", "don't", "isn't"], a: ["don't"] },
      { q: "___ your sister work here?", o: ["Do", "Does", "Is"], a: ["Does"] },
      { q: "He doesn't ___ (study) on Sundays.", a: ["study"] },
      { q: "The shop ___ (open) at nine.", a: ["opens"] },
    ],
  },
  {
    id: "present-continuous", level: "A1", title: "Present Continuous",
    text: `<p>Действие происходит <b>прямо сейчас</b> или в текущий период: <i>I <b>am reading</b> now.</i></p>
<p>Формула: <b>am / is / are + глагол-ing</b>.</p>
<p>Также для планов на ближайшее будущее: <i>I'm meeting Anna tomorrow.</i></p>
<p>Не используется с глаголами состояния: know, like, want, need, understand, believe → <i>I <b>know</b> (не I'm knowing).</i></p>`,
    examples: [["Look! It's raining.", "Смотри! Идёт дождь."], ["What are you doing?", "Что ты делаешь?"], ["She isn't working this week.", "Она не работает на этой неделе."]],
    ex: [
      { q: "Be quiet, the baby ___ (sleep).", a: ["is sleeping", "'s sleeping"] },
      { q: "We ___ (have) dinner right now.", a: ["are having", "'re having"] },
      { q: "I ___ the answer.", o: ["know", "am knowing"], a: ["know"] },
      { q: "Why ___ you laughing?", o: ["do", "are", "is"], a: ["are"] },
      { q: "He usually walks, but today he ___ (drive).", a: ["is driving", "'s driving"] },
      { q: "I ___ my grandma on Saturday (plan).", o: ["visit", "am visiting", "visits"], a: ["am visiting"] },
    ],
  },
  {
    id: "there-is", level: "A1", title: "There is / There are",
    text: `<p>Когда говорим, что что-то <b>есть / находится</b> где-то: <i><b>There is</b> a cat on the sofa.</i></p>
<p><b>There is</b> + единственное или неисчисляемое, <b>there are</b> + множественное.</p>
<p>Прошедшее: there was / there were. Вопрос: <i>Is there…? Are there…?</i></p>
<p>Порядок: в английском место обычно в конце, в русском — в начале: «В комнате есть стол» → <i>There is a table in the room.</i></p>`,
    examples: [["There are two banks in our street.", "На нашей улице два банка."], ["Is there any milk?", "Молоко есть?"], ["There wasn't anybody at home.", "Дома никого не было."]],
    ex: [
      { q: "There ___ a lot of people in the park.", o: ["is", "are"], a: ["are"] },
      { q: "There ___ some water in the bottle.", o: ["is", "are"], a: ["is"] },
      { q: "___ there a bus stop near here?", o: ["Is", "Are", "Does"], a: ["Is"] },
      { q: "There ___ any shops in the village 50 years ago.", o: ["wasn't", "weren't"], a: ["weren't"] },
      { q: "There ___ a problem with my phone yesterday.", o: ["was", "were"], a: ["was"] },
      { q: "How many students ___ in your group?", o: ["is there", "are there"], a: ["are there"] },
    ],
  },
  {
    id: "articles", level: "A1", title: "Артикли a / an / the",
    text: `<p><b>a / an</b> — «один из, какой-то», только с исчисляемыми в единственном числе. <b>an</b> — перед гласным <i>звуком</i>: an apple, an hour, но a university.</p>
<p><b>the</b> — «тот самый»: уже упоминали, единственный в своём роде, понятно из ситуации: <i>the sun, the door (в этой комнате)</i>.</p>
<p><b>Без артикля</b>: общие понятия во множественном числе и неисчисляемые (<i>I like cats. Water is important.</i>), имена, большинство стран, языки, приёмы пищи.</p>
<p>С the: the UK, the USA, реки, моря, горные цепи, the cinema, the piano (играть).</p>`,
    examples: [["I saw a dog. The dog was huge.", "Я увидел собаку. Собака была огромной."], ["She is an engineer.", "Она инженер."], ["Can you close the window?", "Можешь закрыть окно?"]],
    ex: [
      { q: "I need ___ umbrella.", o: ["a", "an", "the"], a: ["an"] },
      { q: "___ moon is very bright tonight.", o: ["A", "The", "—"], a: ["The"] },
      { q: "He is ___ honest man.", o: ["a", "an", "the"], a: ["an"] },
      { q: "I love ___ music.", o: ["the", "a", "—"], a: ["—"] },
      { q: "She plays ___ guitar.", o: ["a", "the", "—"], a: ["the"] },
      { q: "My cousin studies at ___ university in Almaty.", o: ["a", "an"], a: ["a"] },
      { q: "We visited ___ USA last year.", o: ["—", "the"], a: ["the"] },
    ],
  },
  {
    id: "countable", level: "A1", title: "Исчисляемые: some / any / much / many",
    text: `<p><b>Исчисляемые</b> можно посчитать: an apple, two apples. <b>Неисчисляемые</b> — нет: water, money, information, advice, furniture, news.</p>
<table><tr><th></th><th>исчисляемые</th><th>неисчисляемые</th></tr>
<tr><td>много</td><td>many</td><td>much</td></tr>
<tr><td>мало</td><td>few / a few</td><td>little / a little</td></tr>
<tr><td>сколько?</td><td>How many?</td><td>How much?</td></tr></table>
<p><b>a lot of</b> подходит к обоим. <b>some</b> — в утверждениях и просьбах, <b>any</b> — в вопросах и отрицаниях.</p>
<p><i>a few / a little</i> = немного (достаточно); <i>few / little</i> = мало (недостаточно).</p>`,
    examples: [["How much money do you have?", "Сколько у тебя денег?"], ["There aren't any eggs.", "Яиц нет."], ["Can I have some tea?", "Можно мне чаю?"]],
    ex: [
      { q: "How ___ sugar do you want?", o: ["much", "many"], a: ["much"] },
      { q: "She doesn't have ___ friends here.", o: ["much", "many"], a: ["many"] },
      { q: "Is there ___ bread left?", o: ["some", "any"], a: ["any"] },
      { q: "Could you give me ___ advice?", o: ["an", "some", "many"], a: ["some"] },
      { q: "I've got ___ time, let's have a coffee.", o: ["a little", "a few", "few"], a: ["a little"] },
      { q: "Very ___ people came, so the room was almost empty.", o: ["little", "few", "much"], a: ["few"] },
    ],
  },
  {
    id: "pronouns", level: "A1", title: "Местоимения и притяжательный падеж",
    text: `<table><tr><th>кто</th><th>кого / кому</th><th>чей (+ сущ.)</th><th>чей (без сущ.)</th><th>сам</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td><td>itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr></table>
<p>Принадлежность людям: <b>'s</b> — <i>Tom's car, my parents' house</i> (после -s множественного только апостроф).</p>
<p>Не путайте <b>its</b> (его, её — о предмете) и <b>it's</b> (= it is).</p>`,
    examples: [["This book is mine.", "Эта книга моя."], ["Call her tomorrow.", "Позвони ей завтра."], ["The dog hurt its leg.", "Собака повредила лапу."]],
    ex: [
      { q: "Can you help ___? (мне)", o: ["I", "me", "my"], a: ["me"] },
      { q: "Is this bag ___? (твоя)", o: ["your", "yours"], a: ["yours"] },
      { q: "The company changed ___ logo.", o: ["it's", "its"], a: ["its"] },
      { q: "___ car is red. (их)", o: ["Their", "There", "Theirs"], a: ["Their"] },
      { q: "She made the cake ___. (сама)", a: ["herself"] },
      { q: "This is my ___ room. (родителей)", o: ["parent's", "parents'", "parents"], a: ["parents'"] },
    ],
  },
  {
    id: "can", level: "A1", title: "can / could",
    text: `<p><b>can</b> — умею, могу, можно: <i>I <b>can</b> swim. <b>Can</b> I open the window?</i></p>
<p>После can глагол без to и без -s: <i>She can drive</i> (не can to drive, не can drives).</p>
<p>Отрицание: <b>can't / cannot</b>. Прошедшее: <b>could / couldn't</b>: <i>I couldn't sleep.</i></p>
<p><b>Could you…?</b> — вежливая просьба. Для будущего и других времён: <b>be able to</b>: <i>I'll be able to come.</i></p>`,
    examples: [["Can you help me?", "Ты можешь мне помочь?"], ["He couldn't find his keys.", "Он не мог найти ключи."], ["Could you repeat that, please?", "Не могли бы вы повторить?"]],
    ex: [
      { q: "My sister can ___ three languages.", o: ["speak", "to speak", "speaks"], a: ["speak"] },
      { q: "When I was five, I ___ read.", o: ["can't", "couldn't"], a: ["couldn't"] },
      { q: "___ you pass the salt, please? (вежливо)", o: ["Could", "Must"], a: ["Could"] },
      { q: "I hope I will ___ to visit you next year.", o: ["can", "be able"], a: ["be able"] },
      { q: "Sorry, I ___ come tomorrow. I'm busy.", o: ["can't", "don't can"], a: ["can't"] },
    ],
  },
  {
    id: "prepositions-time", level: "A1", title: "Предлоги времени и места: in / on / at",
    text: `<table><tr><th></th><th>время</th><th>место</th></tr>
<tr><td><b>at</b></td><td>точное время, праздники: at 5 o'clock, at night, at the weekend (брит.)</td><td>точка: at the bus stop, at work, at home</td></tr>
<tr><td><b>on</b></td><td>дни и даты: on Monday, on 5 May, on my birthday</td><td>поверхность: on the table, on the wall, on the bus</td></tr>
<tr><td><b>in</b></td><td>месяцы, годы, сезоны, части дня: in July, in 2025, in the morning</td><td>внутри: in the box, in Kazakhstan, in a car</td></tr></table>
<p>Без предлога: <i>next week, last year, this morning, tomorrow</i>.</p>`,
    examples: [["The lesson starts at nine.", "Урок начинается в девять."], ["I was born in 2006.", "Я родился в 2006 году."], ["See you on Friday!", "Увидимся в пятницу!"]],
    ex: [
      { q: "My birthday is ___ March.", o: ["in", "on", "at"], a: ["in"] },
      { q: "The meeting is ___ Tuesday.", o: ["in", "on", "at"], a: ["on"] },
      { q: "I'll call you ___ 6 pm.", o: ["in", "on", "at"], a: ["at"] },
      { q: "She is ___ work now.", o: ["in", "on", "at"], a: ["at"] },
      { q: "We met ___ last summer.", o: ["in", "on", "—"], a: ["—"] },
      { q: "There's a picture ___ the wall.", o: ["in", "on", "at"], a: ["on"] },
      { q: "I usually read ___ the evening.", o: ["in", "on", "at"], a: ["in"] },
    ],
  },
  {
    id: "past-simple", level: "A2", title: "Past Simple",
    text: `<p>Законченное действие в прошлом, часто с указанием времени: <i>yesterday, last week, in 2020, two days ago</i>.</p>
<p>Правильные глаголы: <b>+ed</b> (worked, stopped, studied). Неправильные — 2-я форма из таблицы (go → <b>went</b>, see → <b>saw</b>). Формы любого глагола смотрите в словаре этого приложения.</p>
<p>Отрицание и вопрос — через <b>did</b>, глагол в начальной форме: <i>I <b>didn't go</b>. <b>Did</b> you <b>see</b> it?</i></p>`,
    examples: [["We watched a film last night.", "Вчера вечером мы посмотрели фильм."], ["She didn't call me.", "Она мне не позвонила."], ["Where did you buy it?", "Где ты это купил?"]],
    ex: [
      { q: "I ___ (go) to the cinema yesterday.", a: ["went"] },
      { q: "She ___ (study) all night.", a: ["studied"] },
      { q: "We didn't ___ (see) him at the party.", a: ["see"] },
      { q: "___ you enjoy the trip?", o: ["Do", "Did", "Were"], a: ["Did"] },
      { q: "They ___ (buy) a new flat last year.", a: ["bought"] },
      { q: "He ___ (stop) the car and got out.", a: ["stopped"] },
      { q: "When ___ she leave? (вопрос в прошедшем)", o: ["did", "does", "was"], a: ["did"] },
    ],
  },
  {
    id: "past-continuous", level: "A2", title: "Past Continuous",
    text: `<p>Процесс в определённый момент прошлого: <i>At 8 pm I <b>was having</b> dinner.</i></p>
<p>Формула: <b>was / were + -ing</b>.</p>
<p>Часто вместе с Past Simple: длинное действие прерывается коротким: <i>I <b>was walking</b> home when it <b>started</b> to rain.</i></p>
<p><b>while</b> + длительное, <b>when</b> + короткое.</p>`,
    examples: [["What were you doing at ten?", "Что ты делал в десять?"], ["While she was cooking, the phone rang.", "Пока она готовила, зазвонил телефон."]],
    ex: [
      { q: "I ___ (sleep) when you called.", a: ["was sleeping"] },
      { q: "They ___ (play) football at 5 pm yesterday.", a: ["were playing"] },
      { q: "While I was reading, my brother ___ in.", o: ["came", "was coming"], a: ["came"] },
      { q: "What ___ you doing when the lights went out?", o: ["did", "were", "was"], a: ["were"] },
      { q: "She cut her finger while she ___ vegetables.", o: ["chopped", "was chopping"], a: ["was chopping"] },
    ],
  },
  {
    id: "comparatives", level: "A2", title: "Степени сравнения прилагательных",
    text: `<table><tr><th>тип</th><th>сравнительная</th><th>превосходная</th></tr>
<tr><td>короткие: cheap</td><td>cheap<b>er</b> than</td><td>the cheap<b>est</b></td></tr>
<tr><td>на -y: easy</td><td>eas<b>ier</b></td><td>the eas<b>iest</b></td></tr>
<tr><td>CVC: big</td><td>bi<b>gg</b>er</td><td>the bi<b>gg</b>est</td></tr>
<tr><td>длинные: expensive</td><td><b>more</b> expensive</td><td><b>the most</b> expensive</td></tr>
<tr><td>исключения</td><td>good → better, bad → worse, far → further</td><td>the best, the worst, the furthest</td></tr></table>
<p><b>as … as</b> — такой же, как: <i>She is as tall as me.</i> <b>not as … as</b> — не такой, как.</p>
<p>Формы любого прилагательного есть в карточке слова.</p>`,
    examples: [["Moscow is bigger than Astana.", "Москва больше Астаны."], ["This is the best day of my life.", "Это лучший день в моей жизни."], ["Tea isn't as expensive as coffee.", "Чай не такой дорогой, как кофе."]],
    ex: [
      { q: "This test is ___ (easy) than the last one.", a: ["easier"] },
      { q: "Summer is ___ (hot) season of the year.", a: ["the hottest"] },
      { q: "My new phone is ___ (good) than my old one.", a: ["better"] },
      { q: "It's the ___ (interesting) book I've ever read.", a: ["most interesting"] },
      { q: "Today is ___ (bad) day of the week.", a: ["the worst"] },
      { q: "He's not as ___ as his brother.", o: ["tall", "taller", "tallest"], a: ["tall"] },
    ],
  },
  {
    id: "future", level: "A2", title: "Будущее: will / going to / Present Continuous",
    text: `<p><b>will</b> — решение в момент речи, обещание, предсказание-мнение: <i>I'll help you. I think it <b>will</b> rain.</i></p>
<p><b>be going to</b> — заранее принятое намерение и прогноз по признакам: <i>I'm going to study medicine. Look at the clouds — it's going to rain.</i></p>
<p><b>Present Continuous</b> — договорённость (время, место): <i>I'm flying to Almaty on Friday.</i></p>
<p>После <i>when, if, before, after, until</i> про будущее — Present Simple: <i>I'll call you when I <b>arrive</b></i> (не will arrive).</p>`,
    examples: [["I'll open the door.", "Я открою дверь."], ["We're going to buy a car.", "Мы собираемся купить машину."], ["She's meeting her boss at 3.", "В 3 у неё встреча с начальником."]],
    ex: [
      { q: "— The phone is ringing. — I ___ answer it.", o: ["'ll", "'m going to"], a: ["'ll"] },
      { q: "Look at that car! It ___ crash!", o: ["will", "is going to"], a: ["is going to"] },
      { q: "I've decided: I ___ learn Spanish.", o: ["will", "am going to"], a: ["am going to"] },
      { q: "I'll text you when I ___ (get) home.", a: ["get"] },
      { q: "We ___ (meet) at the café at six — it's arranged.", a: ["are meeting", "'re meeting"] },
      { q: "I promise I ___ tell anyone.", o: ["won't", "am not going"], a: ["won't"] },
    ],
  },
  {
    id: "present-perfect", level: "A2", title: "Present Perfect",
    text: `<p>Связь прошлого с настоящим: важен <b>результат</b> или <b>опыт</b>, а не когда именно. <i>I <b>have lost</b> my keys</i> (их нет сейчас).</p>
<p>Формула: <b>have / has + V3</b> (3-я форма: done, seen, worked).</p>
<p>Маркеры: <b>ever, never, just, already, yet, so far, recently</b>, а также <b>for</b> (в течение) и <b>since</b> (с момента).</p>
<p><i>already</i> и <i>just</i> — в утверждениях, <i>yet</i> — в конце вопросов и отрицаний: <i>Have you finished <b>yet</b>?</i></p>`,
    examples: [["Have you ever been to London?", "Ты когда-нибудь был в Лондоне?"], ["She has just left.", "Она только что ушла."], ["I've lived here for five years.", "Я живу здесь пять лет."]],
    ex: [
      { q: "I ___ (never / see) the sea.", a: ["have never seen", "'ve never seen"] },
      { q: "She ___ (just / finish) her homework.", a: ["has just finished", "'s just finished"] },
      { q: "Have you done it ___?", o: ["already", "yet", "just"], a: ["yet"] },
      { q: "We have known each other ___ 2019.", o: ["for", "since"], a: ["since"] },
      { q: "He has worked here ___ ten years.", o: ["for", "since"], a: ["for"] },
      { q: "___ you ever eaten sushi?", o: ["Did", "Have", "Has"], a: ["Have"] },
    ],
  },
  {
    id: "frequency", level: "A2", title: "Наречия частоты и порядок слов",
    text: `<p>always (всегда) → usually → often → sometimes → rarely → never (никогда).</p>
<p>Место: <b>перед смысловым глаголом</b>, но <b>после be</b>: <i>I <b>often</b> read. She <b>is always</b> late.</i></p>
<p>Порядок слов в английском строгий: <b>подлежащее + сказуемое + дополнение + место + время</b>: <i>I met Anna in the park yesterday.</i></p>
<p>В английском одно отрицание: <i>I <b>never</b> do anything</i> (не never do nothing).</p>`,
    examples: [["He never drinks coffee.", "Он никогда не пьёт кофе."], ["We are usually at home on Sundays.", "По воскресеньям мы обычно дома."]],
    ex: [
      { q: "Порядок: I / late / am / never", o: ["I am never late", "I never am late"], a: ["I am never late"] },
      { q: "Порядок: she / goes / sometimes / to the gym", o: ["She sometimes goes to the gym", "She goes sometimes to the gym"], a: ["She sometimes goes to the gym"] },
      { q: "I didn't see ___.", o: ["nobody", "anybody"], a: ["anybody"] },
      { q: "Порядок: met / I / him / yesterday / at the station", o: ["I met him at the station yesterday", "I met yesterday him at the station"], a: ["I met him at the station yesterday"] },
    ],
  },
  {
    id: "obligation", level: "A2", title: "must / have to / should",
    text: `<p><b>must</b> — я сам считаю нужным, правила: <i>I must call Mum.</i> <b>mustn't</b> — нельзя, запрещено.</p>
<p><b>have to</b> — обязанность из-за обстоятельств: <i>I have to work on Saturdays.</i> <b>don't have to</b> — не нужно, не обязательно (а не «нельзя»!).</p>
<p><b>should</b> — совет: <i>You should see a doctor.</i></p>
<p>Прошедшее от must и have to — <b>had to</b>.</p>`,
    examples: [["You mustn't smoke here.", "Здесь нельзя курить."], ["You don't have to come.", "Тебе не обязательно приходить."], ["You should sleep more.", "Тебе стоит больше спать."]],
    ex: [
      { q: "It's Sunday, so I ___ get up early. (не нужно)", o: ["mustn't", "don't have to"], a: ["don't have to"] },
      { q: "You ___ touch that — it's dangerous! (нельзя)", o: ["mustn't", "don't have to"], a: ["mustn't"] },
      { q: "Yesterday I ___ stay late at work.", o: ["must", "had to"], a: ["had to"] },
      { q: "You look tired. You ___ go to bed.", o: ["should", "have to"], a: ["should"] },
      { q: "Does she ___ wear a uniform?", o: ["must", "have to", "has to"], a: ["have to"] },
    ],
  },
];
