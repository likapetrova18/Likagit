// Счётчик символов в поле описания ситуации
const situation = document.getElementById("situation");
const charCount = document.getElementById("charCount");

situation.addEventListener("input", function () {
  charCount.textContent = situation.value.length + " / 500";
});

// Выбор темы обращения
const tags = document.querySelectorAll(".tag");

tags.forEach(function (tag) {
  tag.addEventListener("click", function () {
    tags.forEach(function (item) {
      item.classList.remove("active");
    });

    tag.classList.add("active");
  });
});
// Открытие и закрытие информации об организациях
const agencyButtons = document.querySelectorAll(".agency-button");

agencyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const details = button.nextElementSibling;

    details.classList.toggle("open");
  });
});


git add js/script.js
git commit -m "Добавлено раскрытие подробностей в карточках организаций"


// Кнопка поиска помощи
const findHelp = document.getElementById("findHelp");

findHelp.addEventListener("click", function () {
  if (situation.value.trim() === "") {
    alert("Пожалуйста, опишите вашу ситуацию.");
    return;
  }

  document.getElementById("results").scrollIntoView({
    behavior: "smooth"
  });
});

// Кнопка скачивания памятки
const downloadMemo = document.getElementById("downloadMemo");

downloadMemo.addEventListener("click", function () {
  const memo = "Памятка: как защитить персональные данные\n\n" +
    "1. Соберите доказательства: скриншоты сообщений, писем и звонков.\n" +
    "2. Направьте требование компании об удалении данных.\n" +
    "3. Подайте обращение в Роскомнадзор.\n";

  const file = new Blob([memo], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(file);
  link.download = "pamyatka.txt";
  link.click();
});