# Инструкция: сайт FruitBox через Codex

Сайт делаем за 6 шагов: репозиторий на GitHub, Codex пишет код, Vercel выкладывает сайт, Stripe принимает оплату.

## Шаг 1. Репозиторий на GitHub

1. Зайти на github.com под своим аккаунтом.
2. Нажать **New repository**, назвать, например, `fruit-box`.
3. Выбрать **Private**, поставить галочку **Add a README**, нажать **Create**.
4. Загрузить в репозиторий файлы `AGENTS.md` и `INSTRUCTIONS-RU.md`: **Add file → Upload files → Commit changes**.

Файл `AGENTS.md` Codex читает сам: в нём всё описание сайта на английском.

## Шаг 2. Подключить репозиторий к Codex

1. Открыть **chatgpt.com/codex**.
2. Разрешить доступ к GitHub и выбрать репозиторий `fruit-box`.
3. Создать окружение (environment) для этого репозитория, настройки по умолчанию.

## Шаг 3. Первое задание для Codex

Написать в Codex:

```
Read AGENTS.md and build the first version of the website exactly as described there. Open a pull request.
```

## Шаг 4. Проверить и принять работу

1. Codex предложит **pull request**.
2. Открыть его, посмотреть, нажать **Merge**.

Если что-то не нравится, написать Codex обычными словами, можно по-русски: «сделай кнопки крупнее», «добавь фото коробки на главную».

## Шаг 5. Выложить сайт в интернет

1. Зайти на **vercel.com** через вход с GitHub.
2. **Add New → Project**, выбрать `fruit-box`, нажать **Deploy**.
3. Через пару минут появится ссылка на сайт. Каждый принятый pull request обновляет сайт сам.

## Шаг 6. Оплата через Stripe

1. Зарегистрироваться на **stripe.com** как бизнес, на одну из своих фирм.
2. Взять в Stripe ключи (API keys) и вставить в Vercel: **Settings → Environment Variables**.
3. Пока идёт проверка — тестовый режим Stripe (test mode), деньги не списываются.

**Ключи никогда не вставлять в чат с Codex и не загружать на GitHub.** Они нужны только в настройках Vercel.

## Дальше — по одному заданию

- Add email reminder 5 days after delivery: "Time for a new box?" with a one-click reorder link.
- Add a simple admin page where I see new orders and mark them as shipped.
- Add real product photos from the /public/photos folder.
- Своё имя сайта, например fruitbox.com: купить и подключить в настройках Vercel.

## Важно

- **Без кода проще Shopify:** подписка, сохранённая карта и повтор заказа там готовые, примерно $40–100 в месяц.
- **Сначала лицензия, потом продажи.** Сайт можно делать и проверять в тестовом режиме уже сейчас. Настоящие заказы — после лицензии на фасовку и регистрации в FDA.
- **Без медицинских обещаний** на сайте: только «100% fruit», «no added sugar», «no colors, no preservatives».
