
// 今日の日付を取得
const today = new Date();

const todayString =
  today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

// 日付を画面に表示
document.getElementById("today").textContent =
  today.getFullYear() + "年" +
  (today.getMonth() + 1) + "月" +
  today.getDate() + "日";

// 絵文字と気分のデータ
const moodEmojis = {
  "最高！": "🥰",
  "楽しい！": "😆",
  "普通": "😊",
  "悲しい": "🥲",
  "疲れた": "😴",
  "イライラ": "😡"
};

// 保存された記録を取得
let records = JSON.parse(
  localStorage.getItem("moodRecords")
) || [];

// 選択中の気分
let selectedMood = "";

// 絵文字を選択する処理
const emojiButtons = document.querySelectorAll(".emoji");

emojiButtons.forEach(button => {

  button.addEventListener("click", () => {

    // 選択状態をリセット
    emojiButtons.forEach(btn => {
      btn.classList.remove("selected");
    });

    // 選択したボタンに色をつける
    button.classList.add("selected");

    selectedMood = button.dataset.mood;

    document.getElementById("selected-mood").textContent =
      moodEmojis[selectedMood] + " " + selectedMood;

  });

});

// 記録を保存する処理
document.getElementById("save-btn").addEventListener("click", () => {

  const comment = document.getElementById("comment").value;

  // 気分が選ばれていない場合
  if (selectedMood === "") {
    alert("今日の気分を選んでね！");
    return;
  }

  // 今日の記録があるか確認
  const existingIndex = records.findIndex(
    record => record.date === todayString
  );

  const newRecord = {
    date: todayString,
    mood: selectedMood,
    emoji: moodEmojis[selectedMood],
    comment: comment
  };

  // 同じ日付なら上書き
  if (existingIndex !== -1) {
    records[existingIndex] = newRecord;
  } else {
    records.push(newRecord);
  }

  // 保存
  localStorage.setItem("moodRecords", JSON.stringify(records));

  document.getElementById("message").textContent =
    "今日の気分を記録したよ！";

  // 画面を更新
  displayHistory();
  createCalendar();
});

// 記録一覧を表示する処理
function displayHistory() {

  const historyList = document.getElementById("history-list");

  historyList.innerHTML = "";

  // 新しい順に表示
  const sortedRecords = [...records].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  if (sortedRecords.length === 0) {
    historyList.textContent = "まだ記録がありません ";
    return;
  }

  sortedRecords.forEach(record => {

    const item = document.createElement("div");
    item.className = "history-item";

    const title = document.createElement("h3");
    title.textContent =
      record.date + " " + record.emoji + " " + record.mood;

    const comment = document.createElement("p");
    comment.textContent = record.comment || "コメントなし";

    item.appendChild(title);
    item.appendChild(comment);

    historyList.appendChild(item);

  });

}

// カレンダーの年月
let calendarDate = new Date();

// カレンダーを作成する処理
function createCalendar() {

  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const calendar = document.getElementById("calendar");

  document.getElementById("calendar-title").textContent =
    year + "年 " + (month + 1) + "月";

  calendar.innerHTML = "";

  // 曜日を表示
  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

  weekdays.forEach(day => {

    const div = document.createElement("div");

    div.className = "weekday";
    div.textContent = day;

    calendar.appendChild(div);

  });

  // 月初までの空白
  for (let i = 0; i < firstDay; i++) {

    const empty = document.createElement("div");
    empty.className = "empty-day";

    calendar.appendChild(empty);

  }

  // 日付を表示
  for (let day = 1; day <= lastDate; day++) {

    const dateString =
      year + "-" +
      String(month + 1).padStart(2, "0") + "-" +
      String(day).padStart(2, "0");

    const record = records.find(
      r => r.date === dateString
    );

    const button = document.createElement("button");

    button.className = "calendar-day";

    // 今日の日付を強調
    if (dateString === todayString) {
      button.classList.add("today");
    }

    const dateNumber = document.createElement("span");
    dateNumber.textContent = day;

    button.appendChild(dateNumber);

    // 記録がある日は絵文字を表示
    if (record) {

      const emoji = document.createElement("span");

      emoji.className = "mood-emoji";
      emoji.textContent = record.emoji;

      button.appendChild(emoji);

    }

    // 日付をクリックしたときの処理
    button.addEventListener("click", () => {

      showCalendarDetail(dateString);

    });

    calendar.appendChild(button);

  }

}

// カレンダーの日付をクリックしたとき
function showCalendarDetail(dateString) {

  const detail = document.getElementById("calendar-detail");

  const record = records.find(
    r => r.date === dateString
  );

  detail.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = "♡ " + dateString + " の記録";

  detail.appendChild(title);

  if (record) {

    const mood = document.createElement("p");
    mood.textContent =
      record.emoji + " 気分：" + record.mood;

    const comment = document.createElement("p");
    comment.textContent =
      "コメント：" + (record.comment || "なし");

    detail.appendChild(mood);
    detail.appendChild(comment);

  } else {

    const message = document.createElement("p");
    message.textContent = "この日の記録はまだないよ ";

    detail.appendChild(message);

  }

}

// 前の月
document.getElementById("prev-month").addEventListener("click", () => {

  calendarDate.setMonth(calendarDate.getMonth() - 1);

  createCalendar();

});

// 次の月
document.getElementById("next-month").addEventListener("click", () => {

  calendarDate.setMonth(calendarDate.getMonth() + 1);

  createCalendar();

});

// 最初に画面を表示
displayHistory();
createCalendar();
