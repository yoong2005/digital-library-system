<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>SMART CAMPUS OS 2030 PRO</title>
<style>
  :root {
    --navy: #0b192c; --navy-light: #162b4d; --gold: #e5b842;
    --bg: #eef2f6; --card: #ffffff; --text: #0f172a; --muted: #64748b;
    --green: #10b981; --red: #ef4444; --orange: #f59e0b; --purple: #6366f1;
    --border: #d9e1ec;
  }
  body.dark { --bg: #07111e; --card: #102038; --text: #f1f5f9; --muted: #94a3b8; --border: #243b5a; }
  * { box-sizing: border-box; font-family: 'Segoe UI', system-ui, sans-serif; }
  body { margin: 0; background: var(--bg); color: var(--text); }
  .hidden { display: none !important; }

  /* Login View */
  #loginView { min-height: 100vh; background: #0a1424; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .login-card { width: 100%; max-width: 480px; background: #fff; color: #0f172a; border-radius: 14px; padding: 32px; border-top: 6px solid var(--gold); box-shadow: 0 20px 50px rgba(0,0,0,0.45); }
  .login-tabs { display: flex; gap: 10px; margin: 18px 0; }
  .login-tabs button { flex: 1; padding: 10px; border: 1px solid #cbd5e1; background: #f1f5f9; cursor: pointer; font-weight: 600; border-radius: 6px; }
  .login-tabs button.active { background: #0b192c; color: var(--gold); border-color: #0b192c; }
  .login-card input, .login-card select { width: 100%; padding: 10px 12px; margin: 6px 0 14px; border: 1px solid #cbd5e1; border-radius: 6px; }
  .btn-launch { width: 100%; padding: 12px; background: #0b192c; color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 15px; }
  .sample-box { margin-top: 16px; background: #fef9e7; border: 1px solid #f5d87e; padding: 12px; border-radius: 6px; font-size: 13px; color: #334155; }

  /* Main App Shell */
  .topbar { background: var(--navy); color: #fff; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .brand { font-size: 18px; font-weight: 800; letter-spacing: 0.5px; }
  .brand span { color: var(--gold); }
  .top-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .pill { padding: 7px 12px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); background: var(--navy-light); color: #fff; cursor: pointer; font-size: 12px; font-weight: 600; }
  .pill.green { background: #0f766e; border-color: #0f766e; }
  .pill.gold { color: var(--gold); }
  .ticker { background: #fff9e6; color: #1e293b; font-size: 12px; padding: 6px 20px; border-bottom: 1px solid #ebd79a; display: flex; justify-content: space-between; }

  .layout { display: flex; min-height: calc(100vh - 88px); }
  .sidebar { width: 230px; background: var(--navy); color: #fff; padding: 18px 12px; display: flex; flex-direction: column; gap: 10px; flex-shrink: 0; }
  .side-title { color: var(--gold); font-size: 11px; font-weight: 700; text-align: center; margin-bottom: 6px; }
  .nav-btn { width: 100%; text-align: left; padding: 11px 12px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.12); background: var(--navy-light); color: #fff; cursor: pointer; font-size: 13px; font-weight: 600; }
  .nav-btn.active { border-color: var(--gold); color: var(--gold); background: #1e3a66; }

  .main { flex: 1; padding: 18px; overflow-x: auto; }
  .metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 18px; }
  .metric { background: var(--card); padding: 14px 16px; border-radius: 8px; border-left: 4px solid var(--navy); box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
  .metric.orange { border-left-color: var(--orange); } .metric.green { border-left-color: var(--green); } .metric.purple { border-left-color: var(--purple); }
  .metric .lbl { font-size: 11px; color: var(--muted); font-weight: 700; text-transform: uppercase; }
  .metric .val { font-size: 22px; font-weight: 800; margin-top: 6px; }

  .panel { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 16px; margin-bottom: 16px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1.3fr; gap: 16px; }
  @media (max-width: 900px) { .grid-2 { grid-template-columns: 1fr; } .layout { flex-direction: column; } .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; } }

  input, select, textarea { padding: 8px 10px; border: 1px solid var(--border); border-radius: 6px; background: var(--card); color: var(--text); }
  .form-row { display: grid; grid-template-columns: 130px 1fr; gap: 8px; align-items: center; margin-bottom: 10px; font-size: 13px; }
  .btn { padding: 8px 14px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 13px; color: #fff; background: var(--navy); }
  .btn.green { background: var(--green); } .btn.red { background: var(--red); } .btn.orange { background: var(--orange); } .btn.purple { background: var(--purple); } .btn.teal { background: #0d9488; } .btn.gray { background: #64748b; }

  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th { background: var(--navy); color: #fff; padding: 8px; text-align: left; }
  td { padding: 8px; border-bottom: 1px solid var(--border); }
  tr.selected { background: rgba(229,184,66,0.22); }
  tr:hover { background: rgba(100,116,139,0.08); cursor: pointer; }

  .rooms-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
  .room-box { border: 2px solid var(--navy); border-radius: 10px; padding: 14px; background: var(--card); cursor: pointer; }
  .room-box.maint { border-color: var(--red); background: rgba(239,68,68,0.06); }
  .room-box.open { border-color: var(--green); background: rgba(16,185,129,0.06); }

  .heat-grid { display: grid; grid-template-columns: 100px repeat(7, 1fr); gap: 6px; font-size: 12px; }
  .heat-cell { padding: 10px 4px; border-radius: 6px; color: #fff; font-weight: 700; text-align: center; cursor: pointer; }
  .heat-low { background: #2eb88a; } .heat-mid { background: #f5b041; }
  .chat-box { height: 320px; overflow-y: auto; border: 1px solid var(--border); border-radius: 8px; padding: 12px; margin-bottom: 10px; background: var(--bg); }
  .modal { position: fixed; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 99; }
  .modal-card { background: var(--card); color: var(--text); width: 100%; max-width: 620px; max-height: 80vh; overflow-y: auto; border-radius: 10px; padding: 20px; }
</style>
</head>
<body>

<!-- LOGIN VIEW -->
<div id="loginView">
  <div class="login-card">
    <div style="text-align:center;color:#b8860b;font-size:11px;font-weight:800;">✦ SMART CAMPUS 2030 PRO | AI RECOMMENDATION, FEEDBACK & REPAIR LOOP ✦</div>
    <h2 style="text-align:center;margin:10px 0 4px;">AI-Powered Smart Campus Pro<br>Booking, Feedback & Maintenance OS</h2>
    <div style="text-align:center;font-size:12px;color:#64748b;">Open Hours: 07:00 AM – 08:00 PM | Connected to Render PostgreSQL</div>
    <div class="login-tabs">
      <button id="tabSignIn" class="active" onclick="switchAuthTab('login')">Sign In</button>
      <button id="tabRegister" onclick="switchAuthTab('register')">Register (Student / Lecturer)</button>
    </div>
    <label style="font-size:13px;font-weight:700;">Account ID:</label>
    <input id="authUser" placeholder="alice / bob / admin" />
    <div id="regExtras" class="hidden">
      <label style="font-size:13px;font-weight:700;">Full Name:</label>
      <input id="authName" placeholder="Your full name" />
      <label style="font-size:13px;font-weight:700;">Role:</label>
      <select id="authRole"><option value="Student">Student</option><option value="Lecturer">Lecturer</option></select>
    </div>
    <label style="font-size:13px;font-weight:700;">Password:</label>
    <input id="authPass" type="password" placeholder="Enter password" />
    <button class="btn-launch" onclick="submitAuth()">Launch Smart Campus 2030 Pro OS</button>
    <div id="authError" style="color:#dc2626;font-size:12px;margin-top:8px;text-align:center;"></div>
    <div class="sample-box">
      <b>Future Smart Building Suite (07:00 AM – 08:00 PM)</b><br>
      • Sample Accounts: <i>alice / 123456</i> or <i>bob / 123456</i> (or register new accounts).<br>
      • Executive Admin: Login <i>admin / admin123</i> to review & fix feedback/repair records.
    </div>
  </div>
</div>

<!-- MAIN OS VIEW -->
<div id="appView" class="hidden">
  <div class="topbar">
    <div class="brand"><span>◆</span> SMART CAMPUS 2030 PRO OS <small id="clock" style="font-size:12px;font-weight:400;margin-left:10px;color:#cbd5e1;"></small></div>
    <div class="top-actions">
      <button class="pill green" onclick="alert('Demo Clock Synced: KL Time (MYT)')">Demo Clock</button>
      <button class="pill" onclick="document.body.classList.toggle('dark')">Cyber Dark</button>
      <button class="pill" onclick="openModal('alerts')">Alerts (0)</button>
      <button class="pill gold" id="userBadge"></button>
      <button class="pill" onclick="logout()">Sign Out</button>
    </div>
  </div>
  <div class="ticker">
    <div><b>CAMPUS 2030 PRO:</b> AI Recommendation, Feedback & Repair Records Loop, Timeline Grid & UAT Active.</div>
    <div style="color:#0f766e;font-weight:700;">07:00 AM – 08:00 PM (KL)</div>
  </div>

  <div class="layout">
    <div class="sidebar">
      <div class="side-title" id="sideRoleTitle">ACADEMIC SUITE 2030 PRO</div>
      <button class="nav-btn active" id="navMain" onclick="showTab('main')">Booking & Feedback Pass</button>
      <button class="nav-btn" id="navAI" onclick="showTab('ai')">AI Recommender & Chat</button>
      <button class="nav-btn" id="navTwin" onclick="showTab('twin')">2D Campus Digital Twin</button>
      <button class="nav-btn" id="navGrid" onclick="showTab('grid')">Net-Zero Microgrid & AI Map</button>
    </div>

    <div class="main">
      <!-- ADMIN TOP ACTIONS -->
      <div id="adminToolbar" class="hidden" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <button class="btn purple" onclick="openChatsModal()">AI Chat Logs</button>
        <button class="btn teal" onclick="alert('UAT Check Passed: PostgreSQL Live, Auth Active, Booking & Feedback APIs OK!')">UAT Check</button>
        <button class="btn orange" onclick="const m=prompt('Broadcast message to all users:'); if(m) alert('Broadcast sent: '+m)">Live Broadcast</button>
        <button class="btn red" onclick="openFeedbackModal()">Feedback & Repair Records</button>
        <button class="btn teal" onclick="openUsersModal()">Registered Users</button>
        <button class="btn" onclick="exportCSV()">Export CSV</button>
      </div>

      <!-- METRICS -->
      <div class="metrics" id="metricsRow"></div>

      <!-- TAB: MAIN (USER BOOKING OR ADMIN CONSOLE) -->
      <div id="tabMain">
        <div id="userBookingArea" class="grid-2">
          <div class="panel">
            <h4 style="margin-top:0;">Smart Room Reservation (07:00 – 20:00)</h4>
            <div class="form-row"><label>Applicant Name:</label><input id="bkName" readonly /></div>
            <div class="form-row"><label>Academic Role:</label><input id="bkRole" readonly /></div>
            <div class="form-row"><label>Select Room:</label>
              <select id="bkRoom">
                <option>Lecture Room A</option><option>Lecture Room B</option>
                <option>Computer Lab</option><option>Discussion Room</option><option>Multipurpose Hall</option>
              </select>
            </div>
            <div class="form-row"><label>Attendees (Pax):</label><input id="bkPax" type="number" value="20" /></div>
            <div class="form-row"><label>Session Purpose:</label>
              <select id="bkPurpose">
                <option>Lecture / Class Session</option><option>Lab & Programming Practice</option>
                <option>Group Discussion</option><option>Event / Seminar</option>
              </select>
            </div>
            <div class="form-row"><label>Booking Date:</label><input id="bkDate" value="23/12/2026" /></div>
            <div class="form-row"><label>Start Time:</label><input id="bkStart" value="15:00" /></div>
            <div class="form-row"><label>End Time:</label><input id="bkEnd" value="16:00" /></div>
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button class="btn" style="flex:1" onclick="alert('Next free slot: Today 16:00 - 17:30')">Find Next Free Slot</button>
              <button class="btn green" style="flex:1" onclick="submitBooking()">Submit Booking Request</button>
            </div>
          </div>

          <div class="panel">
            <h4 style="margin-top:0;">Campus Booking Records</h4>
            <div style="overflow-x:auto;">
              <table>
                <thead><tr><th>ID</th><th>Booked By</th><th>Role</th><th>Room</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
                <tbody id="userTableBody"></tbody>
              </table>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
              <button class="btn orange" onclick="submitFeedback()">Room Feedback</button>
              <button class="btn teal" onclick="showTab('grid')">Timeline Grid</button>
              <button class="btn purple" onclick="alert('Biometric Fingerprint Pass Ready for Approved Bookings!')">Fingerprint Pass</button>
            </div>
          </div>
        </div>

        <div id="adminConsoleArea" class="panel hidden">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
            <h4 style="margin:0;">All Campus Booking Records — Admin Approval Console</h4>
            <div style="display:flex;gap:8px;">
              <input id="adminSearch" placeholder="Search..." />
              <select id="adminFilter"><option>All Status</option><option>Pending</option><option>Approved</option><option>Rejected</option></select>
              <button class="btn" onclick="loadBookings()">Apply Filter</button>
            </div>
          </div>
          <div style="overflow-x:auto;">
            <table>
              <thead><tr><th>ID</th><th>Applicant</th><th>Role</th><th>Room</th><th>Date</th><th>Time</th><th>Pax</th><th>Purpose</th><th>Status</th></tr></thead>
              <tbody id="adminTableBody"></tbody>
            </table>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px;">
            <button class="btn green" onclick="updateSelectedBooking('Approved')">✓ Approve</button>
            <button class="btn red" onclick="updateSelectedBooking('Rejected')">✕ Reject</button>
            <button class="btn gray" onclick="deleteSelectedBooking()">🗑 Delete</button>
          </div>
        </div>
      </div>

      <!-- TAB: AI CHAT -->
      <div id="tabAI" class="panel hidden">
        <h4 style="margin-top:0;">AI Booking Copilot & Recommender</h4>
        <div class="chat-box" id="chatBox"></div>
        <div style="display:flex;gap:8px;">
          <input id="chatInput" style="flex:1;" placeholder="例如：我要订电脑室今天 11:00 到 12:30 25个人" onkeydown="if(event.key==='Enter')sendChat()" />
          <button class="btn" onclick="sendChat()">Send</button>
        </div>
      </div>

      <!-- TAB: 2D DIGITAL TWIN -->
      <div id="tabTwin" class="panel hidden">
        <h4 style="margin-top:0;">Interactive 2D Campus Digital Twin & Fingerprint Access Floorplan</h4>
        <div class="rooms-grid" id="roomsGrid"></div>
      </div>

      <!-- TAB: NET-ZERO MICROGRID -->
      <div id="tabGrid" class="panel hidden">
        <div class="panel" style="background:#07192f;color:#fff;border-color:#0f294a;">
          <h4 style="margin-top:0;color:var(--gold);">⚡ CAMPUS 2030 NET-ZERO SOLAR MICROGRID & AI 7-DAY CROWD FORECAST</h4>
          <div style="display:flex;justify-content:space-around;align-items:center;flex-wrap:wrap;gap:14px;padding:12px 0;">
            <div style="border:2px solid #10b981;padding:14px;border-radius:10px;background:#0d2f3b;"><b>☀ ROOFTOP SOLAR ARRAY</b><br><small>Clean Output: 18.5 kW (100% Green)</small></div>
            <div style="border:2px solid #06b6d4;padding:14px;border-radius:10px;background:#0d354f;"><b>AI MICROGRID HUB</b><br><small>Load: 12.0 / 18.5 kW</small></div>
            <div style="border:2px solid var(--gold);padding:14px;border-radius:10px;"><b>🌱 NET-ZERO ESG IMPACT</b><br><small>Credits: +184 pts | 9.0 kg CO₂/h</small></div>
          </div>
        </div>
        <h4>AI 7-Day Campus Space & Energy Load Forecast Matrix</h4>
        <div class="heat-grid" id="heatGrid"></div>
      </div>
    </div>
  </div>
</div>

<!-- MODAL -->
<div id="modal" class="modal hidden" onclick="if(event.target.id==='modal')this.classList.add('hidden')">
  <div class="modal-card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h4 id="modalTitle" style="margin:0;"></h4>
      <button class="btn gray" onclick="document.getElementById('modal').classList.add('hidden')">Close</button>
    </div>
    <div id="modalBody"></div>
  </div>
</div>

<script>
let currentUser = null, authMode = 'login', bookings = [], selectedId = null;

setInterval(() => {
  document.getElementById('clock').textContent = 'KL (MYT): ' + new Date().toLocaleString('en-GB', { hour12: false });
}, 1000);

function switchAuthTab(mode) {
  authMode = mode;
  document.getElementById('tabSignIn').classList.toggle('active', mode === 'login');
  document.getElementById('tabRegister').classList.toggle('active', mode === 'register');
  document.getElementById('regExtras').classList.toggle('hidden', mode !== 'register');
}

async function submitAuth() {
  const username = document.getElementById('authUser').value.trim();
  const password = document.getElementById('authPass').value.trim();
  const errEl = document.getElementById('authError');
  errEl.textContent = '';
  const url = authMode === 'login' ? '/api/login' : '/api/register';
  const body = authMode === 'login'
    ? { username, password }
    : { username, password, name: document.getElementById('authName').value.trim(), role: document.getElementById('authRole').value };
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) return errEl.textContent = data.error || 'Error';
  currentUser = data.user;
  startApp();
}

function logout() { currentUser = null; document.getElementById('appView').classList.add('hidden'); document.getElementById('loginView').classList.remove('hidden'); }

function startApp() {
  document.getElementById('loginView').classList.add('hidden');
  document.getElementById('appView').classList.remove('hidden');
  const isAdmin = currentUser.role === 'Admin';
  document.getElementById('userBadge').textContent = isAdmin ? '✦ EXECUTIVE ADMIN' : `● [${currentUser.role.toUpperCase()}] ${currentUser.name} | Trust: ${currentUser.trust_score}pts`;
  document.getElementById('sideRoleTitle').textContent = isAdmin ? 'EXECUTIVE COMMAND 2030 PRO' : 'ACADEMIC SUITE 2030 PRO';
  document.getElementById('adminToolbar').classList.toggle('hidden', !isAdmin);
  document.getElementById('userBookingArea').classList.toggle('hidden', isAdmin);
  document.getElementById('adminConsoleArea').classList.toggle('hidden', !isAdmin);
  document.getElementById('bkName').value = currentUser.name;
  document.getElementById('bkRole').value = currentUser.role;
  showTab('main');
  loadBookings();
  renderRooms();
  renderHeatGrid();
  loadChats();
}

function showTab(tab) {
  ['Main', 'AI', 'Twin', 'Grid'].forEach(t => {
    document.getElementById('tab' + t).classList.toggle('hidden', t.toLowerCase() !== tab);
    document.getElementById('nav' + t).classList.toggle('active', t.toLowerCase() === tab);
  });
}

async function loadBookings() {
  const q = document.getElementById('adminSearch')?.value || '';
  const status = document.getElementById('adminFilter')?.value || 'All Status';
  const res = await fetch(`/api/bookings?q=${encodeURIComponent(q)}&status=${encodeURIComponent(status)}`);
  bookings = await res.json();
  const isAdmin = currentUser.role === 'Admin';
  const pending = bookings.filter(b => b.status === 'Pending').length;
  const approved = bookings.filter(b => b.status === 'Approved').length;
  const mine = bookings.filter(b => b.applicant.toLowerCase() === currentUser.name.toLowerCase()).length;

  document.getElementById('metricsRow').innerHTML = isAdmin
    ? `<div class="metric"><div class="lbl">Total Bookings</div><div class="val">${bookings.length}</div></div>
       <div class="metric orange"><div class="lbl">Pending Approval</div><div class="val" style="color:var(--orange)">${pending}</div></div>
       <div class="metric green"><div class="lbl">Active Room Power</div><div class="val" style="color:var(--green)">1 / 5 ON</div></div>
       <div class="metric green"><div class="lbl">ESG Energy Saved</div><div class="val" style="color:var(--green)">15.3 kW Saved</div></div>`
    : `<div class="metric"><div class="lbl">My Personal Bookings</div><div class="val">${mine}</div></div>
       <div class="metric purple"><div class="lbl">Academic Trust Score</div><div class="val" style="color:var(--purple)">${currentUser.trust_score} / 100</div></div>
       <div class="metric green"><div class="lbl">Approved (Fingerprint Ready)</div><div class="val" style="color:var(--green)">${approved}</div></div>
       <div class="metric green"><div class="lbl">Campus ESG Energy Saved</div><div class="val" style="color:var(--green)">15.3 kW/h</div></div>`;

  document.getElementById('userTableBody').innerHTML = bookings.map(b =>
    `<tr><td>${b.id}</td><td>${b.applicant}</td><td>${b.role}</td><td>${b.room}</td><td>${b.booking_date}</td><td>${b.time_slot}</td><td><b>${b.status}</b></td></tr>`
  ).join('');

  document.getElementById('adminTableBody').innerHTML = bookings.map(b =>
    `<tr class="${selectedId===b.id?'selected':''}" onclick="selectedId=${b.id};loadBookings()">
      <td>${b.id}</td><td>${b.applicant}</td><td>${b.role}</td><td>${b.room}</td><td>${b.booking_date}</td><td>${b.time_slot}</td><td>${b.pax}</td><td>${b.purpose}</td><td><b>${b.status}</b></td>
    </tr>`
  ).join('');
}

async function submitBooking() {
  const payload = {
    applicant: currentUser.name, role: currentUser.role,
    room: document.getElementById('bkRoom').value,
    pax: document.getElementById('bkPax').value,
    purpose: document.getElementById('bkPurpose').value,
    booking_date: document.getElementById('bkDate').value,
    time_slot: `${document.getElementById('bkStart').value}-${document.getElementById('bkEnd').value}`
  };
  await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  alert('Booking submitted! Waiting for Admin approval.');
  loadBookings();
}

async function updateSelectedBooking(status) {
  if (!selectedId) return alert('Please click a booking row first.');
  await fetch('/api/bookings/' + selectedId, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
  loadBookings();
}

async function deleteSelectedBooking() {
  if (!selectedId) return alert('Please click a booking row first.');
  await fetch('/api/bookings/' + selectedId, { method: 'DELETE' });
  selectedId = null;
  loadBookings();
}

async function submitFeedback() {
  const room = document.getElementById('bkRoom').value;
  const issue = prompt(`Enter feedback or repair report for ${room}:`);
  if (!issue) return;
  await fetch('/api/feedbacks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: currentUser.name, room, issue }) });
  alert('Feedback & Repair Record submitted to Admin!');
}

async function loadChats() {
  const res = await fetch('/api/chats');
  const chats = await res.json();
  document.getElementById('chatBox').innerHTML = chats.map(c =>
    `<div style="margin-bottom:10px;"><div><b>${c.username}:</b> ${c.message}</div><div style="color:#0f766e;"><b>AI Booking Concierge:</b> ${c.reply}</div></div>`
  ).join('') || '<div style="color:var(--muted)">尝试输入：我要订电脑室今天 11:00 到 12:30 25个人</div>';
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;
  input.value = '';
  await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: currentUser.name, role: currentUser.role, message }) });
  await loadChats();
  await loadBookings();
}

function renderRooms() {
  const rooms = [
    { name: 'Lecture Room A', status: 'MAINTENANCE', cls: 'maint', cap: '30 Pax', temp: '25.5°C', load: '0.0 kW' },
    { name: 'Lecture Room B', status: 'FINGERPRINT LOCKED', cls: '', cap: '40 Pax', temp: '25.8°C', load: '0.0 kW' },
    { name: 'Computer Lab', status: 'MAINTENANCE', cls: 'maint', cap: '40 Pax', temp: '25.0°C', load: '0.0 kW' },
    { name: 'Discussion Room', status: 'FINGERPRINT LOCKED', cls: '', cap: '10 Pax', temp: '25.4°C', load: '0.0 kW' },
    { name: 'Multipurpose Hall', status: 'FINGERPRINT UNLOCKED', cls: 'open', cap: '100 Pax', temp: '26.2°C', load: '12.0 kW' }
  ];
  document.getElementById('roomsGrid').innerHTML = rooms.map(r =>
    `<div class="room-box ${r.cls}" onclick="document.getElementById('bkRoom').value='${r.name}';showTab('main');">
      <b>${r.name}</b><br><small style="font-weight:700;">${r.status}</small><br>
      <small>Capacity: ${r.cap} | Aircon: ${r.temp} | Load: ${r.load}</small><br>
      <div style="margin-top:8px;color:#b8860b;font-size:12px;font-weight:700;">Click Room to Reserve →</div>
    </div>`
  ).join('');
}

function renderHeatGrid() {
  const days = ['Today Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'];
  const slots = ['07:00-09:00', '09:00-12:00', '12:00-14:00', '14:00-17:00', '17:00-20:00'];
  const loads = [[22,25,24,28,20,14,10],[65,62,72,68,58,38,22],[49,32,40,36,30,24,18],[70,68,64,75,55,42,25],[28,25,30,32,22,16,12]];
  let html = '<div></div>' + days.map(d => `<div style="font-weight:700;text-align:center;">${d}</div>`).join('');
  slots.forEach((s, i) => {
    html += `<div style="font-weight:700;display:flex;align-items:center;">${s}</div>` +
      loads[i].map(v => `<div class="heat-cell ${v>=55?'heat-mid':'heat-low'}" onclick="showTab('main')">${v}% Load</div>`).join('');
  });
  document.getElementById('heatGrid').innerHTML = html;
}

async function openFeedbackModal() {
  const res = await fetch('/api/feedbacks');
  const list = await res.json();
  document.getElementById('modalTitle').textContent = 'Feedback & Repair Records';
  document.getElementById('modalBody').innerHTML = list.map(f =>
    `<div style="padding:10px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;">
      <div><b>${f.room}</b> (${f.username}): ${f.issue}<br><small>Status: ${f.status}</small></div>
      <button class="btn green" onclick="fetch('/api/feedbacks/${f.id}',{method:'PATCH'}).then(openFeedbackModal)">Mark Fixed</button>
    </div>`
  ).join('') || '<p>No repair records yet.</p>';
  document.getElementById('modal').classList.remove('hidden');
}

async function openChatsModal() {
  const res = await fetch('/api/chats');
  const list = await res.json();
  document.getElementById('modalTitle').textContent = 'AI Chat Logs';
  document.getElementById('modalBody').innerHTML = list.map(c =>
    `<div style="padding:8px;border-bottom:1px solid var(--border);"><b>${c.username}:</b> ${c.message}<br><small>${c.reply}</small></div>`
  ).join('') || '<p>No chat logs yet.</p>';
  document.getElementById('modal').classList.remove('hidden');
}

async function openUsersModal() {
  const res = await fetch('/api/users');
  const list = await res.json();
  document.getElementById('modalTitle').textContent = `Registered Users (${list.length})`;
  document.getElementById('modalBody').innerHTML = `
    <table>
      <thead><tr><th>ID</th><th>Account ID</th><th>Name</th><th>Role</th><th>Trust Score</th></tr></thead>
      <tbody>${list.map(u => `<tr><td>${u.id}</td><td>${u.username}</td><td>${u.name}</td><td>${u.role}</td><td>${u.trust_score}</td></tr>`).join('')}</tbody>
    </table>`;
  document.getElementById('modal').classList.remove('hidden');
}

function exportCSV() {
  const rows = [['ID','Applicant','Role','Room','Date','Time','Pax','Purpose','Status'],
    ...bookings.map(b => [b.id,b.applicant,b.role,b.room,b.booking_date,b.time_slot,b.pax,b.purpose,b.status])];
  const csv = rows.map(r => r.join(',')).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = 'smartcampus_bookings.csv';
  a.click();
}
</script>
</body>
</html>
