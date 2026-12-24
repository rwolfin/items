# Items.css

Лёгкий CSS-фреймворк для адаптивных страниц. Версия 1.0.0, лицензия MIT. В основной минифицированной сборке около 22 КБ без сжатия. Для работы стилей не нужны JavaScript и сборщик.

Откройте [index.html](index.html) в браузере. Там есть интерактивная сетка, переключатель темы, примеры компонентов с копированием кода и два шаблона.

## Подключение

Скопируйте `dist/items.min.css` рядом с HTML-файлом.

```html
<!doctype html>
<html lang="ru" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Первая страница</title>
  <link rel="stylesheet" href="items.min.css">
</head>
<body>
  <main class="container py-30">
    <h1>Портфолио</h1>
    <div class="row gap-20">
      <article class="card card-body col-12 col-md-6 col-lg-4">Проект 1</article>
      <article class="card card-body col-12 col-md-6 col-lg-4">Проект 2</article>
      <article class="card card-body col-12 col-md-6 col-lg-4">Проект 3</article>
    </div>
  </main>
</body>
</html>
```

Для установки локального архива выполните `npm install ./items.css-1.0.0.tgz` из каталога, куда вы скопировали архив. В проекте со сборщиком подключите `import "items.css/dist/items.min.css"`. Для прежней сетки используйте `import "items.css/css/items.css"`. Подключайте одну сборку за раз.

## Выбор сетки

| Файл | Контейнер | Колонки | Ширина |
|---|---|---|---|
| dist/items.css | .row или .grid | .col-6 | 6 из 12 |
| Обе сборки | .grid.grid-16 | .col-16-8 | 8 из 16 |
| Обе сборки | .grid | .col-4 | 4 из 12 |
| Обе сборки | .flex | .col-flex-6 | 6 из 12 |
| css/items.css | .row | .col-8 | 8 из 16 от 768 px |

Минифицированные варианты работают так же. Новая сетка использует CSS Grid. Вложите колонки непосредственно в контейнер. Элемент без указанной ширины занимает всю строку. Промежутки включены в расчёт ширины.

| Префикс | Минимальная ширина окна | Пример на 12 колонок | Пример на 16 колонок |
|---|---:|---|---|
| без префикса | 0 | .col-12 | .col-16-16 |
| sm | 576 px | .col-sm-6 | .col-16-sm-8 |
| md | 768 px | .col-md-4 | .col-16-md-4 |
| lg | 992 px | .col-lg-3 | .col-16-lg-4 |
| xl | 1200 px | .col-xl-2 | .col-16-xl-2 |

В узких контейнерах горизонтальный промежуток ограничен 6% ширины для 12 колонок и 4,5% для 16. Вертикальный интервал не меняется.

### Переход со старых версий

- Для сохранения старых пропорций оставьте подключение `css/items.css`. Классы `.row > .col-1` … `.col-16` работают с 768 px, `.col-lg-1` … `.col-lg-16` с 992 px. На узких экранах колонка занимает строку целиком. Новые сетки доступны через `.grid`.
- Для перехода на основную сборку замените старую разметку `.row` на `.grid.grid-16`, `.col-8` на `.col-16-md-8`, `.col-lg-4` на `.col-16-lg-4`. Уберите старые компенсационные отступы. Теперь сетка использует gap.
- Шапка `.menu` занимает место в потоке и прилипает к верхней границе. Удалите прежний отступ под фиксированной шапкой. Если в разметке остался пустой бургер, ссылки на телефоне будут видны. Для сворачивания используйте пример из раздела «Навигация» в index.html.
- Сохранены `.btn-all`, `.btn-green`, `.btn-read`. Новые имена — `.btn-primary`, `.btn-success`, `.btn-danger`. Все варианты, включая `.btn-red`, выглядят одинаково. Для новой кнопки достаточно класса `.btn`.
- Шрифт наследуется от body. Глобальные стили конкретных секций сайта удалены. Перенесите индивидуальные правила в собственный CSS после библиотеки.

## Справочник

В названиях классов ниже опущена начальная точка.

| Назначение | Классы |
|---|---|
| Flexbox | flex, flex-column, flex-row, flex-wrap, flex-1, col-flex-1 … col-flex-12 |
| Выравнивание | items-start, items-center, items-end, items-stretch |
| Расположение | justify-start, justify-center, justify-end, justify-between, justify-around |
| Видимость | block, inline-block, hidden, sr-only |
| Текст | lead, text-sm, text-lg, text-center, text-left, text-right, text-bold, text-muted, text-primary |
| Размеры | w-50, w-100, h-100 |
| Оформление | border, item, rounded, rounded-full, shadow-sm, shadow, shadow-lg |
| Положение | relative, absolute, fixed, sticky |
| Кнопки | btn, btn-sm, btn-lg. Старые классы работают с тем же серым градиентом |
| Карточки | card, card-header, card-img, card-body, card-title, card-footer |
| Поля | field, label, input, select, textarea, check, help, input-group |
| Навигация | menu, navbar, nav-desktop, nav-mobile, item-logo, item-burger, item-menu, item-list, item-link |
| Статусы | alert, badge и варианты с суффиксами -success, -warning, -danger. Для загрузки spinner |
| Остальное | table-wrap, table, table-toolbar, table-footer, cell-action, table-action, pagination, accordion, tooltip, modal |

Отступы задаются в пикселях от 0 до 100 с шагом 5. Примеры — `gap-55`, `p-20`, `mt-10`, `mx-auto`. Префиксы `m` и `p` задают внешние и внутренние отступы. Суффиксы `x` и `y` задают оси, `t`, `r`, `b`, `l` — верх, право, низ и лево. Для автоматических отступов используйте `mx-auto`, `my-auto`, `m-auto`.

Для двух равных блоков с промежутком используйте следующий пример.

```html
<div class="flex gap-20">
  <div class="col-flex-6">Левая часть</div>
  <div class="col-flex-6">Правая часть</div>
</div>
```

## Темы и доступность

Укажите `data-theme="dark"` на корневом элементе html. По умолчанию используется светлая тема. Переменные можно переопределить после подключения библиотеки.

```css
:root {
  --surface: #F6F8FA;
  --button-top: #fff;
  --button-bottom: #e3e3e3;
  --container-max-width: 1200px;
  --container-padding: 24px;
  --grid-gap-default: 20px;
  --radius: 4px;
}
[data-theme="dark"] {
  --bg: #1c1c1c;
  --text: #eee;
}
```

В основе оформления белый фон, светло-серые панели и тонкие границы. Важность действия передавайте подписью. Пример таблицы игроков в index.html работает в памяти браузера до перезагрузки. Поиск, изменение строк и перелистывание реализованы в docs/players.js.

Доступны также переменные `--surface`, `--muted`, `--accent`, `--border`, `--danger`, `--warning`, `--success`. Старые переменные `--color-background`, `--color-text`, `--border-color`, `--menu-padding` поддерживаются.

Меню и аккордеон построены на details и summary. Для показа модального dialog в примере вызывается showModal(). В документации JavaScript отвечает за интерактивные примеры, сохранение темы и копирование. В стилях учтены клавиатурный фокус и prefers-reduced-motion. Сохраняйте доступные подписи полей и кнопок, указывайте состояние ошибок текстом.

## Шаблоны

- [Лендинг студии](examples/landing.html) с меню и адаптивными карточками. Перед использованием замените демонстрационный адрес электронной почты.
- [Панель проектов](examples/dashboard.html) с фильтрацией и локальным сохранением данных в браузере.
- [ZIP с двумя примерами и CSS](docs/items-starter.zip). Распакуйте архив с сохранением структуры каталогов.

## Структура проекта

```css
items/
├── assets/
│   └── logo.svg
├── src/
│   ├── base.css
│   ├── variables.css
│   ├── grid.css
│   ├── flex.css
│   ├── spacing.css
│   ├── typography.css
│   ├── buttons.css
│   ├── forms.css
│   ├── cards.css
│   ├── navbar.css
│   ├── utilities.css
│   └── themes.css
├── dist/
│   ├── items.css
│   └── items.min.css
├── docs/
├── examples/
├── index.html
├── README.md
├── CHANGELOG.md
├── LICENSE
└── package.json
```

## Разработка

Исходники находятся в `src/`. Меняйте их и генераторы в `scripts/build.mjs`, затем пересоберите файлы. Сборка требует Node.js 20 или новее. Для проверки в браузере нужны Playwright и Chrome.

```sh
node scripts/build.mjs
node --test tests/build.test.mjs
npm install
npm run test:browser
npm pack
```

Для Edge задайте переменную окружения `ITEMS_BROWSER=msedge`. После изменения шаблонов или стилей обновите ZIP командой `tar.exe -a -cf docs/items-starter.zip dist/items.min.css examples/landing.html examples/dashboard.html LICENSE` в Windows. В среде с zip используйте `zip docs/items-starter.zip dist/items.min.css examples/landing.html examples/dashboard.html LICENSE`.

Сборка создаёт обычные и минифицированные стили, а также `docs/download.js` для локального скачивания CSS. Библиотека не требует серверной части. Список изменений — [CHANGELOG.md](CHANGELOG.md). Лицензия — [MIT](LICENSE).
