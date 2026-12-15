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