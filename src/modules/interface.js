class NotImplementedError extends Error {
  constructor(message = "Method not implemented") {
    super(message);
    this.name = "NotImplementedError";
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

class InterfaceModule {
  async renderStaticPage(pageName = 'index', context = {}) {
    const lessons = context.lessons || [
      {
        lessonId: 'l1',
        title: 'Biology: Cell Structure',
        subjectId: 'bio-101',
        contentWritten: 'Cells are the basic structural units of all living organisms. Plant cells contain a rigid cell wall and chloroplasts for energy production.',
        graphicalAssets: ['diagram.png'],
        audioAssets: [],
        notes: [
          {
            noteId: 'note_1',
            instructorId: 'inst1',
            noteContent: 'Remember to review the distinction between plant cell walls and cell membranes before the upcoming laboratory session.',
            createdAt: '2026-11-16T12:00:00Z'
          }
        ]
      },
      {
        lessonId: 'calculus-101',
        title: 'Calculus 101: Derivatives',
        subjectId: 'math-101',
        contentWritten: 'Calculus fundamentals and differentiation rules. The derivative of x^2 is 2x. Power rule: d/dx [x^n] = n * x^(n-1).',
        graphicalAssets: [],
        audioAssets: [],
        notes: [
          {
            noteId: 'note_2',
            instructorId: 'inst1',
            noteContent: 'Focus on practicing the chain rule problems in chapter 4.',
            createdAt: '2026-11-16T12:15:00Z'
          }
        ]
      },
      {
        lessonId: 'bio-intro',
        title: 'Introduction to Biology',
        subjectId: 'bio-101',
        contentWritten: 'Photosynthesis is the process by which green plants and certain other organisms transform light energy into chemical energy. Chlorophyll is the primary green pigment in plants.',
        graphicalAssets: ['chlorophyll.png'],
        audioAssets: [],
        notes: []
      }
    ];

    const lessonsJson = JSON.stringify(lessons).replace(/</g, '\\u003c');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Digital Learning and Teaching System</title>
  <style>
    :root {
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --border: #e2e8f0;
      --border-dark: #cbd5e1;
      --text: #0f172a;
      --text-muted: #64748b;
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --primary-light: #eff6ff;
      --success: #16a34a;
      --danger: #dc2626;
      --radius: 6px;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.5;
      font-size: 15px;
    }
    header {
      background: var(--card-bg);
      border-bottom: 1px solid var(--border);
      padding: 0.85rem 1.75rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .brand {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--text);
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .brand-badge {
      background: var(--primary-light);
      color: var(--primary);
      font-size: 0.75rem;
      padding: 0.2rem 0.55rem;
      border-radius: var(--radius);
      font-weight: 600;
    }
    .user-pill {
      font-size: 0.85rem;
      color: var(--text-muted);
      background: #f1f5f9;
      padding: 0.35rem 0.75rem;
      border-radius: var(--radius);
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
    .user-pill strong { color: var(--text); }
    nav {
      display: flex;
      gap: 0.4rem;
      flex-wrap: wrap;
    }
    nav button {
      background: transparent;
      border: 1px solid transparent;
      color: var(--text-muted);
      padding: 0.5rem 0.95rem;
      border-radius: var(--radius);
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s ease-in-out;
    }
    nav button:hover {
      background: #f1f5f9;
      color: var(--text);
    }
    nav button.active {
      background: var(--primary-light);
      color: var(--primary);
      border-color: #bfdbfe;
    }
    .container {
      max-width: 1080px;
      margin: 1.5rem auto;
      padding: 0 1.25rem;
    }
    .tab-panel { display: none; }
    .tab-panel.active { display: block; }
    .card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.25rem;
      margin-bottom: 1.25rem;
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.85rem;
      padding-bottom: 0.6rem;
      border-bottom: 1px solid var(--border);
    }
    .card-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--text);
    }
    .lesson-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 1.25rem;
    }
    @media (max-width: 768px) {
      .lesson-layout { grid-template-columns: 1fr; }
    }
    .lesson-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .lesson-item {
      padding: 0.75rem 0.9rem;
      background: #fff;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      cursor: pointer;
      text-align: left;
      transition: border-color 0.15s, background 0.15s;
    }
    .lesson-item:hover {
      border-color: var(--border-dark);
      background: #f8fafc;
    }
    .lesson-item.selected {
      border-color: var(--primary);
      background: var(--primary-light);
    }
    .lesson-item-title {
      font-weight: 600;
      font-size: 0.95rem;
      color: var(--text);
      margin-bottom: 0.2rem;
    }
    .lesson-item-sub {
      font-size: 0.78rem;
      color: var(--text-muted);
    }
    .note-card {
      background: #f8fafc;
      border-left: 3px solid var(--primary);
      padding: 0.75rem 1rem;
      border-radius: 0 var(--radius) var(--radius) 0;
      margin-bottom: 0.6rem;
    }
    .note-meta {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-bottom: 0.25rem;
    }
    .note-body {
      font-size: 0.88rem;
      color: var(--text);
    }
    .asset-tag {
      display: inline-block;
      font-size: 0.75rem;
      background: #f1f5f9;
      color: var(--text-muted);
      padding: 0.15rem 0.5rem;
      border-radius: var(--radius);
      margin-right: 0.4rem;
      margin-top: 0.4rem;
    }
    label {
      display: block;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 0.35rem;
      color: var(--text);
    }
    input, select, textarea {
      width: 100%;
      padding: 0.6rem 0.8rem;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      font-size: 0.9rem;
      font-family: inherit;
      background: #fff;
      color: var(--text);
      margin-bottom: 0.9rem;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.55rem 1.15rem;
      border-radius: var(--radius);
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s ease;
      border: 1px solid transparent;
    }
    .btn-primary {
      background: var(--primary);
      color: #fff;
    }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline {
      background: #fff;
      color: var(--text);
      border-color: var(--border);
    }
    .btn-outline:hover { background: #f8fafc; }
    .alert {
      padding: 0.75rem 1rem;
      border-radius: var(--radius);
      font-size: 0.88rem;
      margin-bottom: 1rem;
      border: 1px solid transparent;
    }
    .alert-info { background: #eff6ff; border-color: #bfdbfe; color: #1e40af; }
    .alert-success { background: #f0fdf4; border-color: #bbf7d0; color: #166534; }
    .alert-danger { background: #fef2f2; border-color: #fecaca; color: #991b1b; }
    .char-count {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-align: right;
      margin-top: -0.65rem;
      margin-bottom: 0.85rem;
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <span>Digital Learning & Teaching System</span>
    </div>
    <div class="user-pill" id="session-indicator">
      User: <strong id="active-user-label">student1</strong>
      <span class="brand-badge" style="font-size:0.7rem;" id="active-role-badge">student</span>
    </div>
    <nav>
      <button class="nav-tab active" data-tab="tab-lessons">Lessons & Notes</button>
      <button class="nav-tab" data-tab="tab-authoring">Create Lesson</button>
      <button class="nav-tab" data-tab="tab-notes">Attach Note</button>
      <button class="nav-tab" data-tab="tab-auth">Sign In</button>
    </nav>
  </header>

  <main class="container">
    <!-- View 1: Lessons & Notes Explorer -->
    <section id="tab-lessons" class="tab-panel active">
      <div class="lesson-layout">
        <!-- Sidebar Lesson Navigation -->
        <div>
          <div style="font-size:0.85rem; font-weight:600; color:var(--text-muted); margin-bottom:0.5rem; text-transform:uppercase; letter-spacing:0.5px;">
            Lessons
          </div>
          <div class="lesson-list" id="lesson-selector-list"></div>
        </div>

        <!-- Main Lesson Display -->
        <div>
          <div class="card">
            <div class="card-header">
              <div>
                <span class="brand-badge" id="lesson-subject-badge">Subject</span>
                <span style="font-size:0.8rem; color:var(--text-muted); margin-left:0.5rem;" id="lesson-id-display">ID: l1</span>
              </div>
            </div>
            <h2 style="font-size:1.35rem; margin-bottom:0.75rem;" id="lesson-detail-title">Lesson Title</h2>
            <div style="font-size:0.95rem; color:var(--text); line-height:1.6; margin-bottom:1.25rem;" id="lesson-detail-content"></div>

            <div id="lesson-assets-container" style="margin-bottom:1.25rem; display:none;">
              <div style="font-size:0.8rem; font-weight:600; color:var(--text-muted); margin-bottom:0.25rem;">Attached Media Assets:</div>
              <div id="lesson-assets-list"></div>
            </div>

            <!-- Attached Teacher Notes -->
            <div style="border-top:1px solid var(--border); padding-top:1rem; margin-top:1rem;">
              <h3 style="font-size:1rem; font-weight:600; margin-bottom:0.6rem;">Teacher Notes</h3>
              <div id="lesson-notes-list"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- View 2: Create Lesson -->
    <section id="tab-authoring" class="tab-panel">
      <div class="card" style="max-width:700px; margin:0 auto;">
        <div class="card-header">
          <h2 class="card-title">Create Lesson Plan</h2>
        </div>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Add written lesson content, visual aids, and media asset references.
        </p>

        <form id="form-create-lesson">
          <label for="lesson-input-title">Lesson Title *</label>
          <input type="text" id="lesson-input-title" placeholder="e.g. Introduction to Algorithms" required>

          <label for="lesson-input-subject">Subject ID *</label>
          <input type="text" id="lesson-input-subject" placeholder="e.g. cs-101" required>

          <label for="lesson-input-content">Written Content (Max 5,000 Characters) *</label>
          <textarea id="lesson-input-content" rows="6" placeholder="Enter lesson text, explanation, and concepts..." required></textarea>
          <div class="char-count" id="lesson-char-counter">0 / 5000 characters</div>

          <label for="lesson-input-assets">Graphical Assets (Optional, comma-separated)</label>
          <input type="text" id="lesson-input-assets" placeholder="e.g. diagram.png, chart.jpg">

          <button type="submit" class="btn btn-primary" id="btn-submit-lesson">Create Lesson</button>
        </form>

        <div id="lesson-feedback" style="margin-top:1rem; display:none;" class="alert"></div>
      </div>
    </section>

    <!-- View 3: Attach Teacher Note -->
    <section id="tab-notes" class="tab-panel">
      <div class="card" style="max-width:600px; margin:0 auto;">
        <div class="card-header">
          <h2 class="card-title">Add Teacher Note to Lesson</h2>
        </div>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Attach instructor notes and clarifications to existing lesson plans.
        </p>

        <form id="form-add-note">
          <label for="note-input-lesson-id">Lesson ID *</label>
          <input type="text" id="note-input-lesson-id" value="l1" placeholder="e.g. l1 or calculus-101" required>

          <label for="note-input-instructor-id">Instructor ID *</label>
          <input type="text" id="note-input-instructor-id" value="inst1" required>

          <label for="note-input-content">Note Content (Max 1,000 Characters) *</label>
          <textarea id="note-input-content" rows="4" placeholder="Enter notes or clarifications for your class..." required></textarea>
          <div class="char-count" id="note-char-counter">0 / 1000 characters</div>

          <button type="submit" class="btn btn-primary" id="btn-submit-note">Attach Note</button>
        </form>

        <div id="note-feedback" style="margin-top:1rem; display:none;" class="alert"></div>
      </div>
    </section>

    <!-- View 4: Institutional Authentication -->
    <section id="tab-auth" class="tab-panel">
      <div class="card" style="max-width:500px; margin:0 auto;">
        <div class="card-header">
          <h2 class="card-title">Institutional Sign In</h2>
        </div>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Authenticate institutional credentials to manage sessions and role permissions.
        </p>

        <form id="form-auth">
          <label for="auth-username">Username</label>
          <input type="text" id="auth-username" value="student1" required>

          <label for="auth-password">Password</label>
          <input type="password" id="auth-password" value="correct_password" required>

          <div style="display:flex; gap:0.5rem; margin-bottom:1rem;">
            <button type="button" class="btn btn-outline" style="flex:1; font-size:0.8rem;" id="btn-fill-student">Student (student1)</button>
            <button type="button" class="btn btn-outline" style="flex:1; font-size:0.8rem;" id="btn-fill-instructor">Instructor (instructor1)</button>
          </div>

          <button type="submit" class="btn btn-primary" style="width:100%;" id="btn-login">Sign In</button>
        </form>

        <div id="auth-status" style="margin-top:1rem; display:none;" class="alert"></div>
      </div>
    </section>
  </main>

  <script>
    function escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    // Embedded Lesson Data
    const lessonsData = ${lessonsJson};
    let activeLesson = lessonsData[0] || null;

    // Tab Navigation
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.getAttribute('data-tab'));
        if (target) target.classList.add('active');
      });
    });

    // Render Lesson Explorer Sidebar & Selected Lesson
    function renderLessons() {
      const listEl = document.getElementById('lesson-selector-list');
      if (!listEl) return;
      listEl.innerHTML = '';

      lessonsData.forEach(l => {
        const item = document.createElement('div');
        item.className = 'lesson-item' + (activeLesson && activeLesson.lessonId === l.lessonId ? ' selected' : '');
        item.innerHTML = '<div class="lesson-item-title">' + escapeHtml(l.title) + '</div>' +
                         '<div class="lesson-item-sub">' + escapeHtml(l.subjectId) + ' &bull; ' + escapeHtml(l.lessonId) + '</div>';
        item.addEventListener('click', () => {
          activeLesson = l;
          renderLessons();
          displaySelectedLesson();
        });
        listEl.appendChild(item);
      });
    }

    function displaySelectedLesson() {
      if (!activeLesson) return;
      document.getElementById('lesson-subject-badge').textContent = activeLesson.subjectId;
      document.getElementById('lesson-id-display').textContent = 'ID: ' + activeLesson.lessonId;
      document.getElementById('lesson-detail-title').textContent = activeLesson.title;
      document.getElementById('lesson-detail-content').textContent = activeLesson.contentWritten;

      // Assets
      const assetsContainer = document.getElementById('lesson-assets-container');
      const assetsList = document.getElementById('lesson-assets-list');
      const allAssets = [...(activeLesson.graphicalAssets || []), ...(activeLesson.audioAssets || [])];
      if (allAssets.length > 0) {
        assetsContainer.style.display = 'block';
        assetsList.innerHTML = allAssets.map(a => '<span class="asset-tag">&#128206; ' + escapeHtml(a) + '</span>').join('');
      } else {
        assetsContainer.style.display = 'none';
      }

      // Notes
      const notesList = document.getElementById('lesson-notes-list');
      if (activeLesson.notes && activeLesson.notes.length > 0) {
        notesList.innerHTML = activeLesson.notes.map(n => 
          '<div class="note-card">' +
            '<div class="note-meta">From: <strong>' + escapeHtml(n.instructorId) + '</strong></div>' +
            '<div class="note-body">' + escapeHtml(n.noteContent) + '</div>' +
          '</div>'
        ).join('');
      } else {
        notesList.innerHTML = '<p style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">No teacher notes attached to this lesson yet.</p>';
      }
    }

    // Initialize Lesson Explorer
    renderLessons();
    displaySelectedLesson();

    // Character Counter Handlers
    const lessonContentInput = document.getElementById('lesson-input-content');
    const lessonCharCounter = document.getElementById('lesson-char-counter');
    if (lessonContentInput && lessonCharCounter) {
      lessonContentInput.addEventListener('input', () => {
        const len = lessonContentInput.value.length;
        lessonCharCounter.textContent = len + ' / 5000 characters';
        lessonCharCounter.style.color = len > 5000 ? 'var(--danger)' : 'var(--text-muted)';
      });
    }

    const noteContentInput = document.getElementById('note-input-content');
    const noteCharCounter = document.getElementById('note-char-counter');
    if (noteContentInput && noteCharCounter) {
      noteContentInput.addEventListener('input', () => {
        const len = noteContentInput.value.length;
        noteCharCounter.textContent = len + ' / 1000 characters';
        noteCharCounter.style.color = len > 1000 ? 'var(--danger)' : 'var(--text-muted)';
      });
    }

    // Create Lesson Form Submission (POST /api/lessons)
    const formLesson = document.getElementById('form-create-lesson');
    const lessonFeedback = document.getElementById('lesson-feedback');
    if (formLesson && lessonFeedback) {
      formLesson.addEventListener('submit', async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        lessonFeedback.style.display = 'none';
        const title = document.getElementById('lesson-input-title').value.trim();
        const subjectId = document.getElementById('lesson-input-subject').value.trim();
        const contentWritten = document.getElementById('lesson-input-content').value;
        const assetsRaw = document.getElementById('lesson-input-assets').value;
        const graphicalAssets = assetsRaw ? assetsRaw.split(',').map(s => s.trim()).filter(Boolean) : [];

        try {
          const res = await fetch('/api/lessons', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, subjectId, contentWritten, graphicalAssets })
          });
          const data = await res.json();
          lessonFeedback.style.display = 'block';
          if (res.ok) {
            lessonFeedback.className = 'alert alert-success';
            lessonFeedback.innerHTML = '<strong>Lesson Created!</strong> Assigned ID: <code>' + escapeHtml(data.lessonId) + '</code>';
            lessonsData.push({
              lessonId: data.lessonId,
              title,
              subjectId,
              contentWritten,
              graphicalAssets,
              audioAssets: [],
              notes: []
            });
            activeLesson = lessonsData[lessonsData.length - 1];
            renderLessons();
            displaySelectedLesson();
            formLesson.reset();
            lessonCharCounter.textContent = '0 / 5000 characters';
          } else {
            lessonFeedback.className = 'alert alert-danger';
            lessonFeedback.textContent = data.message || 'Validation error creating lesson.';
          }
        } catch (err) {
          lessonFeedback.style.display = 'block';
          lessonFeedback.className = 'alert alert-danger';
          lessonFeedback.textContent = 'Request failed: ' + err.message;
        }
      });
    }

    // Attach Note Form Submission (POST /api/lessons/:lessonId/notes)
    const formNote = document.getElementById('form-add-note');
    const noteFeedback = document.getElementById('note-feedback');
    if (formNote && noteFeedback) {
      formNote.addEventListener('submit', async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        noteFeedback.style.display = 'none';
        const lessonId = document.getElementById('note-input-lesson-id').value.trim();
        const instructorId = document.getElementById('note-input-instructor-id').value.trim();
        const noteContent = document.getElementById('note-input-content').value.trim();

        try {
          const res = await fetch('/api/lessons/' + encodeURIComponent(lessonId) + '/notes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ instructorId, noteContent })
          });
          const data = await res.json();
          noteFeedback.style.display = 'block';
          if (res.ok) {
            noteFeedback.className = 'alert alert-success';
            noteFeedback.innerHTML = '<strong>Note Attached!</strong> Note ID: <code>' + escapeHtml(data.noteId) + '</code>';
            const targetLesson = lessonsData.find(l => l.lessonId === lessonId);
            if (targetLesson) {
              if (!targetLesson.notes) targetLesson.notes = [];
              targetLesson.notes.push({ noteId: data.noteId, instructorId, noteContent });
              displaySelectedLesson();
            }
            formNote.reset();
            document.getElementById('note-input-lesson-id').value = lessonId;
            document.getElementById('note-input-instructor-id').value = instructorId;
            noteCharCounter.textContent = '0 / 1000 characters';
          } else {
            noteFeedback.className = 'alert alert-danger';
            noteFeedback.textContent = data.message || 'Failed to attach note.';
          }
        } catch (err) {
          noteFeedback.style.display = 'block';
          noteFeedback.className = 'alert alert-danger';
          noteFeedback.textContent = 'Request failed: ' + err.message;
        }
      });
    }

    // Authentication Form Handlers (POST /api/auth/login)
    const formAuth = document.getElementById('form-auth');
    const authStatus = document.getElementById('auth-status');
    const btnPresetStudent = document.getElementById('btn-fill-student');
    const btnPresetInstructor = document.getElementById('btn-fill-instructor');

    if (btnPresetStudent) {
      btnPresetStudent.addEventListener('click', () => {
        document.getElementById('auth-username').value = 'student1';
        document.getElementById('auth-password').value = 'correct_password';
      });
    }
    if (btnPresetInstructor) {
      btnPresetInstructor.addEventListener('click', () => {
        document.getElementById('auth-username').value = 'instructor1';
        document.getElementById('auth-password').value = 'instructor_password';
      });
    }

    if (formAuth && authStatus) {
      formAuth.addEventListener('submit', async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        authStatus.style.display = 'none';
        const username = document.getElementById('auth-username').value.trim();
        const password = document.getElementById('auth-password').value;

        try {
          const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
          });
          const data = await res.json();
          authStatus.style.display = 'block';
          if (res.ok) {
            authStatus.className = 'alert alert-success';
            authStatus.innerHTML = '<strong>Authenticated Successfully!</strong><br>' +
                                   'User ID: <code>' + escapeHtml(data.userId) + '</code> | Role: <code>' + escapeHtml(data.role) + '</code><br>' +
                                   '<span style="font-size:0.75rem; word-break:break-all;">JWT: ' + escapeHtml(data.token) + '</span>';
            document.getElementById('active-user-label').textContent = username + ' (' + data.userId + ')';
            document.getElementById('active-role-badge').textContent = data.role;
            const noteInstInput = document.getElementById('note-input-instructor-id');
            if (noteInstInput) noteInstInput.value = data.userId;
            sessionStorage.setItem('auth_token', data.token);
          } else {
            authStatus.className = 'alert alert-danger';
            authStatus.textContent = data.message || 'Authentication rejected.';
          }
        } catch (err) {
          authStatus.style.display = 'block';
          authStatus.className = 'alert alert-danger';
          authStatus.textContent = 'Connection error: ' + err.message;
        }
      });
    }
  </script>
</body>
</html>`;
  }

  async handleChatbotInteraction(studentId, lessonId, userMessage) {
    throw new NotImplementedError("InterfaceModule.handleChatbotInteraction not implemented");
  }
}

module.exports = { InterfaceModule, NotImplementedError };