# English B2 — словарь и тренажёр

Веб-приложение для iPhone: открыть в Safari → «Поделиться» → «На экран Домой». Работает без интернета.

- **Словарь**: 7 800 слов A1–B2 с переводами, транскрипцией русскими буквами, формами, однокоренными словами и примерами; ещё 54 тыс. английских статей для поиска. Поиск по-английски, по-русски и по форме слова (went → go).
- **Учить**: интервальные повторения, карточки или письмо, «Я знаю это слово», свои слова.
- **Упражнения**: неправильные формы и словообразование.
- **Грамматика**: 32 темы A1–B2 с упражнениями.

Прогресс хранится только на телефоне (localStorage); копию можно сохранить на вкладке «Прогресс».

## Сборка данных

```bash
mkdir -p raw
curl -L -o raw/cefrj.csv https://raw.githubusercontent.com/openlanguageprofiles/olp-en-cefrj/master/cefrj-vocabulary-profile-1.5.csv
curl -L -o raw/ruwikt.jsonl.gz https://kaikki.org/ruwiktionary/raw-wiktextract-data.jsonl.gz
curl -L -o raw/cmudict.dict https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict
gzcat raw/ruwikt.jsonl.gz | grep '"lang_code": "en"' > raw/en.jsonl
gzcat raw/ruwikt.jsonl.gz | python3 -I tools/extract_ru_to_en.py raw/ru2en.json
python3 -I tools/build_data.py raw/cefrj.csv raw/en.jsonl raw/ru2en.json raw/cmudict.dict docs/data
```

При изменении файлов в `docs/` увеличьте `VERSION` в `docs/sw.js`, чтобы телефон подхватил обновление.

## Источники и лицензии

- Список слов: CEFR-J Vocabulary Profile 1.5, Tono Laboratory, TUFS.
- Переводы, транскрипции, примеры, однокоренные слова: Русский Викисловарь через kaikki.org (wiktextract), CC BY-SA 4.0. Файлы `docs/data/*.json` распространяются на тех же условиях.
- Дополнительные транскрипции: CMU Pronouncing Dictionary (BSD).
- Тексты грамматики написаны для этого приложения.
