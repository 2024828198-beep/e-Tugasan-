// Pengurusan rekod serahan pelajar, muat naik fail, pemarkahan rubrik & cetakan lembaran markah A4

let stagedUpload = {
    fileId: '',
    fileName: '',
    fileType: '',
    dataUrl: ''
};

let activeGradingMaxWeight = 20;

document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('subsPageRoot')) return;

    populateTaskFilterOptions();
    renderSubmissionsTable();

    window.addEventListener('portalLangChanged', function () {
        populateTaskFilterOptions();
        renderSubmissionsTable();
    });

    document.getElementById('subSearchInput').addEventListener('input', renderSubmissionsTable);
    document.getElementById('subTaskFilter').addEventListener('change', renderSubmissionsTable);
    document.getElementById('subStatusFilter').addEventListener('change', renderSubmissionsTable);

    // Buka modal rekod serahan pelajar baru
    document.getElementById('btnOpenAddSub').addEventListener('click', function () {
        document.getElementById('addSubForm').reset();
        stagedUpload = { fileId: '', fileName: '', fileType: '', dataUrl: '' };
        document.getElementById('subUploadInfo').textContent = '';
        populateTaskSelectInModal();
        document.getElementById('subDateInput').value = new Date().toISOString().slice(0, 10);
        document.getElementById('subStatusInput').value = 'ontime';
        bootstrap.Modal.getOrCreateInstance(document.getElementById('addSubModal')).show();
    });

    // Muat naik fail tugasan pelajar ke IndexedDB
    const fileInput = document.getElementById('subFileInput');
    if (fileInput) {
        fileInput.addEventListener('change', function (ev) {
            const f = ev.target.files && ev.target.files[0];
            if (!f) return;
            if (f.size > 10 * 1024 * 1024) {
                alert('Saiz maksimum fail ialah 10MB.');
                fileInput.value = '';
                return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
                stagedUpload = {
                    fileId: 'FILE-' + Date.now(),
                    fileName: f.name,
                    fileType: f.type || 'application/octet-stream',
                    dataUrl: e.target.result
                };
                document.getElementById('subUploadInfo').textContent = f.name;
            };
            reader.readAsDataURL(f);
        });
    }

    document.getElementById('addSubForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        saveNewSubmission();
    });

    // Kiraan gred huruf masa nyata semasa pensyarah menaip markah
    document.getElementById('gradeScoreInput').addEventListener('input', function () {
        const val = parseFloat(this.value);
        const letter = (!isNaN(val) && val >= 0) ? calcUiTMGrade(val, activeGradingMaxWeight) : '-';
        document.getElementById('gradeLetterPreview').textContent = letter;
    });

    document.getElementById('gradeForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        saveRubricGrade();
    });

    // Cetak laporan lembaran markah ke PDF melalui Google Chrome
    document.getElementById('btnPrintMarksheet').addEventListener('click', printMarksheetReport);

    // Semak parameter URL ?review=SUB-xxx jika datang dari pautan pantas Dashboard
    const params = new URLSearchParams(window.location.search);
    const targetReviewId = params.get('review');
    if (targetReviewId) {
        setTimeout(function () {
            openGradeModal(targetReviewId);
        }, 200);
    }
});

function populateTaskFilterOptions() {
    const sel = document.getElementById('subTaskFilter');
    const current = sel.value;
    const tasks = readStore(DB_KEYS.TASKS, []);

    sel.innerHTML = '<option value="all">' + tr('opt_all_tasks') + '</option>' +
        tasks.map(function (t) {
            return '<option value="' + t.id + '">' + escapeStr(t.courseCode + ' - ' + t.title) + '</option>';
        }).join('');

    if (tasks.some(function (t) { return t.id === current; })) {
        sel.value = current;
    }
}

function populateTaskSelectInModal() {
    const sel = document.getElementById('subTaskSelect');
    const tasks = readStore(DB_KEYS.TASKS, []);
    sel.innerHTML = tasks.map(function (t) {
        return '<option value="' + t.id + '">' + escapeStr(t.courseCode + ' (' + t.groupCode + ') - ' + t.title) + '</option>';
    }).join('');
}

function getFilteredSubmissions() {
    const subs = readStore(DB_KEYS.SUBS, []);
    const tasks = readStore(DB_KEYS.TASKS, []);
    const taskMap = {};
    tasks.forEach(function (t) { taskMap[t.id] = t; });

    const q = (document.getElementById('subSearchInput').value || '').toLowerCase().trim();
    const tFilter = document.getElementById('subTaskFilter').value;
    const sFilter = document.getElementById('subStatusFilter').value;

    const filtered = subs.filter(function (s) {
        const task = taskMap[s.taskId] || {};
        const matchQ = !q ||
            String(s.studentName || '').toLowerCase().indexOf(q) !== -1 ||
            String(s.matricNo || '').toLowerCase().indexOf(q) !== -1 ||
            String(s.fileName || '').toLowerCase().indexOf(q) !== -1 ||
            String(task.courseCode || '').toLowerCase().indexOf(q) !== -1;

        const matchT = tFilter === 'all' || s.taskId === tFilter;

        let matchS = true;
        if (sFilter === 'ontime' || sFilter === 'late' || sFilter === 'missing') {
            matchS = s.submitStatus === sFilter;
        } else if (sFilter === 'graded') {
            matchS = Boolean(s.graded);
        } else if (sFilter === 'ungraded') {
            matchS = !s.graded && s.submitStatus !== 'missing';
        }

        return matchQ && matchT && matchS;
    });

    return { filtered: filtered, taskMap: taskMap };
}

function renderSubmissionsTable() {
    const data = getFilteredSubmissions();
    const list = data.filtered;
    const taskMap = data.taskMap;

    const cntOntime = list.filter(function (s) { return s.submitStatus === 'ontime'; }).length;
    const cntLateMiss = list.filter(function (s) { return s.submitStatus !== 'ontime'; }).length;
    const cntGraded = list.filter(function (s) { return s.graded; }).length;

    document.getElementById('subStatTotal').textContent = list.length;
    document.getElementById('subStatOntime').textContent = cntOntime;
    document.getElementById('subStatLateMiss').textContent = cntLateMiss;
    document.getElementById('subStatGraded').textContent = cntGraded;

    const tbody = document.getElementById('subsTableBody');
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">' + tr('msg_no_subs') + '</td></tr>';
        return;
    }

    tbody.innerHTML = list.map(function (s) {
        const task = taskMap[s.taskId] || { courseCode: 'IMS', title: '-', weight: 20 };
        const maxW = parseFloat(task.weight) || 20;

        let statusBadge = '';
        if (s.submitStatus === 'ontime') {
            statusBadge = '<span class="status-tag ontime"><i class="bi bi-check-circle-fill"></i> ' + tr('opt_sub_ontime') + '</span>';
        } else if (s.submitStatus === 'late') {
            statusBadge = '<span class="status-tag late"><i class="bi bi-clock-fill"></i> ' + tr('opt_sub_late') + '</span>';
        } else {
            statusBadge = '<span class="status-tag missing"><i class="bi bi-exclamation-triangle-fill"></i> ' + tr('opt_sub_missing') + '</span>';
        }

        let fileHtml = '<span class="text-muted small">' + tr('msg_no_file') + '</span>';
        if (s.fileName || s.repoLink) {
            const parts = [];
            if (s.fileName) {
                parts.push('<div class="small fw-medium"><i class="bi bi-file-earmark-zip text-primary me-1"></i>' + escapeStr(s.fileName) + '</div>');
            }
            if (s.repoLink) {
                parts.push('<a href="' + escapeStr(s.repoLink) + '" target="_blank" rel="noopener" class="small text-decoration-none"><i class="bi bi-github me-1"></i>GitHub / Live Link</a>');
            }
            fileHtml = parts.join('');
        }

        let scoreHtml = '<span class="badge bg-secondary-subtle text-secondary border">' + tr('badge_ungraded') + '</span>';
        if (s.graded && s.score !== null) {
            const grade = calcUiTMGrade(s.score, maxW);
            scoreHtml = '<div class="fw-bold">' + Number(s.score).toFixed(1) + ' <span class="text-muted fw-normal">/ ' + maxW + '</span></div>' +
                '<span class="badge-course">Gred ' + grade + '</span>';
        }

        return '<tr>' +
            '<td>' +
                '<div class="fw-semibold">' + escapeStr(s.studentName) + '</div>' +
                '<small class="text-muted">' + escapeStr(s.matricNo) + ' • ' + escapeStr(s.groupCode || '-') + '</small>' +
            '</td>' +
            '<td>' +
                '<span class="badge-course">' + escapeStr(task.courseCode) + '</span>' +
                '<div class="small fw-medium mt-1">' + escapeStr(task.title) + '</div>' +
            '</td>' +
            '<td>' + fileHtml + '</td>' +
            '<td>' +
                statusBadge +
                '<small class="d-block text-muted mt-1">' + fmtDate(s.submittedDate) + '</small>' +
            '</td>' +
            '<td>' + scoreHtml + '</td>' +
            '<td class="text-end">' +
                '<div class="d-inline-flex gap-1">' +
                    '<button type="button" class="btn btn-sm btn-uitm" onclick="openGradeModal(\'' + s.id + '\')">' +
                        '<i class="bi bi-check2-circle me-1"></i>' + tr('btn_grade') +
                    '</button>' +
                    '<button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteSubmission(\'' + s.id + '\')">' +
                        '<i class="bi bi-trash"></i>' +
                    '</button>' +
                '</div>' +
            '</td>' +
        '</tr>';
    }).join('');
}

async function saveNewSubmission() {
    const taskId = document.getElementById('subTaskSelect').value;
    const studentName = document.getElementById('subStudentInput').value.trim();
    const matricNo = document.getElementById('subMatricInput').value.trim();
    const submittedDate = document.getElementById('subDateInput').value;
    const submitStatus = document.getElementById('subStatusInput').value;
    const repoLink = document.getElementById('subRepoInput').value.trim();

    if (!taskId || !studentName || !matricNo) return;

    const tasks = readStore(DB_KEYS.TASKS, []);
    const matchedTask = tasks.find(function (t) { return t.id === taskId; });

    if (stagedUpload.fileId && stagedUpload.dataUrl) {
        await saveSubmittedFile(stagedUpload.fileId, stagedUpload.fileName, stagedUpload.fileType, stagedUpload.dataUrl);
    }

    const subs = readStore(DB_KEYS.SUBS, []);
    subs.unshift({
        id: 'SUB-' + Date.now(),
        taskId: taskId,
        studentName: studentName,
        matricNo: matricNo,
        groupCode: matchedTask ? matchedTask.groupCode : 'CDIM2625A',
        submittedDate: submitStatus === 'missing' ? '' : submittedDate,
        submitStatus: submitStatus,
        fileName: stagedUpload.fileName || '',
        repoLink: repoLink,
        fileId: stagedUpload.fileId || '',
        graded: false,
        score: null,
        feedback: ''
    });

    writeStore(DB_KEYS.SUBS, subs);
    const mInst = bootstrap.Modal.getInstance(document.getElementById('addSubModal'));
    if (mInst) mInst.hide();
    renderSubmissionsTable();
}

window.openGradeModal = async function (subId) {
    const subs = readStore(DB_KEYS.SUBS, []);
    const tasks = readStore(DB_KEYS.TASKS, []);
    const sub = subs.find(function (s) { return s.id === subId; });
    if (!sub) return;

    const task = tasks.find(function (t) { return t.id === sub.taskId; }) || { courseCode: 'IMS566', title: 'Tugasan', weight: 20 };
    activeGradingMaxWeight = parseFloat(task.weight) || 20;

    document.getElementById('gradeSubId').value = sub.id;
    document.getElementById('gradeErrAlert').classList.add('d-none');
    document.getElementById('gradeStudentHeader').textContent = sub.studentName + ' (' + sub.matricNo + ')';
    document.getElementById('gradeTaskHeader').textContent = task.courseCode + ' — ' + task.title + ' (Maks: ' + activeGradingMaxWeight + '%)';
    document.getElementById('gradeMaxSuffix').textContent = '/ ' + activeGradingMaxWeight;

    const scoreField = document.getElementById('gradeScoreInput');
    scoreField.max = String(activeGradingMaxWeight);
    scoreField.value = (sub.graded && sub.score !== null) ? Number(sub.score).toFixed(1) : '';
    document.getElementById('gradeLetterPreview').textContent =
        (sub.graded && sub.score !== null) ? calcUiTMGrade(sub.score, activeGradingMaxWeight) : '-';
    document.getElementById('gradeFeedbackInput').value = sub.feedback || '';

    // Papar fail lampiran atau pautan projek pelajar
    const workBox = document.getElementById('gradeWorkAttachmentBox');
    let workHtml = '';
    if (sub.fileName) {
        workHtml += '<div class="mb-1"><i class="bi bi-file-earmark-check text-primary me-1"></i><strong>' + escapeStr(sub.fileName) + '</strong></div>';
    }
    if (sub.repoLink) {
        workHtml += '<div class="mb-1"><a href="' + escapeStr(sub.repoLink) + '" target="_blank" rel="noopener" class="fw-semibold text-decoration-none"><i class="bi bi-box-arrow-up-right me-1"></i>' + escapeStr(sub.repoLink) + '</a></div>';
    }
    if (sub.fileId) {
        const stored = await getSubmittedFile(sub.fileId);
        if (stored && stored.dataUrl) {
            if (String(stored.fileType).indexOf('image/') === 0) {
                workHtml += '<img src="' + stored.dataUrl + '" alt="Lampiran" class="img-fluid rounded border mt-2" style="max-height:180px;">';
            } else {
                workHtml += '<a href="' + stored.dataUrl + '" download="' + escapeAttrSafe(stored.fileName) + '" class="btn btn-sm btn-outline-uitm mt-1"><i class="bi bi-download me-1"></i>Muat Turun Fail Pelajar</a>';
            }
        }
    }
    if (!workHtml) {
        workHtml = '<span class="text-muted small">' + tr('msg_no_file') + '</span>';
    }
    workBox.innerHTML = workHtml;

    bootstrap.Modal.getOrCreateInstance(document.getElementById('gradeModal')).show();
};

function escapeAttrSafe(s) {
    return String(s || '').replace(/"/g, '&quot;');
}

function saveRubricGrade() {
    const subId = document.getElementById('gradeSubId').value;
    const rawScore = document.getElementById('gradeScoreInput').value.trim();
    const feedback = document.getElementById('gradeFeedbackInput').value.trim();
    const errBox = document.getElementById('gradeErrAlert');

    const numScore = parseFloat(rawScore);
    if (rawScore === '' || isNaN(numScore) || numScore < 0 || numScore > activeGradingMaxWeight) {
        errBox.textContent = tr('err_score_range') + activeGradingMaxWeight;
        errBox.classList.remove('d-none');
        return;
    }

    errBox.classList.add('d-none');

    const subs = readStore(DB_KEYS.SUBS, []);
    const idx = subs.findIndex(function (s) { return s.id === subId; });
    if (idx !== -1) {
        subs[idx].graded = true;
        subs[idx].score = Number(numScore.toFixed(1));
        subs[idx].feedback = feedback;
        if (subs[idx].submitStatus === 'missing') {
            subs[idx].submitStatus = 'late';
            subs[idx].submittedDate = new Date().toISOString().slice(0, 10);
        }
        writeStore(DB_KEYS.SUBS, subs);
    }

    const mInst = bootstrap.Modal.getInstance(document.getElementById('gradeModal'));
    if (mInst) mInst.hide();
    renderSubmissionsTable();
}

window.deleteSubmission = function (id) {
    if (!confirm(tr('confirm_del_sub'))) return;
    const subs = readStore(DB_KEYS.SUBS, []);
    writeStore(DB_KEYS.SUBS, subs.filter(function (s) { return s.id !== id; }));
    renderSubmissionsTable();
};

function printMarksheetReport() {
    const data = getFilteredSubmissions();
    const list = data.filtered;
    const taskMap = data.taskMap;
    const session = readStore(DB_KEYS.SESSION, { fullName: 'Pensyarah KPPIM' });
    const today = fmtDate(new Date().toISOString().slice(0, 10));

    const rowsHtml = list.map(function (s, idx) {
        const task = taskMap[s.taskId] || { courseCode: 'IMS', title: '-', weight: 20 };
        const maxW = parseFloat(task.weight) || 20;
        const scoreStr = (s.graded && s.score !== null)
            ? (Number(s.score).toFixed(1) + ' / ' + maxW + ' (' + calcUiTMGrade(s.score, maxW) + ')')
            : tr('badge_ungraded');

        return '<tr>' +
            '<td style="text-align:center;">' + (idx + 1) + '</td>' +
            '<td><strong>' + escapeStr(s.studentName) + '</strong><br><small>' + escapeStr(s.matricNo) + ' (' + escapeStr(s.groupCode || '-') + ')</small></td>' +
            '<td>' + escapeStr(task.courseCode) + ' - ' + escapeStr(task.title) + '</td>' +
            '<td style="text-align:center;">' + fmtDate(s.submittedDate) + '</td>' +
            '<td style="text-align:center;">' + scoreStr + '</td>' +
            '<td>' + escapeStr(s.feedback || '-') + '</td>' +
        '</tr>';
    }).join('');

    const printContainer = document.getElementById('printSheetArea');
    printContainer.innerHTML =
        '<div style="font-family:Arial,sans-serif;color:#000;">' +
            '<div style="border-bottom:2px solid #4B1D70;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;">' +
                '<div style="display:flex;align-items:center;gap:12px;">' +
                    '<img src="img/logo-apps.jpg" alt="Logo" style="width:44px;height:44px;object-fit:cover;border-radius:8px;border:1.5px solid #4B1D70;">' +
                    '<div>' +
                        '<div style="font-size:12px;font-weight:bold;color:#4B1D70;">UNIVERSITI TEKNOLOGI MARA • FAKULTI SAINS MAKLUMAT (KPPIM)</div>' +
                        '<h2 style="font-size:16px;margin:4px 0 0 0;">' + tr('print_sheet_heading') + '</h2>' +
                    '</div>' +
                '</div>' +
                '<div style="text-align:right;font-size:12px;">' +
                    '<div><strong>Pensyarah:</strong> ' + escapeStr(session.fullName || '') + '</div>' +
                    '<div><strong>' + tr('print_generated_on') + '</strong> ' + today + '</div>' +
                '</div>' +
            '</div>' +
            '<table class="print-table">' +
                '<thead>' +
                    '<tr>' +
                        '<th style="width:36px;text-align:center;">Bil</th>' +
                        '<th>Pelajar &amp; No. Matrik</th>' +
                        '<th>Kursus &amp; Tugasan</th>' +
                        '<th style="width:95px;text-align:center;">Tarikh</th>' +
                        '<th style="width:115px;text-align:center;">Markah</th>' +
                        '<th>Ulasan Pensyarah</th>' +
                    '</tr>' +
                '</thead>' +
                '<tbody>' + rowsHtml + '</tbody>' +
            '</table>' +
        '</div>';

    document.body.classList.add('printing-report');
    window.print();
    setTimeout(function () {
        document.body.classList.remove('printing-report');
    }, 500);
}
