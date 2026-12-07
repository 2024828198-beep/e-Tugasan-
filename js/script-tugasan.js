// Pengurusan senarai tugasan kursus (tambah, kemaskini, padam, jadual & kad grid)

let currentTaskView = 'table';

document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('tasksPageRoot')) return;

    renderTasksDirectory();

    window.addEventListener('portalLangChanged', renderTasksDirectory);

    document.getElementById('taskSearchInput').addEventListener('input', renderTasksDirectory);
    document.getElementById('taskCourseFilter').addEventListener('change', renderTasksDirectory);
    document.getElementById('taskStatusFilter').addEventListener('change', renderTasksDirectory);

    // Tukar paparan antara Jadual dan Kad Grid
    const btnTable = document.getElementById('btnViewTable');
    const btnGrid = document.getElementById('btnViewGrid');

    btnTable.addEventListener('click', function () {
        currentTaskView = 'table';
        btnTable.classList.replace('btn-outline-uitm', 'btn-uitm');
        btnGrid.classList.replace('btn-uitm', 'btn-outline-uitm');
        renderTasksDirectory();
    });

    btnGrid.addEventListener('click', function () {
        currentTaskView = 'grid';
        btnGrid.classList.replace('btn-outline-uitm', 'btn-uitm');
        btnTable.classList.replace('btn-uitm', 'btn-outline-uitm');
        renderTasksDirectory();
    });

    // Buka modal cipta tugasan baru
    document.getElementById('btnOpenNewTask').addEventListener('click', function () {
        document.getElementById('taskForm').reset();
        document.getElementById('editTaskId').value = '';
        document.getElementById('taskModalHeading').textContent = tr('mdl_task_add');
        document.getElementById('taskCourseInput').value = 'IMS566';
        document.getElementById('taskGroupInput').value = 'CDIM2625A';
        document.getElementById('taskCategoryInput').value = 'Individu';
        document.getElementById('taskWeightInput').value = '20';
        document.getElementById('taskStatusInput').value = 'active';
        document.getElementById('taskDueInput').value = '2026-12-20';

        bootstrap.Modal.getOrCreateInstance(document.getElementById('taskFormModal')).show();
    });

    document.getElementById('taskForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        saveTaskForm();
    });
});

function renderTasksDirectory() {
    const tasks = readStore(DB_KEYS.TASKS, []);
    const subs = readStore(DB_KEYS.SUBS, []);

    const q = (document.getElementById('taskSearchInput').value || '').toLowerCase().trim();
    const courseVal = document.getElementById('taskCourseFilter').value;
    const statusVal = document.getElementById('taskStatusFilter').value;

    const filtered = tasks.filter(function (item) {
        const matchQ = !q ||
            String(item.title || '').toLowerCase().indexOf(q) !== -1 ||
            String(item.courseCode || '').toLowerCase().indexOf(q) !== -1 ||
            String(item.groupCode || '').toLowerCase().indexOf(q) !== -1 ||
            String(item.brief || '').toLowerCase().indexOf(q) !== -1;
        const matchC = courseVal === 'all' || item.courseCode === courseVal;
        const matchS = statusVal === 'all' || item.status === statusVal;
        return matchQ && matchC && matchS;
    });

    const tableWrap = document.getElementById('tasksTableWrap');
    const gridWrap = document.getElementById('tasksGridWrap');

    if (currentTaskView === 'table') {
        tableWrap.classList.remove('d-none');
        gridWrap.classList.add('d-none');
        renderTasksTable(filtered, subs);
    } else {
        tableWrap.classList.add('d-none');
        gridWrap.classList.remove('d-none');
        renderTasksGrid(filtered, subs);
    }
}

function getSubmissionStatsForTask(taskId, subs) {
    const related = subs.filter(function (s) { return s.taskId === taskId; });
    const received = related.filter(function (s) { return s.submitStatus !== 'missing'; }).length;
    return { received: received, total: related.length };
}

function renderTasksTable(list, subs) {
    const tbody = document.getElementById('tasksTableBody');
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">' + tr('msg_no_tasks') + '</td></tr>';
        return;
    }

    tbody.innerHTML = list.map(function (t) {
        const counts = getSubmissionStatsForTask(t.id, subs);
        const catText = t.category === 'Kumpulan' ? tr('cat_group') : tr('cat_individual');
        const stTag = t.status === 'active'
            ? '<span class="status-tag active"><i class="bi bi-circle-fill" style="font-size:0.45rem;"></i> ' + tr('status_open') + '</span>'
            : '<span class="status-tag closed"><i class="bi bi-lock-fill"></i> ' + tr('status_closed') + '</span>';

        return '<tr>' +
            '<td>' +
                '<span class="badge-course">' + escapeStr(t.courseCode) + '</span>' +
                '<div class="small text-muted mt-1">' + escapeStr(t.groupCode) + '</div>' +
            '</td>' +
            '<td>' +
                '<div class="fw-semibold">' + escapeStr(t.title) + '</div>' +
                '<small class="text-muted d-block" style="max-width:340px;">' + escapeStr(t.brief || '-') + '</small>' +
            '</td>' +
            '<td><span class="small fw-medium">' + catText + '</span></td>' +
            '<td><strong>' + Number(t.weight || 0) + '%</strong></td>' +
            '<td>' + fmtDate(t.dueDate) + '</td>' +
            '<td><span class="small fw-semibold">' + counts.received + ' / ' + counts.total + ' ' + tr('lbl_sub_count') + '</span></td>' +
            '<td>' + stTag + '</td>' +
            '<td class="text-end">' +
                '<div class="btn-group btn-group-sm">' +
                    '<button type="button" class="btn btn-outline-uitm" onclick="openEditTask(\'' + t.id + '\')" title="Edit"><i class="bi bi-pencil-square"></i></button>' +
                    '<button type="button" class="btn btn-outline-danger" onclick="removeTask(\'' + t.id + '\')" title="Delete"><i class="bi bi-trash"></i></button>' +
                '</div>' +
            '</td>' +
        '</tr>';
    }).join('');
}

function renderTasksGrid(list, subs) {
    const grid = document.getElementById('tasksGridWrap');
    if (list.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center text-muted py-4">' + tr('msg_no_tasks') + '</div>';
        return;
    }

    grid.innerHTML = list.map(function (t) {
        const counts = getSubmissionStatsForTask(t.id, subs);
        const catText = t.category === 'Kumpulan' ? tr('cat_group') : tr('cat_individual');
        const stTag = t.status === 'active'
            ? '<span class="status-tag active">' + tr('status_open') + '</span>'
            : '<span class="status-tag closed">' + tr('status_closed') + '</span>';

        return '<div class="col-md-6 col-xl-4">' +
            '<div class="card-panel p-3 h-100 d-flex flex-column justify-content-between">' +
                '<div>' +
                    '<div class="d-flex justify-content-between align-items-center mb-2">' +
                        '<span class="badge-course">' + escapeStr(t.courseCode) + ' • ' + escapeStr(t.groupCode) + '</span>' +
                        stTag +
                    '</div>' +
                    '<h3 class="h6 fw-bold mb-1">' + escapeStr(t.title) + '</h3>' +
                    '<p class="small text-muted mb-3">' + escapeStr(t.brief || '-') + '</p>' +
                '</div>' +
                '<div class="pt-2 border-top">' +
                    '<div class="d-flex justify-content-between small mb-2">' +
                        '<span class="text-muted">' + catText + ' • <strong>' + Number(t.weight || 0) + '%</strong></span>' +
                        '<span class="fw-semibold">' + tr('lbl_due') + ' ' + fmtDate(t.dueDate) + '</span>' +
                    '</div>' +
                    '<div class="d-flex justify-content-between align-items-center">' +
                        '<span class="small text-muted"><i class="bi bi-folder-check me-1"></i>' + counts.received + '/' + counts.total + ' ' + tr('lbl_sub_count') + '</span>' +
                        '<div class="btn-group btn-group-sm">' +
                            '<button type="button" class="btn btn-outline-uitm" onclick="openEditTask(\'' + t.id + '\')"><i class="bi bi-pencil-square"></i></button>' +
                            '<button type="button" class="btn btn-outline-danger" onclick="removeTask(\'' + t.id + '\')"><i class="bi bi-trash"></i></button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>';
    }).join('');
}

function saveTaskForm() {
    const editId = document.getElementById('editTaskId').value;
    const courseCode = document.getElementById('taskCourseInput').value;
    const groupCode = document.getElementById('taskGroupInput').value.trim() || 'CDIM2625A';
    const title = document.getElementById('taskTitleInput').value.trim();
    const category = document.getElementById('taskCategoryInput').value;
    const weight = Math.max(1, Math.min(100, parseFloat(document.getElementById('taskWeightInput').value) || 20));
    const dueDate = document.getElementById('taskDueInput').value;
    const status = document.getElementById('taskStatusInput').value;
    const brief = document.getElementById('taskBriefInput').value.trim();

    if (!title || !dueDate) return;

    const tasks = readStore(DB_KEYS.TASKS, []);
    if (editId) {
        const idx = tasks.findIndex(function (x) { return x.id === editId; });
        if (idx !== -1) {
            tasks[idx] = {
                id: editId,
                courseCode: courseCode,
                groupCode: groupCode,
                title: title,
                category: category,
                weight: weight,
                dueDate: dueDate,
                status: status,
                brief: brief
            };
        }
    } else {
        tasks.unshift({
            id: 'ASG-' + Date.now(),
            courseCode: courseCode,
            groupCode: groupCode,
            title: title,
            category: category,
            weight: weight,
            dueDate: dueDate,
            status: status,
            brief: brief
        });
    }

    writeStore(DB_KEYS.TASKS, tasks);
    const modalInst = bootstrap.Modal.getInstance(document.getElementById('taskFormModal'));
    if (modalInst) modalInst.hide();
    renderTasksDirectory();
}

window.openEditTask = function (id) {
    const tasks = readStore(DB_KEYS.TASKS, []);
    const item = tasks.find(function (x) { return x.id === id; });
    if (!item) return;

    document.getElementById('editTaskId').value = item.id;
    document.getElementById('taskModalHeading').textContent = tr('mdl_task_edit');
    document.getElementById('taskCourseInput').value = item.courseCode;
    document.getElementById('taskGroupInput').value = item.groupCode || 'CDIM2625A';
    document.getElementById('taskTitleInput').value = item.title;
    document.getElementById('taskCategoryInput').value = item.category || 'Individu';
    document.getElementById('taskWeightInput').value = item.weight;
    document.getElementById('taskDueInput').value = item.dueDate;
    document.getElementById('taskStatusInput').value = item.status || 'active';
    document.getElementById('taskBriefInput').value = item.brief || '';

    bootstrap.Modal.getOrCreateInstance(document.getElementById('taskFormModal')).show();
};

window.removeTask = function (id) {
    if (!confirm(tr('confirm_del_task'))) return;
    const tasks = readStore(DB_KEYS.TASKS, []);
    writeStore(DB_KEYS.TASKS, tasks.filter(function (x) { return x.id !== id; }));
    renderTasksDirectory();
};
