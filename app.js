"use strict";

const form = document.querySelector("form");
const nameField = document.querySelector("#name");
const commentField = document.querySelector("#comment");
const list = document.querySelector("#list");
let nextNumber = 1;

function validate(field, text, min, max, message) {
  const valid = Array.from(text).length >= min && Array.from(text).length <= max;
  document.querySelector("#" + field.id + "-error").textContent = valid ? "" : message;
  field.setAttribute("aria-invalid", String(!valid));
  return valid;
}

function updateCount() {
  const size = list.childElementCount;
  document.querySelector("#count").textContent = String(size);
  document.querySelector("#empty").hidden = size > 0;
}

function addComment(name, comment) {
  const row = document.createElement("li");
  const byline = document.createElement("div");
  byline.className = "byline";
  const number = document.createElement("span");
  number.className = "number";
  number.textContent = "№ " + nextNumber++;
  const author = document.createElement("strong");
  author.textContent = name;
  byline.append(number, author);

  const body = document.createElement("p");
  body.className = "message";
  body.textContent = comment;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove";
  remove.textContent = "Удалить";
  remove.setAttribute("aria-label", "Удалить комментарий " + number.textContent);
  remove.addEventListener("click", () => {
    row.remove();
    updateCount();
  });
  row.append(byline, body, remove);
  list.prepend(row);
  updateCount();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = nameField.value.trim();
  const comment = commentField.value.trim();
  const nameValid = validate(nameField, name, 2, 30, "Введите имя длиной от 2 до 30 символов.");
  const commentValid = validate(commentField, comment, 1, 200, "Введите комментарий длиной от 1 до 200 символов.");
  if (!nameValid || !commentValid) {
    (nameValid ? commentField : nameField).focus();
    return;
  }
  addComment(name, comment);
  form.reset();
  nameField.focus();
});
