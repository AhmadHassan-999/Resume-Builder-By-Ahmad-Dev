// ===========================================
//   RESUMEFORGE — SCRIPT.JS
//   Ahmad Hassan | ahmad-portfolio-js.netlify.app
// ===========================================

// ---- STATE ----
let state = {
    template: 'modern',
    zoom: 0.9,
    personal: {},
    experience: [],
    education: [],
    skills: [],
    languages: [],
    certifications: [],
    projects: []
};

// ---- INIT ----
window.addEventListener('load', () => {
    loadFromStorage();
    updatePreview();
    addExperience();
    addEducation();
    document.getElementById('previewWrapper').style.transform = `scale(${state.zoom})`;
});

// ---- TABS ----
function switchTab(name, btn) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('tab-' + name).classList.add('active');
    btn.classList.add('active');
}

// ---- TEMPLATE ----
function switchTemplate(tmpl) {
    state.template = tmpl;
    document.querySelectorAll('.tmpl-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-tmpl="${tmpl}"]`).classList.add('active');
    updatePreview();
    showToast('Template: ' + tmpl.charAt(0).toUpperCase() + tmpl.slice(1));
}

// ---- ZOOM ----
function zoomIn() {
    if (state.zoom >= 1.3) return;
    state.zoom = Math.round((state.zoom + 0.1) * 10) / 10;
    applyZoom();
}
function zoomOut() {
    if (state.zoom <= 0.5) return;
    state.zoom = Math.round((state.zoom - 0.1) * 10) / 10;
    applyZoom();
}
function applyZoom() {
    document.getElementById('previewWrapper').style.transform = `scale(${state.zoom})`;
    document.getElementById('zoomLevel').textContent = Math.round(state.zoom * 100) + '%';
}

// ---- EXPERIENCE ----
let expCount = 0;
function addExperience(data = {}) {
    expCount++;
    const id = 'exp-' + expCount;
    const html = `
    <div class="entry-card" id="${id}">
      <div class="entry-header">
        <span class="entry-label"><i class="fas fa-briefcase"></i> Experience #${expCount}</span>
        <button class="btn-remove" onclick="removeEntry('${id}', 'experience')"><i class="fas fa-trash"></i></button>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label>Job Title</label>
          <input type="text" placeholder="Frontend Developer" value="${data.title || ''}" oninput="updatePreview()"/>
        </div>
        <div class="field-group">
          <label>Company</label>
          <input type="text" placeholder="Tech Company Ltd" value="${data.company || ''}" oninput="updatePreview()"/>
        </div>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label>Start Date</label>
          <input type="text" placeholder="Jan 2022" value="${data.start || ''}" oninput="updatePreview()"/>
        </div>
        <div class="field-group">
          <label>End Date</label>
          <input type="text" placeholder="Present" value="${data.end || ''}" oninput="updatePreview()"/>
        </div>
      </div>
      <div class="field-group">
        <label>Location</label>
        <input type="text" placeholder="Lahore, Pakistan" value="${data.location || ''}" oninput="updatePreview()"/>
      </div>
      <div class="field-group">
        <label>Description</label>
        <textarea rows="3" placeholder="Key responsibilities and achievements..." oninput="updatePreview()">${data.desc || ''}</textarea>
      </div>
    </div>`;
    document.getElementById('experienceList').insertAdjacentHTML('beforeend', html);
}

// ---- EDUCATION ----
let eduCount = 0;
function addEducation(data = {}) {
    eduCount++;
    const id = 'edu-' + eduCount;
    const html = `
    <div class="entry-card" id="${id}">
      <div class="entry-header">
        <span class="entry-label"><i class="fas fa-graduation-cap"></i> Education #${eduCount}</span>
        <button class="btn-remove" onclick="removeEntry('${id}', 'education')"><i class="fas fa-trash"></i></button>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label>Degree / Course</label>
          <input type="text" placeholder="BS Computer Science" value="${data.degree || ''}" oninput="updatePreview()"/>
        </div>
        <div class="field-group">
          <label>Institution</label>
          <input type="text" placeholder="COMSATS University" value="${data.institution || ''}" oninput="updatePreview()"/>
        </div>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label>Start Year</label>
          <input type="text" placeholder="2018" value="${data.start || ''}" oninput="updatePreview()"/>
        </div>
        <div class="field-group">
          <label>End Year</label>
          <input type="text" placeholder="2022" value="${data.end || ''}" oninput="updatePreview()"/>
        </div>
      </div>
      <div class="field-group">
        <label>Grade / GPA (optional)</label>
        <input type="text" placeholder="3.8 GPA / A Grade" value="${data.grade || ''}" oninput="updatePreview()"/>
      </div>
    </div>`;
    document.getElementById('educationList').insertAdjacentHTML('beforeend', html);
}

// ---- CERTIFICATIONS ----
let certCount = 0;
function addCert(data = {}) {
    certCount++;
    const id = 'cert-' + certCount;
    const html = `
    <div class="entry-card" id="${id}">
      <div class="entry-header">
        <span class="entry-label"><i class="fas fa-award"></i> Cert #${certCount}</span>
        <button class="btn-remove" onclick="removeEntry('${id}', 'certifications')"><i class="fas fa-trash"></i></button>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label>Certificate Name</label>
          <input type="text" placeholder="AWS Solutions Architect" value="${data.name || ''}" oninput="updatePreview()"/>
        </div>
        <div class="field-group">
          <label>Issuing Body</label>
          <input type="text" placeholder="Amazon / Udemy / Coursera" value="${data.issuer || ''}" oninput="updatePreview()"/>
        </div>
      </div>
      <div class="field-group">
        <label>Year</label>
        <input type="text" placeholder="2023" value="${data.year || ''}" oninput="updatePreview()"/>
      </div>
    </div>`;
    document.getElementById('certList').insertAdjacentHTML('beforeend', html);
}

// ---- PROJECTS ----
let projCount = 0;
function addProject(data = {}) {
    projCount++;
    const id = 'proj-' + projCount;
    const html = `
    <div class="entry-card" id="${id}">
      <div class="entry-header">
        <span class="entry-label"><i class="fas fa-code"></i> Project #${projCount}</span>
        <button class="btn-remove" onclick="removeEntry('${id}', 'projects')"><i class="fas fa-trash"></i></button>
      </div>
      <div class="field-group">
        <label>Project Name</label>
        <input type="text" placeholder="SkyCast Weather App" value="${data.name || ''}" oninput="updatePreview()"/>
      </div>
      <div class="field-group">
        <label>Technologies Used</label>
        <input type="text" placeholder="HTML, CSS, JS, OpenWeather API" value="${data.tech || ''}" oninput="updatePreview()"/>
      </div>
      <div class="field-group">
        <label>Description</label>
        <textarea rows="2" placeholder="Brief description of the project..." oninput="updatePreview()">${data.desc || ''}</textarea>
      </div>
    </div>`;
    document.getElementById('projectList').insertAdjacentHTML('beforeend', html);
}

// ---- REMOVE ENTRY ----
function removeEntry(id) {
    const el = document.getElementById(id);
    if (el) { el.style.opacity = '0'; el.style.transform = 'translateX(-10px)'; setTimeout(() => { el.remove(); updatePreview(); }, 250); }
}

// ---- SKILLS ----
let skills = [];
let languages = [];

function addSkill() {
    const input = document.getElementById('skillInput');
    const level = document.getElementById('skillLevel').value;
    const name = input.value.trim();
    if (!name) return;
    skills.push({ name, level });
    renderSkillTags();
    input.value = '';
    updatePreview();
}

function addLanguage() {
    const input = document.getElementById('langInput');
    const level = document.getElementById('langLevel').value;
    const name = input.value.trim();
    if (!name) return;
    languages.push({ name, level });
    renderLangTags();
    input.value = '';
    updatePreview();
}

function removeSkill(i) {
    skills.splice(i, 1);
    renderSkillTags();
    updatePreview();
}
function removeLang(i) {
    languages.splice(i, 1);
    renderLangTags();
    updatePreview();
}

const levelColors = { Expert: '#6ee7b7', Advanced: '#60a5fa', Intermediate: '#fbbf24', Beginner: '#f87171', Native: '#6ee7b7', Fluent: '#60a5fa', Basic: '#f87171' };
const levelWidths = { Expert: '100%', Advanced: '80%', Intermediate: '60%', Beginner: '35%', Native: '100%', Fluent: '80%', Basic: '40%' };

function renderSkillTags() {
    const container = document.getElementById('skillsTags');
    container.innerHTML = skills.map((s, i) => `
    <span class="skill-tag">
      <span class="skill-level-dot" style="background:${levelColors[s.level] || '#6ee7b7'}"></span>
      ${s.name} <small style="color:var(--muted)">${s.level}</small>
      <span class="tag-remove" onclick="removeSkill(${i})"><i class="fas fa-times"></i></span>
    </span>`).join('');
}

function renderLangTags() {
    const container = document.getElementById('langTags');
    container.innerHTML = languages.map((l, i) => `
    <span class="skill-tag">
      <span class="skill-level-dot" style="background:${levelColors[l.level] || '#6ee7b7'}"></span>
      ${l.name} <small style="color:var(--muted)">${l.level}</small>
      <span class="tag-remove" onclick="removeLang(${i})"><i class="fas fa-times"></i></span>
    </span>`).join('');
}

// ---- COLLECT DATA ----
function collectData() {
    const g = id => (document.getElementById(id) || {}).value || '';

    // Experience
    const expCards = document.querySelectorAll('#experienceList .entry-card');
    const experience = Array.from(expCards).map(card => {
        const inputs = card.querySelectorAll('input, textarea');
        return { title: inputs[0]?.value, company: inputs[1]?.value, start: inputs[2]?.value, end: inputs[3]?.value, location: inputs[4]?.value, desc: inputs[5]?.value };
    }).filter(e => e.title || e.company);

    // Education
    const eduCards = document.querySelectorAll('#educationList .entry-card');
    const education = Array.from(eduCards).map(card => {
        const inputs = card.querySelectorAll('input');
        return { degree: inputs[0]?.value, institution: inputs[1]?.value, start: inputs[2]?.value, end: inputs[3]?.value, grade: inputs[4]?.value };
    }).filter(e => e.degree || e.institution);

    // Certifications
    const certCards = document.querySelectorAll('#certList .entry-card');
    const certifications = Array.from(certCards).map(card => {
        const inputs = card.querySelectorAll('input');
        return { name: inputs[0]?.value, issuer: inputs[1]?.value, year: inputs[2]?.value };
    }).filter(e => e.name);

    // Projects
    const projCards = document.querySelectorAll('#projectList .entry-card');
    const projects = Array.from(projCards).map(card => {
        const inputs = card.querySelectorAll('input, textarea');
        return { name: inputs[0]?.value, tech: inputs[1]?.value, desc: inputs[2]?.value };
    }).filter(e => e.name);

    return {
        fullName: g('fullName'),
        jobTitle: g('jobTitle'),
        email: g('email'),
        phone: g('phone'),
        location: g('location'),
        website: g('website'),
        linkedin: g('linkedin'),
        github: g('github'),
        summary: g('summary'),
        experience, education, skills, languages, certifications, projects
    };
}

// ---- BUILD RESUME HTML ----
function buildResumeHTML(d) {
    const tpl = state.template;
    const initials = (d.fullName || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

    // Contacts
    const contacts = [
        d.email && `<span class="rh-contact"><i class="fas fa-envelope"></i>${d.email}</span>`,
        d.phone && `<span class="rh-contact"><i class="fas fa-phone"></i>${d.phone}</span>`,
        d.location && `<span class="rh-contact"><i class="fas fa-map-marker-alt"></i>${d.location}</span>`,
        d.website && `<span class="rh-contact"><i class="fas fa-globe"></i>${d.website}</span>`,
        d.linkedin && `<span class="rh-contact"><i class="fab fa-linkedin"></i>${d.linkedin}</span>`,
        d.github && `<span class="rh-contact"><i class="fab fa-github"></i>${d.github}</span>`,
    ].filter(Boolean).join('');

    const headerHTML = `
    <div class="resume-header">
      <div class="rh-avatar">${initials}</div>
      <div class="rh-info">
        <div class="rh-name">${d.fullName || '<span style="color:#ccc">Your Name</span>'}</div>
        <div class="rh-title">${d.jobTitle || ''}</div>
        <div class="rh-contacts">${contacts}</div>
      </div>
    </div>`;

    // MODERN template
    if (tpl === 'modern') {
        const mainSections = [
            d.summary && `
        <div class="r-section">
          <div class="r-section-title">About Me</div>
          <p class="r-summary">${d.summary}</p>
        </div>`,
            d.experience.length && `
        <div class="r-section">
          <div class="r-section-title">Experience</div>
          ${d.experience.map(e => `
            <div class="r-entry">
              <div class="r-entry-header">
                <span class="r-entry-title">${e.title}</span>
                <span class="r-entry-date">${e.start || ''}${e.end ? ' — ' + e.end : ''}</span>
              </div>
              <div class="r-entry-sub">${e.company || ''}${e.location ? ' · ' + e.location : ''}</div>
              ${e.desc ? `<div class="r-entry-desc">${e.desc}</div>` : ''}
            </div>`).join('')}
        </div>`,
            d.education.length && `
        <div class="r-section">
          <div class="r-section-title">Education</div>
          ${d.education.map(e => `
            <div class="r-entry">
              <div class="r-entry-header">
                <span class="r-entry-title">${e.degree}</span>
                <span class="r-entry-date">${e.start || ''}${e.end ? ' — ' + e.end : ''}</span>
              </div>
              <div class="r-entry-sub">${e.institution || ''}${e.grade ? ' · ' + e.grade : ''}</div>
            </div>`).join('')}
        </div>`,
            d.projects.length && `
        <div class="r-section">
          <div class="r-section-title">Projects</div>
          ${d.projects.map(p => `
            <div class="r-entry">
              <div class="r-entry-header"><span class="r-entry-title">${p.name}</span></div>
              ${p.tech ? `<div class="r-entry-sub">${p.tech}</div>` : ''}
              ${p.desc ? `<div class="r-entry-desc">${p.desc}</div>` : ''}
            </div>`).join('')}
        </div>`
        ].filter(Boolean).join('');

        const sideSections = [
            d.skills.length && `
        <div class="r-section">
          <div class="r-section-title">Skills</div>
          ${d.skills.map(s => `
            <div class="r-skill-item">
              <div class="r-skill-name">${s.name}<span>${s.level}</span></div>
              <div class="r-skill-bar"><div class="r-skill-fill" style="width:${levelWidths[s.level] || '60%'};background:${levelColors[s.level] || '#6ee7b7'}"></div></div>
            </div>`).join('')}
        </div>`,
            d.languages.length && `
        <div class="r-section">
          <div class="r-section-title">Languages</div>
          ${d.languages.map(l => `
            <div class="r-lang-item">
              <span class="r-lang-name">${l.name}</span>
              <span class="r-lang-level">${l.level}</span>
            </div>`).join('')}
        </div>`,
            d.certifications.length && `
        <div class="r-section">
          <div class="r-section-title">Certifications</div>
          ${d.certifications.map(c => `
            <div class="r-cert-item">
              <div class="r-cert-name">${c.name}</div>
              <div class="r-cert-issuer">${c.issuer || ''}${c.year ? ' · ' + c.year : ''}</div>
            </div>`).join('')}
        </div>`
        ].filter(Boolean).join('');

        return `${headerHTML}
      <div class="resume-body">
        <div class="resume-main">${mainSections || '<div class="resume-empty"><i class="fas fa-file-alt"></i><p>Start filling the form</p><span>Your resume will appear here</span></div>'}</div>
        <div class="resume-side">${sideSections}</div>
      </div>`;
    }

    // CLASSIC & MINIMAL templates
    const allSections = [
        d.summary && `<div class="r-section"><div class="r-section-title">Professional Summary</div><p class="r-summary">${d.summary}</p></div>`,
        d.experience.length && `
      <div class="r-section"><div class="r-section-title">Work Experience</div>
        ${d.experience.map(e => tpl === 'minimal' ? `
          <div class="r-entry">
            <div class="r-entry-date">${e.start || ''}${e.end ? '–' + e.end : ''}</div>
            <div class="r-entry-content">
              <div class="r-entry-title">${e.title}</div>
              <div class="r-entry-sub">${e.company || ''}${e.location ? ' · ' + e.location : ''}</div>
              ${e.desc ? `<div class="r-entry-desc">${e.desc}</div>` : ''}
            </div>
          </div>` : `
          <div class="r-entry">
            <div class="r-entry-left">
              <div class="r-entry-title">${e.title}</div>
              <div class="r-entry-sub">${e.company || ''}${e.location ? ' · ' + e.location : ''}</div>
            </div>
            <div class="r-entry-date">${e.start || ''}${e.end ? '–' + e.end : ''}</div>
            ${e.desc ? `<div class="r-entry-desc">${e.desc}</div>` : ''}
          </div>`).join('')}
      </div>`,
        d.education.length && `
      <div class="r-section"><div class="r-section-title">Education</div>
        ${d.education.map(e => tpl === 'minimal' ? `
          <div class="r-entry">
            <div class="r-entry-date">${e.start || ''}${e.end ? '–' + e.end : ''}</div>
            <div class="r-entry-content">
              <div class="r-entry-title">${e.degree}</div>
              <div class="r-entry-sub">${e.institution || ''}${e.grade ? ' · ' + e.grade : ''}</div>
            </div>
          </div>` : `
          <div class="r-entry">
            <div class="r-entry-left">
              <div class="r-entry-title">${e.degree}</div>
              <div class="r-entry-sub">${e.institution || ''}${e.grade ? ' · ' + e.grade : ''}</div>
            </div>
            <div class="r-entry-date">${e.start || ''}${e.end ? '–' + e.end : ''}</div>
          </div>`).join('')}
      </div>`,
        d.skills.length && `
      <div class="r-section"><div class="r-section-title">Skills</div>
        <div class="r-skills-inline">${d.skills.map(s => `<span class="r-skill-chip">${s.name}</span>`).join('')}</div>
      </div>`,
        d.languages.length && `
      <div class="r-section"><div class="r-section-title">Languages</div>
        ${d.languages.map(l => `<span class="r-lang-item"><span class="r-lang-name">${l.name}</span><span class="r-lang-level">${l.level}</span></span>`).join('')}
      </div>`,
        d.certifications.length && `
      <div class="r-section"><div class="r-section-title">Certifications</div>
        ${d.certifications.map(c => `<div class="r-cert-item"><div class="r-cert-name">${c.name}</div><div class="r-cert-issuer">${c.issuer || ''}${c.year ? ' · ' + c.year : ''}</div></div>`).join('')}
      </div>`,
        d.projects.length && `
      <div class="r-section"><div class="r-section-title">Projects</div>
        ${d.projects.map(p => `<div class="r-project-item"><div class="r-project-name">${p.name}</div><div class="r-project-tech">${p.tech || ''}</div>${p.desc ? `<div class="r-project-desc">${p.desc}</div>` : ''}</div>`).join('')}
      </div>`
    ].filter(Boolean).join('');

    return `${headerHTML}
    <div class="resume-body">
      <div class="resume-main">${allSections || '<div class="resume-empty"><i class="fas fa-file-alt"></i><p>Start filling the form</p></div>'}</div>
      <div class="resume-side"></div>
    </div>`;
}

// ---- UPDATE PREVIEW ----
function updatePreview() {
    const d = collectData();
    const page = document.getElementById('resumePage');
    page.className = `resume-page tpl-${state.template}`;
    page.innerHTML = buildResumeHTML(d);
    saveToStorage(d);
}

// ---- DOWNLOAD PDF ----
function downloadPDF() {
    const d = collectData();
    const name = d.fullName || 'Resume';
    const page = document.getElementById('resumePage').cloneNode(true);

    const opt = {
        margin: 0,
        filename: `${name.replace(/\s+/g, '_')}_Resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'px', format: [794, 1122], orientation: 'portrait' }
    };

    showToast('Generating PDF...');
    const btn = document.querySelector('.btn-download');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    btn.disabled = true;

    // Temp container for pdf generation (full scale)
    const tmp = document.createElement('div');
    tmp.style.cssText = 'position:fixed;left:-9999px;top:0;width:794px;';
    tmp.appendChild(page);
    document.body.appendChild(tmp);

    html2pdf().set(opt).from(page).save().then(() => {
        document.body.removeChild(tmp);
        btn.innerHTML = '<i class="fas fa-download"></i> Download PDF';
        btn.disabled = false;
        showToast('PDF Downloaded!');
    }).catch(() => {
        document.body.removeChild(tmp);
        btn.innerHTML = '<i class="fas fa-download"></i> Download PDF';
        btn.disabled = false;
        showToast('Download failed. Try again.');
    });
}

// ---- LOCALSTORAGE ----
function saveToStorage(d) {
    try { localStorage.setItem('resumeforge_data', JSON.stringify(d)); } catch (e) { }
}
function loadFromStorage() {
    try {
        const saved = localStorage.getItem('resumeforge_data');
        if (!saved) return;
        const d = JSON.parse(saved);
        const set = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
        set('fullName', d.fullName); set('jobTitle', d.jobTitle);
        set('email', d.email); set('phone', d.phone);
        set('location', d.location); set('website', d.website);
        set('linkedin', d.linkedin); set('github', d.github);
        set('summary', d.summary);
        if (d.skills) { skills = d.skills; renderSkillTags(); }
        if (d.languages) { languages = d.languages; renderLangTags(); }
    } catch (e) { }
}

// ---- TOAST ----
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

console.log('%c ResumeForge 🔥', 'color:#6ee7b7; font-size:20px; font-weight:bold;');
console.log('%c Built by Ahmad Hassan | ahmad-portfolio-js.netlify.app', 'color:#6b7280; font-size:12px;');