const names = [];
let rouletteTimer = null;
let isDrawing = false;

const nameInput = document.getElementById("nameInput");
const addButton = document.getElementById("addButton");
const drawButton = document.getElementById("drawButton");
const list = document.getElementById("namelist");
const result = document.getElementById("result");

// 追加ボタンを押したとき
addButton.addEventListener("click", addName);

// 入力欄でEnterキーを押したとき
nameInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addName();
  }
});

// 抽選ボタンを押したとき
drawButton.addEventListener("click", draw);

function addName() {
  if (isDrawing) return;
  const name = nameInput.value.trim();
  if (name === "") {return;}
  if (names.includes(name)) {return;}

  names.push(name);
  displayNames();

  nameInput.value = "";
}

function deleteName(index) {
  if (isDrawing) return;
  names.splice(index, 1);
}

function displayNames() {
  list.innerHTML = "";

  for (let i = 0; i < names.length; i++) {
    const item = document.createElement("li");
    item.className = "name-item";
    item.textContent = names[i];

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", function() {
      deleteName(i);
      displayNames();
    });

    item.appendChild(deleteButton);
    list.appendChild(item);
  }
}

function draw() {
  if (isDrawing) return;

  if (names.length === 0) {
    result.textContent = "候補を追加してください。";
    return;
  }

  isDrawing = true;
  drawButton.disabled = true;

  rouletteTimer = setInterval(function() {
    const index = Math.floor(Math.random() * names.length);
    result.textContent = names[index];
  }, 100);

  setTimeout(function() {
    clearInterval(rouletteTimer);
    rouletteTimer = null;

    const index = Math.floor(Math.random() * names.length);
    const winner = names[index];

    result.textContent = "『" + winner + "』が選ばれました。";

    isDrawing = false;
    drawButton.disabled = false;
  }, 2000);
}