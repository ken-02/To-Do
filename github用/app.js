const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// タスク追加
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");

  // 完了チェックボタン
  const check = document.createElement("input");
  check.type = "checkbox";
  check.addEventListener("change", () => {
    li.style.textDecoration = check.checked ? "line-through" : "none";
  });

  // タスクのテキスト
  const span = document.createElement("span");
  span.textContent = text;

  // 削除ボタン
  const delBtn = document.createElement("button");
  delBtn.textContent = "削除";
  delBtn.addEventListener("click", () => li.remove());

  li.appendChild(check);
  li.appendChild(span);
  li.appendChild(delBtn);
  list.appendChild(li);

  input.value = "";
});

// Enterキーでも追加できるように
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addBtn.click();
});
