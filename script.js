// 以下程式碼片段用於設定通知中欲顯示的內容

function notifyUser(task, name) {
    if (Notification.permission == "granted") {
        new Notification("Reminder", { body: `Time for ${task} at ${time}` })
    }
}

// 以細程式碼片段用於設定何時跳出通知（即時間計算）

function scheduleReminder(task, time) {
    const now = new Date();  //new 才不會導致 date 變成字串
    const reminderTime = new Date(time);
    const delay = reminderTime - now;

    if (delay > 0) {
        setTimeout(() => notifyUser(task, time), delay)
    }
}


function addTodo() {
    const input = document.getElementById('todo-input');
    const timeInput = document.getElementById('todo-time');
    const newTodoText = input.value.trim();
    const reminderTime = timeInput.value;

    if (newTodoText !== '') {
        const li = document.createElement('li');
        li.className = 'todo-item';

        const textSpan = document.createElement('span');
        textSpan.textContent = newTodoText;

        const timeSpan = document.createElement('span');
        timeSpan.textContent = reminderTime ? `提醒日期與時間: ${new Date(reminderTime).toDateString()}` : "沒有設定提醒時間";


        li.appendChild(textSpan);
        li.appendChild(timeSpan);

        li.onclick = function() {
            this.classList.toggle('completed');
            // classList.toggle 如不存在新增、存在則移除 
        }

        li.ondblclick = function() {
            this.remove();
        }

        // 設定好一條提醒之後，需要把
        document.getElementById('todo-list').appendChild(li);
        input.value = '';
        timeInput.value = '';

        // 若提醒時間存在，則表示要啟動 scheduleReminder

        if (reminderTime) {
            scheduleReminder(newTodoText, reminderTime);
        }

    }
}