let appData = JSON.parse(localStorage.getItem('fireBrigadeData')) || {
    members: [],
    items: [],
    logs: [],
    expenses: [],
    customPhones: []
};

let currentImageData = null;
let currentVideoData = null;

function startLoading() {
    const fireTruck = document.getElementById('fireTruck');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const loadingScreen = document.getElementById('loadingScreen');
    const appContent = document.getElementById('appContent');
    
    let count = 0;
    const duration = 5000; 
    const intervalTime = 50; 
    const totalSteps = duration / intervalTime;
    let truckPosition = 0;
    
    const timer = setInterval(() => {
        count++;
        let percentage = Math.floor((count / totalSteps) * 100);
        
        if (percentage >= 100) {
            percentage = 100;
            clearInterval(timer);
            
            loadingScreen.style.transition = "opacity 0.5s ease";
            loadingScreen.style.opacity = 0;
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                appContent.style.display = 'block';
            }, 500);
        }
        
        progressText.innerText = `Loading ${percentage}%`;
        progressBar.style.width = `${percentage}%`;
        
        truckPosition = (percentage * 3) % 120; 
        if(truckPosition > 105) {
            fireTruck.style.left = `-50px`;
        } else {
            fireTruck.style.left = `calc(${truckPosition}% - 40px)`;
        }
        
    }, intervalTime);
}

function setDefaultDate() {
    const dateInput = document.getElementById('expenseDate');
    if(dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.value = `${yyyy}-${mm}-${dd}`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    startLoading();
    renderMembers();
    renderItems();
    renderLogs();
    renderExpenses();
    renderPhones();
    setDefaultDate();

    // 📷 ဓာတ်ပုံရွေးချယ်တင်သွင်းခြင်း
    const imageInput = document.getElementById('logImage');
    if(imageInput) {
        imageInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    currentImageData = e.target.result;
                    document.getElementById('imagePreview').src = currentImageData;
                    document.getElementById('imagePreviewContainer').style.display = 'block';
                    currentVideoData = null;
                    document.getElementById('videoPreviewContainer').style.display = 'none';
                }
                reader.readAsDataURL(file);
            }
        });
    }

    // 📹 ဗီဒီယိုရွေးချယ်တင်သွင်းခြင်း
    const videoInput = document.getElementById('logVideo');
    if(videoInput) {
        videoInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                if (file.size > 5 * 1024 * 1024) {
                    alert("⚠️ ဗီဒီယိုဖိုင်က အလွန်ကြီးမားနေပါသည်။ ကျေးဇူးပြု၍ 5MB ထက်ငယ်သော ဗီဒီယိုတိုလေးများကိုသာ ရွေးချယ်တင်ပေးပါရန်။");
                    this.value = '';
                    return;
                }

                const reader = new FileReader();
                reader.onload = function(e) {
                    currentVideoData = e.target.result;
                    const videoPreview = document.getElementById('videoPreview');
                    videoPreview.src = currentVideoData;
                    document.getElementById('videoPreviewContainer').style.display = 'block';
                    currentImageData = null;
                    document.getElementById('imagePreviewContainer').style.display = 'none';
                }
                reader.readAsDataURL(file);
            }
        });
    }
});

function saveData() {
    localStorage.setItem('fireBrigadeData', JSON.stringify(appData));
}

function openPage(pageId) {
    const mainMenu = document.getElementById('mainMenu');
    const targetPage = document.getElementById(pageId);
    mainMenu.classList.add('hidden');
    setTimeout(() => {
        mainMenu.style.display = 'none';
        targetPage.style.display = 'block';
        setTimeout(() => {
            targetPage.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 50);
    }, 400);
}

function goBack() {
    const mainMenu = document.getElementById('mainMenu');
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => { page.classList.remove('active'); });
    setTimeout(() => {
        pages.forEach(page => { page.style.display = 'none'; });
        mainMenu.style.display = 'grid';
        setTimeout(() => { mainMenu.classList.remove('hidden'); }, 50);
    }, 400);
}

// --- 1. Members ---
function renderMembers() {
    const list = document.getElementById('memberList');
    list.innerHTML = '';
    appData.members.forEach((m, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<span><strong>${m.name}</strong> <span class="badge">${m.role}</span></span>`;
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn'; delBtn.innerText = 'ဖျက်';
        delBtn.onclick = () => { appData.members.splice(index, 1); saveData(); renderMembers(); };
        li.appendChild(delBtn); list.appendChild(li);
    });
}

function addMember() {
    const name = document.getElementById('memberName').value.trim();
    const role = document.getElementById('memberRole').value.trim() || 'ရဲဘော်';
    if(!name) return;
    appData.members.push({ name, role });
    saveData(); renderMembers();
    document.getElementById('memberName').value = '';
    document.getElementById('memberRole').value = '';
}

// --- 2. Items ---
function renderItems() {
    const list = document.getElementById('itemList');
    list.innerHTML = '';
    appData.items.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<span><strong>${item.name}</strong> - <span class="badge" style="color:#ff9f0a;">${item.qty} ခု</span></span>`;
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn'; delBtn.innerText = 'ဖျက်';
        delBtn.onclick = () => { appData.items.splice(index, 1); saveData(); renderItems(); };
        li.appendChild(delBtn); list.appendChild(li);
    });
}

function addItem() {
    const name = document.getElementById('itemName').value.trim();
    const qty = document.getElementById('itemQty').value.trim();
    if(!name || !qty) return;
    appData.items.push({ name, qty });
    saveData(); renderItems();
    document.getElementById('itemName').value = '';
    document.getElementById('itemQty').value = '';
}

// --- 3. Logs ---
function renderLogs() {
    const list = document.getElementById('logList');
    list.innerHTML = '';
    appData.logs.forEach((log, index) => {
        const li = document.createElement('li');
        let mediaHtml = '';
        let downloadBtnHtml = '';
        
        if (log.image) {
            mediaHtml = `<img src="${log.image}" class="log-img">`;
            downloadBtnHtml = `<a href="${log.image}" download="စစ်ပင်မီးသတ်_ဓာတ်ပုံ_${index}.jpg" class="download-btn">📥 ပုံဒေါင်းရန်</a>`;
        } 
        else if (log.video) {
            mediaHtml = `<video src="${log.video}" controls class="log-video"></video>`;
            downloadBtnHtml = `<a href="${log.video}" download="စစ်ပင်မီးသတ်_ဗီဒီယို_${index}.mp4" class="download-btn">📥 ဗီဒီယိုဒေါင်းရန်</a>`;
        }

        li.innerHTML = `
            <div class="log-item-header">
                <div><strong style="font-size:1.05rem;">${log.activity}</strong><br><small style="color:#aaa;">🕒 ${log.time}</small></div>
            </div>
            ${mediaHtml}
            <div class="list-item-actions">
                ${downloadBtnHtml}
                <button class="delete-btn" onclick="deleteLog(${index})">ဖျက်မည်</button>
            </div>
        `;
        list.appendChild(li);
    });
}

function addLog() {
    const activity = document.getElementById('logActivity').value.trim();
    if(!activity) {
        alert("အကြောင်းအရာ ဖြည့်စွက်ပါရန်");
        return;
    }
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes()} | ${now.getDate()}-${now.getMonth()+1}-${now.getFullYear()}`;

    appData.logs.push({ 
        activity: activity, 
        time: timeStr, 
        image: currentImageData, 
        video: currentVideoData 
    });
    
    saveData(); 
    renderLogs(); 
    clearLogForm();
}

function deleteLog(index) { appData.logs.splice(index, 1); saveData(); renderLogs(); }

function clearLogForm() {
    document.getElementById('logActivity').value = '';
    document.getElementById('logImage').value = '';
    document.getElementById('logVideo').value = '';
    document.getElementById('imagePreviewContainer').style.display = 'none';
    document.getElementById('videoPreviewContainer').style.display = 'none';
    currentImageData = null;
    currentVideoData = null;
}

// --- 4. Expenses ---
function renderExpenses() {
    const list = document.getElementById('expenseList');
    list.innerHTML = '';
    let total = 0;
    appData.expenses.forEach((exp, index) => {
        total += exp.amount;
        const li = document.createElement('li');
        const dateStr = exp.date ? exp.date : 'ရက်စွဲမရှိ';
        li.innerHTML = `
            <div>
                <strong>${exp.title}</strong> - <span style="color:#30d158; font-weight:bold;">${exp.amount.toLocaleString()} ကျပ်</span>
                <br><span class="date-badge">📅 ${dateStr}</span>
            </div>
        `;
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn'; delBtn.innerText = 'ဖျက်';
        delBtn.onclick = () => { appData.expenses.splice(index, 1); saveData(); renderExpenses(); };
        li.appendChild(delBtn); list.appendChild(li);
    });
    document.getElementById('totalExpense').innerText = total.toLocaleString();
}

function addExpense() {
    const title = document.getElementById('expenseTitle').value.trim();
    const amount = parseInt(document.getElementById('expenseAmount').value.trim());
    const date = document.getElementById('expenseDate').value;
    if(!title || isNaN(amount) || !date) {
        alert("အကြောင်းအရာ၊ ကျပ်ငွေ နှင့် ရက်စွဲကို အပြည့်အစုံ ဖြည့်စွက်ပါရန်");
        return;
    }
    appData.expenses.push({ title, amount, date });
    saveData(); renderExpenses();
    document.getElementById('expenseTitle').value = '';
    document.getElementById('expenseAmount').value = '';
    setDefaultDate();
}

// --- 5. Emergency Phones ---
function renderPhones() {
    const list = document.getElementById('phoneList');
    list.innerHTML = `
        <li class="chief-phone-item">
            <div><strong style="font-size:1.1rem;">ဦးသောင်းထွန်း</strong><br><span style="color:#0a84ff; font-weight:bold; font-size:0.95rem;">09442075902</span></div>
            <a href="tel:09442075902" class="call-btn">📞 ခေါ်မည်</a>
        </li>
        <li class="chief-phone-item">
            <div><strong style="font-size:1.1rem;">ဦးကျော်သူစိုး</strong><br><span style="color:#0a84ff; font-weight:bold; font-size:0.95rem;">09454007155</span></div>
            <a href="tel:09454007155" class="call-btn">📞 ခေါ်မည်</a>
        </li>
        <li class="chief-phone-item">
            <div><strong style="font-size:1.1rem;">ဦးနေမင်းထက်</strong><br><span style="color:#0a84ff; font-weight:bold; font-size:0.95rem;">09942710408</span></div>
            <a href="tel:09942710408" class="call-btn">📞 ခေါ်မည်</a>
        </li>
        <li class="chief-phone-item">
            <div><strong style="font-size:1.1rem;">ကိုရဲမြင့်အောင်</strong><br><span style="color:#0a84ff; font-weight:bold; font-size:0.95rem;">09952399503</span></div>
            <a href="tel:09952399503" class="call-btn">📞 ခေါ်မည်</a>
        </li>
    `;
    appData.customPhones.forEach((p, index) => {
        const li = document.createElement('li');
        li.className = 'chief-phone-item';
        li.style.background = 'rgba(255,255,255,0.04)';
        li.style.borderColor = 'rgba(255,255,255,0.1)';
        li.innerHTML = `
            <div><strong>${p.title}</strong><br><span style="color:#30d158; font-weight:bold; font-size:0.95rem;">${p.number}</span></div>
            <div class="phone-actions">
                <a href="tel:${p.number}" class="call-btn">📞</a>
                <button class="delete-btn" onclick="appData.customPhones.splice(${index}, 1); saveData(); renderPhones();">ဖျက်</button>
            </div>
        `;
        list.appendChild(li);
    });
}

function addPhone() {
    const title = document.getElementById('phoneTitle').value.trim();
    const number = document.getElementById('phoneNumber').value.trim().replace(/\s+/g, '');
    if(!title || !number) return;
    appData.customPhones.push({ title, number });
    saveData(); renderPhones();
    document.getElementById('phoneTitle').value = '';
    document.getElementById('phoneNumber').value = '';
}
