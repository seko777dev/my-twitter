// تبديل الصفحات
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(pageId + '-page').style.display = 'block';
}

// إضافة منشور جديد
function addPost() {
    const text = document.getElementById('post-input').value;
    if(!text) return;

    const feed = document.getElementById('feed');
    const tweet = document.createElement('div');
    tweet.className = 'tweet';
    tweet.innerHTML = `
        <div class="tweet-header">بتر @rare_heart</div>
        <div class="tweet-content">${text}</div>
        <div class="tweet-actions">
            <span>💬 0</span> <span>🔁 0</span> <span>❤️ 0</span>
        </div>
    `;
    feed.prepend(tweet);
    document.getElementById('post-input').value = "";
}

// حفظ الملف الشخصي
function saveProfile() {
    const name = document.getElementById('edit-name').value;
    const username = document.getElementById('edit-username').value;
    alert("تم حفظ التعديلات لـ " + name);
    showPage('home');
}
