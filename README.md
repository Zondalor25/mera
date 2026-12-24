# Мера

Дневник питания и тренировок. Один HTML-файл, без сервера и регистрации. Записи хранятся только в браузере пользователя.

## Где хранятся записи

Без входа дневник остаётся только в браузере телефона. После входа он сохраняется в закрытой базе Supabase, у каждого пользователя своя запись, доступ проверяет сервер. Ключ в коде публичный, без входа он ничего не открывает. Фото прогресса и снимки этикеток никуда не отправляются.

## Источники и лицензии

- Состав продуктов: USDA FoodData Central, SR Legacy (общественное достояние).
- Готовые блюда: расчёт из сырых продуктов, потеря веса при готовке по таблице FSANZ (Weight change factors). Цифры примерные.
- Продукты Оренбургской области (74 позиции): КБЖУ по открытым таблицам [«7 печей»](https://health-diet.ru/base_of_food/food_306066/) и [«Желен»](https://health-diet.ru/base_of_food/food_122267/), по проверкам Роскачества ([хлеб](https://rskrf.ru/goods/khleb-pshenichnyy-kishinevskiy-7-pechey/), [молоко](https://rskrf.ru/goods/moloko-pitevoe-ultrapasterizovannoe-massovaya-dolya-zhira-3-2-letniy-lug/)), tablicakalorijnosti.ru и карточкам магазинов. Часть молочных продуктов «Летний луг» посчитана по жирности, в карточке это указано.
- Распознавание текста на фото (папка `ocr`): модели [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) PP-OCRv5 (поиск строк и чтение, восточнославянские языки), Apache License 2.0, в формате ONNX из проекта [RapidOCR](https://github.com/RapidAI/RapidOCR), Apache License 2.0; движок [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.18.0, MIT License. Модели не изменялись. Снимок обрабатывается на устройстве и никуда не отправляется.
- Товары с марками (`brands.js`), обычные магазинные продукты и поиск по штрихкоду: [Open Food Facts](https://world.openfoodfacts.org), © участники Open Food Facts. База `brands.js` это очищенная выборка из официальной выгрузки (страны Россия, Беларусь, Казахстан), она распространяется на условиях [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/), содержимое на условиях [Database Contents License](https://opendatacommons.org/licenses/dbcl/1-0/). Что изменено: оставлены название, марка, КБЖУ, клетчатка, сахар, насыщенные жиры, натрий и вес; недостающие калории досчитаны по БЖУ; записи с несходящимися значениями и повторы убраны.
- Распознавание штрихкода: ZXing for JS, Apache License 2.0.
- Рисунки упражнений (папка `ex`): [Everkinetic](https://github.com/everkinetic/data), автор проекта Greg Priday, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Изменения: SVG переведены в WebP, белая заливка убрана, начало и конец движения собраны в один файл, несколько поз собраны из разных рисунков. Изменённые рисунки распространяются на тех же условиях, CC BY-SA 4.0.
- Карта мышц: [body-muscles](https://github.com/vulovix/body-muscles), Apache License 2.0. Изменения: зоны размечены заново, контуры упрощены.
- Уровни работы мышц: оценка по опубликованным исследованиям ЭМГ, ссылки есть в карточках упражнений.
- Шрифт Golos Text: SIL Open Font License 1.1.

Приложение не заменяет консультацию врача.
