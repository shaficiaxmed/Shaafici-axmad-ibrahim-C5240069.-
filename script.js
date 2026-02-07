
let state = {
    points: 0,
    tasks: [],
    unlockedMilestones: [], 
    levels: [20, 50, 75, 95, 120]
};
           



const styleUI = () => {
    const header = document.getElementById("header");
    header.style.cssText = "background: #2c3e50; color: white; padding: 20px; text-align: center; border-bottom: 5px solid #27ae60;";
    
    const nav = document.getElementById("navbar");
    nav.style.cssText = "background: #34495e; display: flex; justify-content: center; padding: 10px;";
    
    const footer = document.getElementById("footer");
    footer.style.cssText = "background: #2c3e50; color: white; text-align: center; padding: 15px; position: fixed; bottom: 0; width: 100%; font-size: 14px;";
};



function init() {
    styleUI();
    document.getElementById("header").innerHTML = `<h1>Task Manager with Gamification</h1>`;
    document.getElementById("navbar").innerHTML = `
        <button onclick="renderPage('home')" style="background:none; border:none; color:white; margin:0 15px; cursor:pointer; font-weight:bold;">HOME</button>
        <button onclick="renderPage('services')" style="background:none; border:none; color:white; margin:0 15px; cursor:pointer; font-weight:bold;">SERVICES</button>
        <button onclick="renderPage('about')" style="background:none; border:none; color:white; margin:0 15px; cursor:pointer; font-weight:bold;">ABOUT</button>
    `;
    document.getElementById("footer").innerHTML = `Developed by Shaafici Axmed | ID: C5240069 | CM241`;
    renderPage('home');
}


function renderPage(page) {
    const content = document.getElementById("main-content");
    content.innerHTML = "";
    const container = document.createElement("div");
    container.style.padding = "30px 10%; padding-bottom: 80px;";

    if (page === 'home') {
        container.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px;">
                <div class="stat-card"><h3>Points</h3><p id="points-display" style="font-size:30px; color:#27ae60; font-weight:bold;">${state.points}</p></div>
                <div class="stat-card"><h3>Rank</h3><p id="rank-display" style="font-size:22px; font-weight:bold;">${getRank()}</p></div>
                <div class="stat-card"><h3>Rewards</h3><div id="rewards-display" style="font-size:25px;">${getRewardIcons()}</div></div>
            </div>

            <div style="background:white; padding:25px; border-radius:15px; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">
                <input type="text" id="task-in" placeholder="Qor hawsha cusub..." style="width:75%; padding:12px; border-radius:8px; border:1px solid #ddd;">
                <button onclick="addTask()" style="width:20%; padding:12px; border-radius:8px; background:#27ae60; color:white; border:none; cursor:pointer; font-weight:bold;">Add Task</button>
            </div>
            <div id="task-list" style="margin-top:20px;"></div>
        `;
        content.appendChild(container);
        renderTasks();
    } else if (page === 'services') {
        container.innerHTML = `
            <div style="background:white; padding:40px; border-radius:20px; line-height:1.6;">
                <h2 style="color:#2c3e50; text-align:center;">Our Professional Services</h2>
                <hr>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px; margin-top:20px;">
                    <div style="padding:15px; border:1px solid #eee;"><h3>✅ Task Management</h3><p>Waxaan kuu fududeynaa inaad nidaamiso hawlahaaga maalinlaha ah.</p></div>
                    <div style="padding:15px; border:1px solid #eee;"><h3>📈 Progress Tracking</h3><p>La soco horumarkaaga adigoo isticmaalaya dhibco iyo darajooyin.</p></div>
                    <div style="padding:15px; border:1px solid #eee;"><h3>🎁 Automated Rewards</h3><p>Hel abaalmarino (Stars) mar kasta oo aad gaarto dhibco cayiman.</p></div>
                    <div style="padding:15px; border:1px solid #eee;"><h3>⚖️ Smart Balancing</h3><p>Nidaamkayagu wuxuu si otomaatig ah u maareeyaa dhibcaha lagu daro iyo kuwa laga jaro.</p></div>
                </div>
            </div>`;
        content.appendChild(container);
    } else if (page === 'about') {
    container.innerHTML = `
        <div style="background:white; padding:60px 40px; border-radius:20px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.1); width: 100%; min-height: 350px; display: flex; flex-direction: column; justify-content: center;">
            <h2 style="margin-top:20px;">Shaafici Axmed Ibrahim</h2>
            <p><b>Student ID:</b> C5240069</p>
            <p><b>Class:</b> CM241</p>
            <p><b>Project:</b> Task Manager with Gamification</p>
        </div>`;
    content.appendChild(container);
}
}




function addTask() {
    const inp = document.getElementById("task-in");
    if (!inp.value.trim()) return alert("kuqor waxa kuu qorsheesan maanta!");
    
    state.tasks.push({
        id: Date.now(),
        text: inp.value,
        earned: 0,
        status: 'pending'
    });
    inp.value = "";
    renderTasks();
}




function renderTasks() {
    const list = document.getElementById("task-list");
    if (!list) return;
    list.innerHTML = "";
    
    state.tasks.forEach(t => {
        const item = document.createElement("div");
        item.className = `task-item ${t.status}`;
        if (t.status === 'completed') item.style.borderLeft = "8px solid #27ae60";
        if (t.status === 'partial') item.style.borderLeft = "8px solid #3498db";

        item.innerHTML = `
            <span style="${t.status !== 'pending' ? 'text-decoration:line-through; color:#aaa' : 'font-weight:bold'}">${t.text}</span>
            <div>
                ${t.status === 'pending' ? `
                    <button onclick="markTask(${t.id}, 'completed')" style="background:#27ae60; color:white; border:none; padding:8px 12px; border-radius:5px; cursor:pointer;">Done (100%)</button>
                    <button onclick="markTask(${t.id}, 'partial')" style="background:#3498db; color:white; border:none; padding:8px 12px; border-radius:5px; cursor:pointer;">Wait (40%)</button>
                ` : ''}
                <button onclick="deleteTask(${t.id})" style="background:#e74c3c; color:white; border:none; padding:8px 12px; border-radius:5px; cursor:pointer; margin-left:5px;">Delete</button>
            </div>
        `;
        list.appendChild(item);
    });
}





function markTask(id, type) {
    const task = state.tasks.find(t => t.id === id);
    let pts = (type === 'completed') ? 8: 4;
    
    task.status = type;
    task.earned = pts;
    state.points += pts;
    
    checkMilestones();
    updateDashboard();
    renderTasks();
}






function deleteTask(id) {
    const idx = state.tasks.findIndex(t => t.id === id);
    const task = state.tasks[idx];
    
   
    state.points -= task.earned;
    if (state.points < 0) state.points = 0;

    
    state.unlockedMilestones = state.unlockedMilestones.filter(m => m <= state.points);

    state.tasks.splice(idx, 1);
    updateDashboard();
    renderTasks();
}

function checkMilestones() {
    state.levels.forEach(lvl => {
        if (state.points >= lvl && !state.unlockedMilestones.includes(lvl)) {
            state.unlockedMilestones.push(lvl);
            celebrate(lvl);
        }
    });
}

function celebrate(lvl) {
    const overlay = document.getElementById("celebration");
    overlay.innerHTML = `
        <div style="font-size:100px;">🎉</div>
        <div>HAMBALYO!</div>
        <div style="font-size:25px; color:white;">Waxaad gaartay ${lvl} Points!</div>
        <button onclick="this.parentElement.classList.add('hidden')" style="margin-top:30px; padding:10px 30px; border-radius:20px; border:none; cursor:pointer; font-weight:bold;">MAHADSANID</button>
    `;
    overlay.classList.remove("hidden");
}

function getRank() {
    if (state.points >= 80) return " LEGEND";
    if (state.points >= 40) return "⚔️ NORMAL";
    return " BEGINNER";
}

function getRewardIcons() {
    let stars = "";
    state.unlockedMilestones.forEach(() => stars += "⭐");
    return stars || "maheesatid wax reward ah";
}

function updateDashboard() {
    const pDisp = document.getElementById("points-display");
    const rDisp = document.getElementById("rank-display");
    const rwDisp = document.getElementById("rewards-display");
    
    if (pDisp) {
        pDisp.innerText = Math.floor(state.points);
        rDisp.innerText = getRank();
        rwDisp.innerText = getRewardIcons();
        
       
        rDisp.style.color = state.points >= 100 ? "#d35400" : (state.points >= 50 ? "#2980b9" : "#27ae60");
    }
}


init();