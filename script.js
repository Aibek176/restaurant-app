// js/script.js

// Предположим, что это список категорий с их short_name
const categories = [
  {name: "Обед", short_name: "L"},
  {name: "Ужин", short_name: "D"},
  {name: "Суши", short_name: "S"},
  {name: "Напитки", short_name: "DR"},
  {name: "Десерты", short_name: "DS"}
];

// Функция для выбора случайной категории
function getRandomCategory() {
  const randomIndex = Math.floor(Math.random() * categories.length);
  return categories[randomIndex].short_name;
}

// Функция для клика по Specials
function loadRandomCategory() {
  const randomCategoryShortName = getRandomCategory();
  $dc.loadMenuItems(randomCategoryShortName);
}
