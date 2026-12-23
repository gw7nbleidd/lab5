const byId = id => document.getElementById(id);

// Событие click: увеличиваем счётчик избранного.
const favoriteButton = byId('add-favorite');
let favoriteCount = 0;
favoriteButton.addEventListener('click', function () {
    favoriteCount += 1;
    byId('total').textContent = favoriteCount;
});

// Событие input: фильтруем жанры без учёта регистра.
byId('genre-search').addEventListener('input', function () {
    const query = this.value.trim().toLocaleLowerCase('ru');
    let visible = 0;

    byId('genre-list').querySelectorAll('li').forEach((item) => {
        const match = item.textContent.toLocaleLowerCase('ru').includes(query);
        item.hidden = !match;
        visible += Number(match);
    });

    byId('no-genres').hidden = visible > 0;
});

// Создаём карточку книги с помощью DOM.
function createBookCard(title, author, price, imageUrl) {
    const card = document.createElement('article');
    card.className = 'book-card';

    const image = document.createElement('img');
    image.setAttribute('src', imageUrl);
    image.setAttribute('alt', 'Обложка книги «' + title + '»');

    const info = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = title;

    const writer = document.createElement('p');
    writer.textContent = author;

    const cost = document.createElement('strong');
    cost.textContent = price + ' ₽';

    const choose = document.createElement('button');
    choose.type = 'button';
    choose.textContent = 'Выбрать книгу';
    choose.addEventListener('click', function () {
        alert('Книга «' + title + '» добавлена в ваши планы!');
    });

    info.append(heading, writer, cost, choose);
    card.append(image, info);
    return card;
}

byId('book-card').appendChild(
    createBookCard(
        'Маленький принц',
        'Антуан де Сент-Экзюпери',
        590,
        'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=80'
    )
);

// Список чтения: добавление формы и делегирование удаления.
const readingList = byId('reading-list');
const readingEntry = byId('reading-entry');

function updateEmptyMessage() {
    byId('empty-list').hidden = readingList.children.length !== 0;
}

byId('reading-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const title = readingEntry.value.trim();
    if (!title) return;

    const item = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = title;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-book';
    removeButton.textContent = 'Удалить';

    item.append(text, removeButton);
    readingList.append(item);

    this.reset();
    readingEntry.focus();
    updateEmptyMessage();
});

// Один обработчик на весь список вместо обработчика на каждой кнопке.
readingList.addEventListener('click', function (event) {
    const removeButton = event.target.closest('.remove-book');
    if (!removeButton) return;

    removeButton.closest('li').remove();
    updateEmptyMessage();
});
