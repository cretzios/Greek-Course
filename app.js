
function speak(text) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "el-GR";
    window.speechSynthesis.speak(utter);
}

function showLesson(id) {
    document.querySelectorAll('.lesson').forEach(lesson => {
        lesson.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
    updateStatus();
}

function markComplete(lessonId) {
    localStorage.setItem(lessonId + '_complete', 'true');
    updateStatus();
}

function updateStatus() {
    let status = '';
    ['lesson1', 'lesson2', 'lesson3'].forEach(id => {
        if(localStorage.getItem(id + '_complete') === 'true') {
            status += '✅ ' + id + ' completed. ';
        }
    });
    document.getElementById('status').innerText = status;
}

function resetProgress() {
    ['lesson1', 'lesson2', 'lesson3'].forEach(id => {
        localStorage.removeItem(id + '_complete');
    });
    updateStatus();
}

window.onload = () => {
    showLesson('lesson1');
};
