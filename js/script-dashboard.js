// Logik kiraan KPI automatik dan visualisasi Chart.js pada papan pemuka

let donutChartObj = null;
let barChartObj = null;

document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('dashPageRoot')) return;

    refreshDashboardView();

    window.addEventListener('portalLangChanged', refreshDashboardView);
    window.addEventListener('portalThemeChanged', refreshDashboardView);
});

function refreshDashboardView() {
    const tasks = readStore(DB_KEYS.TASKS, []);
    const subs = readStore(DB_KEYS.SUBS, []);

    const taskMap = {};
    tasks.forEach(function (t) { taskMap[t.id] = t; });

    // 1. Kira angka kad ringkasan KPI
    const openTasksCount = tasks.filter(function (t) { return t.status === 'active'; }).length;
    const ontimeCount = subs.filter(function (s) { return s.submitStatus === 'ontime'; }).length;
    const lateCount = subs.filter(function (s) { return s.submitStatus === 'late'; }).length;
    const missingCount = subs.filter(function (s) { return s.submitStatus === 'missing'; }).length;

    const receivedCount = ontimeCount + lateCount;
    const subRatePct = subs.length > 0 ? Math.round((receivedCount / subs.length) * 100) : 0;

    // Kira purata peratus markah bagi serahan yang telah dinilai
    const gradedSubs = subs.filter(function (s) {
        return s.graded && s.score !== null && taskMap[s.taskId];
    });

    let avgPct = 0;
    if (gradedSubs.length > 0) {
        const sumPct = gradedSubs.reduce(function (acc, s) {
            const maxW = parseFloat(taskMap[s.taskId].weight) || 20;
            return acc + ((parseFloat(s.score) || 0) / maxW) * 100;
        }, 0);
        avgPct = Math.round(sumPct / gradedSubs.length);
    }

    const waitingGradeCount = subs.filter(function (s) {
        return s.submitStatus !== 'missing' && !s.graded;
    }).length;

    document.getElementById('kpiTotalTasks').textContent = tasks.length;
    document.getElementById('kpiOpenTasksSub').textContent = openTasksCount + ' ' + tr('kpi_1_sub');

    document.getElementById('kpiSubmitted').textContent = receivedCount + ' / ' + subs.length;
    document.getElementById('kpiSubmitRateSub').textContent = subRatePct + '% ' + tr('kpi_2_sub');

    document.getElementById('kpiAttention').textContent = lateCount + missingCount;
    document.getElementById('kpiAttentionSub').textContent = tr('kpi_3_sub');

    document.getElementById('kpiAvgScore').textContent = avgPct + '%';
    document.getElementById('kpiPendingSub').textContent = waitingGradeCount + ' ' + tr('kpi_4_sub');

    // 2. Lukis carta Doughnut & Bar
    drawDashboardCharts(tasks, subs, taskMap, ontimeCount, lateCount, missingCount);

    // 3. Senarai serahan menunggu semakan & tarikh akhir aktif
    renderPendingList(subs, taskMap);
    renderDeadlinesList(tasks);
}

function drawDashboardCharts(tasks, subs, taskMap, ontimeCount, lateCount, missingCount) {
    if (typeof Chart === 'undefined') return;

    const isDark = getTheme() === 'dark';
    const labelColor = isDark ? '#DDD6FE' : '#334155';
    const gridColor = isDark ? 'rgba(167, 139, 250, 0.14)' : 'rgba(100, 116, 139, 0.15)';

    // Carta 1: Doughnut Status Penghantaran
    const donutCanvas = document.getElementById('statusDonutChart');
    if (donutCanvas) {
        if (donutChartObj) donutChartObj.destroy();
        donutChartObj = new Chart(donutCanvas, {
            type: 'doughnut',
            data: {
                labels: [tr('chart_lbl_ontime'), tr('chart_lbl_late'), tr('chart_lbl_missing')],
                datasets: [{
                    data: [ontimeCount, lateCount, missingCount],
                    backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
                    borderColor: isDark ? '#1C1929' : '#FFFFFF',
                    borderWidth: 3,
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '64%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: labelColor,
                            padding: 16,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    // Carta 2: Vertical Bar Mengikut Kod Kursus
    const courseCodes = Object.keys(COURSES_INFO);
    const avgScoresByCourse = [];
    const subRatesByCourse = [];

    courseCodes.forEach(function (code) {
        const courseTaskIds = tasks
            .filter(function (t) { return t.courseCode === code; })
            .map(function (t) { return t.id; });

        const cSubs = subs.filter(function (s) {
            return courseTaskIds.indexOf(s.taskId) !== -1;
        });

        if (cSubs.length === 0) {
            avgScoresByCourse.push(0);
            subRatesByCourse.push(0);
            return;
        }

        const received = cSubs.filter(function (s) { return s.submitStatus !== 'missing'; }).length;
        subRatesByCourse.push(Math.round((received / cSubs.length) * 100));

        const graded = cSubs.filter(function (s) { return s.graded && s.score !== null; });
        if (graded.length === 0) {
            avgScoresByCourse.push(0);
        } else {
            const totalPct = graded.reduce(function (sum, s) {
                const w = taskMap[s.taskId] ? parseFloat(taskMap[s.taskId].weight) : 20;
                return sum + ((parseFloat(s.score) || 0) / (w || 20)) * 100;
            }, 0);
            avgScoresByCourse.push(Math.round(totalPct / graded.length));
        }
    });

    const barCanvas = document.getElementById('courseBarChart');
    if (barCanvas) {
        if (barChartObj) barChartObj.destroy();
        barChartObj = new Chart(barCanvas, {
            type: 'bar',
            data: {
                labels: courseCodes,
                datasets: [
                    {
                        label: tr('chart_ds_avg_score'),
                        data: avgScoresByCourse,
                        backgroundColor: isDark ? '#8B5CF6' : '#5B21B6',
                        borderRadius: 6,
                        barPercentage: 0.65
                    },
                    {
                        label: tr('chart_ds_sub_rate'),
                        data: subRatesByCourse,
                        backgroundColor: '#F59E0B',
                        borderRadius: 6,
                        barPercentage: 0.65
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: labelColor,
                            usePointStyle: true,
                            padding: 16
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: { color: labelColor },
                        grid: { display: false }
                    },
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            color: labelColor,
                            callback: function (v) { return v + '%'; }
                        },
                        grid: { color: gridColor }
                    }
                }
            }
        });
    }
}

function renderPendingList(subs, taskMap) {
    const box = document.getElementById('pendingGradingList');
    if (!box) return;

    const waiting = subs.filter(function (s) {
        return s.submitStatus !== 'missing' && !s.graded;
    }).slice(0, 4);

    if (waiting.length === 0) {
        box.innerHTML = '<div class="text-muted small py-3 text-center">' + tr('dash_no_pending') + '</div>';
        return;
    }

    box.innerHTML = waiting.map(function (s) {
        const task = taskMap[s.taskId] || { courseCode: 'IMS', title: '-' };
        return '<div class="d-flex justify-content-between align-items-center gap-2 py-2 border-bottom">' +
            '<div>' +
                '<div class="fw-semibold small">' + escapeStr(s.studentName) + ' <span class="text-muted">(' + escapeStr(s.matricNo) + ')</span></div>' +
                '<div class="small text-muted"><span class="badge-course me-1">' + escapeStr(task.courseCode) + '</span> ' + escapeStr(task.title) + '</div>' +
            '</div>' +
            '<a href="serahan.html?review=' + encodeURIComponent(s.id) + '" class="btn btn-sm btn-outline-uitm">' +
                '<i class="bi bi-check2-square me-1"></i>' + tr('btn_review_now') +
            '</a>' +
        '</div>';
    }).join('');
}

function renderDeadlinesList(tasks) {
    const box = document.getElementById('activeDeadlinesList');
    if (!box) return;

    const openList = tasks
        .filter(function (t) { return t.status === 'active'; })
        .sort(function (a, b) { return String(a.dueDate).localeCompare(String(b.dueDate)); });

    if (openList.length === 0) {
        box.innerHTML = '<div class="text-muted small py-3 text-center">' + tr('msg_no_tasks') + '</div>';
        return;
    }

    box.innerHTML = openList.map(function (t) {
        return '<div class="d-flex justify-content-between align-items-center gap-2 py-2 border-bottom">' +
            '<div>' +
                '<div class="d-flex align-items-center gap-2">' +
                    '<span class="badge-course">' + escapeStr(t.courseCode) + '</span>' +
                    '<span class="fw-semibold small">' + escapeStr(t.title) + '</span>' +
                '</div>' +
                '<small class="text-muted">' + escapeStr(t.groupCode) + ' • ' + tr('lbl_weight') + ' ' + t.weight + '%</small>' +
            '</div>' +
            '<div class="text-end small">' +
                '<span class="text-muted d-block" style="font-size:0.72rem;">' + tr('lbl_due') + '</span>' +
                '<strong class="text-primary">' + fmtDate(t.dueDate) + '</strong>' +
            '</div>' +
        '</div>';
    }).join('');
}
