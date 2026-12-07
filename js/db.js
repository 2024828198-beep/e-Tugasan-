// Pengurusan data localStorage & IndexedDB untuk portal e-Tugasan

const DB_KEYS = {
    USERS: 'etugasan_users_v2',
    SESSION: 'etugasan_session_v2',
    TASKS: 'etugasan_tasks_v2',
    SUBS: 'etugasan_subs_v2',
    LANG: 'etugasan_lang_v2',
    THEME: 'etugasan_theme_v2'
};

const COURSES_INFO = {
    IMS566: 'Advanced Web Design Development & Content Management',
    IMS565: 'Information System Project Management',
    IMS564: 'User Experience (UX) Design',
    IMS560: 'Advanced Database Management System'
};

const memCache = {};

function readStore(key, defaultVal) {
    try {
        const raw = window.localStorage.getItem(key);
        if (raw === null || raw === undefined) {
            return memCache[key] !== undefined ? memCache[key] : defaultVal;
        }
        return JSON.parse(raw);
    } catch (e) {
        return memCache[key] !== undefined ? memCache[key] : defaultVal;
    }
}

function writeStore(key, val) {
    memCache[key] = val;
    try {
        window.localStorage.setItem(key, JSON.stringify(val));
        return true;
    } catch (e) {
        return false;
    }
}

function removeStore(key) {
    delete memCache[key];
    try {
        window.localStorage.removeItem(key);
    } catch (e) {}
}

// IndexedDB ringkas untuk simpan lampiran fail pelajar (PDF / gambar)
const FILE_DB_NAME = 'eTugasanFilesDB';
const FILE_STORE = 'submitted_files';

function openFileDB() {
    return new Promise(function (resolve) {
        if (!window.indexedDB) {
            resolve(null);
            return;
        }
        try {
            const req = window.indexedDB.open(FILE_DB_NAME, 1);
            req.onupgradeneeded = function (ev) {
                const db = ev.target.result;
                if (!db.objectStoreNames.contains(FILE_STORE)) {
                    db.createObjectStore(FILE_STORE, { keyPath: 'fileId' });
                }
            };
            req.onsuccess = function (ev) { resolve(ev.target.result); };
            req.onerror = function () { resolve(null); };
        } catch (err) {
            resolve(null);
        }
    });
}

async function saveSubmittedFile(fileId, fileName, fileType, dataUrl) {
    const db = await openFileDB();
    if (!db) return false;
    return new Promise(function (resolve) {
        try {
            const tx = db.transaction(FILE_STORE, 'readwrite');
            tx.objectStore(FILE_STORE).put({
                fileId: fileId,
                fileName: fileName,
                fileType: fileType || 'application/octet-stream',
                dataUrl: dataUrl
            });
            tx.oncomplete = function () { resolve(true); };
            tx.onerror = function () { resolve(false); };
        } catch (err) {
            resolve(false);
        }
    });
}

async function getSubmittedFile(fileId) {
    if (!fileId) return null;
    const db = await openFileDB();
    if (!db) return null;
    return new Promise(function (resolve) {
        try {
            const tx = db.transaction(FILE_STORE, 'readonly');
            const req = tx.objectStore(FILE_STORE).get(fileId);
            req.onsuccess = function () { resolve(req.result || null); };
            req.onerror = function () { resolve(null); };
        } catch (err) {
            resolve(null);
        }
    });
}

// Format tarikh YYYY-MM-DD kepada DD/MM/YYYY
function fmtDate(isoStr) {
    if (!isoStr) return '-';
    const p = String(isoStr).split('-');
    if (p.length !== 3) return isoStr;
    return p[2] + '/' + p[1] + '/' + p[0];
}

// Kira gred huruf UiTM berdasarkan peratus markah
function calcUiTMGrade(score, maxWeight) {
    if (score === null || score === undefined || score === '' || !maxWeight) return '-';
    const pct = (parseFloat(score) / parseFloat(maxWeight)) * 100;
    if (isNaN(pct)) return '-';
    if (pct >= 80) return 'A';
    if (pct >= 75) return 'A-';
    if (pct >= 70) return 'B+';
    if (pct >= 65) return 'B';
    if (pct >= 60) return 'B-';
    if (pct >= 55) return 'C+';
    if (pct >= 50) return 'C';
    return 'D';
}

function escapeStr(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Data contoh tugasan kursus
function getDefaultTasks() {
    return [
        {
            id: 'ASG-101',
            courseCode: 'IMS566',
            title: 'Individual Web Application Prototype',
            category: 'Individu',
            groupCode: 'CDIM2625A',
            weight: 20,
            dueDate: '2026-12-14',
            status: 'active',
            brief: 'Bangunkan antaramuka aplikasi web responsif menggunakan Bootstrap 5 / Tailwind CSS dan Chart.js serta terbitkan ke GitHub Pages.'
        },
        {
            id: 'ASG-102',
            courseCode: 'IMS566',
            title: 'UI/UX Wireframe & Content Audit',
            category: 'Individu',
            groupCode: 'CDIM2625A',
            weight: 10,
            dueDate: '2026-11-22',
            status: 'closed',
            brief: 'Sediakan analisis struktur kandungan laman web dan lakaran wireframe bagi paparan desktop serta mudah alih.'
        },
        {
            id: 'ASG-103',
            courseCode: 'IMS565',
            title: 'Project Charter & WBS Schedule',
            category: 'Kumpulan',
            groupCode: 'CDIM2625B',
            weight: 25,
            dueDate: '2026-12-11',
            status: 'active',
            brief: 'Dokumentasi skop projek sistem maklumat lengkap bersama pecahan kerja (WBS) dan carta perancangan.'
        },
        {
            id: 'ASG-104',
            courseCode: 'IMS564',
            title: 'Heuristic Evaluation & Usability Report',
            category: 'Kumpulan',
            groupCode: 'CDIM2625A',
            weight: 20,
            dueDate: '2026-12-18',
            status: 'active',
            brief: 'Laporan penilaian kebolehgunaan prototaip berdasarkan 10 prinsip heuristik Nielsen bersama 5 pengguna.'
        },
        {
            id: 'ASG-105',
            courseCode: 'IMS560',
            title: 'Normalized ERD & SQL Stored Procedures',
            category: 'Individu',
            groupCode: 'CDIM2625B',
            weight: 15,
            dueDate: '2026-11-28',
            status: 'closed',
            brief: 'Reka bentuk skema pangkalan data 3NF berserta skrip SQL trigger, view dan stored procedure.'
        },
        {
            id: 'ASG-106',
            courseCode: 'IMS565',
            title: 'IT Risk Mitigation Slide Deck',
            category: 'Individu',
            groupCode: 'CDIM2625B',
            weight: 10,
            dueDate: '2026-12-21',
            status: 'active',
            brief: 'Pembentangan ringkas pelan pengurusan risiko dan kawalan kualiti pembangunan sistem.'
        }
    ];
}

// Data contoh serahan pelajar merentas kursus & status
function getDefaultSubmissions() {
    return [
        {
            id: 'SUB-501',
            taskId: 'ASG-101',
            studentName: 'Ahmad Faris bin Zulkarnain',
            matricNo: '2024418922',
            groupCode: 'CDIM2625A',
            submittedDate: '2026-12-06',
            submitStatus: 'ontime',
            fileName: 'IMS566_Faris_WebPrototype.zip',
            repoLink: 'https://github.com/fariszul/ims566-tasktracker',
            fileId: '',
            graded: true,
            score: 18.5,
            feedback: 'Susun atur sangat kemas, carta berfungsi dengan baik dan kod teratur.'
        },
        {
            id: 'SUB-502',
            taskId: 'ASG-101',
            studentName: 'Nur Aina Sofea binti Mazlan',
            matricNo: '2024651034',
            groupCode: 'CDIM2625A',
            submittedDate: '2026-12-07',
            submitStatus: 'ontime',
            fileName: 'AinaSofea_IMS566_Portal.zip',
            repoLink: 'https://github.com/ainasofea/clinic-portal-ims566',
            fileId: '',
            graded: false,
            score: null,
            feedback: ''
        },
        {
            id: 'SUB-503',
            taskId: 'ASG-101',
            studentName: 'Muhammad Danish Hakim bin Rosli',
            matricNo: '2024298714',
            groupCode: 'CDIM2625A',
            submittedDate: '',
            submitStatus: 'missing',
            fileName: '',
            repoLink: '',
            fileId: '',
            graded: false,
            score: null,
            feedback: 'Belum menghantar pautan repositori.'
        },
        {
            id: 'SUB-504',
            taskId: 'ASG-102',
            studentName: 'Siti Hajar binti Kamarudin',
            matricNo: '2024883102',
            groupCode: 'CDIM2625A',
            submittedDate: '2026-11-21',
            submitStatus: 'ontime',
            fileName: 'Wireframe_Audit_SitiHajar.pdf',
            repoLink: '',
            fileId: '',
            graded: true,
            score: 9.0,
            feedback: 'Analisis kandungan tepat dan lakaran mudah alih jelas.'
        },
        {
            id: 'SUB-505',
            taskId: 'ASG-102',
            studentName: 'Amirul Hafiz bin Shamsul',
            matricNo: '2024512908',
            groupCode: 'CDIM2625A',
            submittedDate: '2026-11-24',
            submitStatus: 'late',
            fileName: 'Amirul_UI_Wireframe.pdf',
            repoLink: '',
            fileId: '',
            graded: true,
            score: 7.0,
            feedback: 'Penghantaran lewat 2 hari, bahagian metadata perlu diperbaiki.'
        },
        {
            id: 'SUB-506',
            taskId: 'ASG-103',
            studentName: 'Kumpulan 2 - Nurul Izzah & Rakan',
            matricNo: '2024739204',
            groupCode: 'CDIM2625B',
            submittedDate: '2026-12-06',
            submitStatus: 'ontime',
            fileName: 'Kump2_ProjectCharter_WBS.pdf',
            repoLink: '',
            fileId: '',
            graded: true,
            score: 21.5,
            feedback: 'Pecahan WBS lengkap dengan anggaran kos yang realistik.'
        },
        {
            id: 'SUB-507',
            taskId: 'ASG-103',
            studentName: 'Kumpulan 4 - Syafiq Aiman & Rakan',
            matricNo: '2024301846',
            groupCode: 'CDIM2625B',
            submittedDate: '2026-12-07',
            submitStatus: 'ontime',
            fileName: 'G4_IMS565_Charter.pdf',
            repoLink: '',
            fileId: '',
            graded: false,
            score: null,
            feedback: ''
        },
        {
            id: 'SUB-508',
            taskId: 'ASG-104',
            studentName: 'Kumpulan 1 - Farah Nabila & Rakan',
            matricNo: '2024910452',
            groupCode: 'CDIM2625A',
            submittedDate: '2026-12-07',
            submitStatus: 'ontime',
            fileName: 'UX_Heuristic_Report_G1.pdf',
            repoLink: '',
            fileId: '',
            graded: true,
            score: 17.0,
            feedback: 'Dapatan ujian pengguna dipersembahkan dengan jelas.'
        },
        {
            id: 'SUB-509',
            taskId: 'ASG-104',
            studentName: 'Kumpulan 3 - Khairul Anuar & Rakan',
            matricNo: '2024604218',
            groupCode: 'CDIM2625A',
            submittedDate: '',
            submitStatus: 'missing',
            fileName: '',
            repoLink: '',
            fileId: '',
            graded: false,
            score: null,
            feedback: ''
        },
        {
            id: 'SUB-510',
            taskId: 'ASG-105',
            studentName: 'Wan Nurul Hidayah binti Wan Aziz',
            matricNo: '2024184520',
            groupCode: 'CDIM2625B',
            submittedDate: '2026-11-27',
            submitStatus: 'ontime',
            fileName: 'IMS560_ERD_SQL_Hidayah.sql',
            repoLink: '',
            fileId: '',
            graded: true,
            score: 13.5,
            feedback: 'Normalisasi 3NF betul dan semua stored procedure berjalan lancar.'
        },
        {
            id: 'SUB-511',
            taskId: 'ASG-105',
            studentName: 'Muhd Irfan Danial bin Othman',
            matricNo: '2024376190',
            groupCode: 'CDIM2625B',
            submittedDate: '2026-11-30',
            submitStatus: 'late',
            fileName: 'Irfan_SQL_Dump.zip',
            repoLink: '',
            fileId: '',
            graded: true,
            score: 10.5,
            feedback: 'Lewat hantar, terdapat sedikit ralat foreign key pada jadual transaksi.'
        },
        {
            id: 'SUB-512',
            taskId: 'ASG-106',
            studentName: 'Nadia Natasya binti Mohd Noor',
            matricNo: '2024827364',
            groupCode: 'CDIM2625B',
            submittedDate: '2026-12-07',
            submitStatus: 'ontime',
            fileName: 'Risk_Mitigation_Nadia.pdf',
            repoLink: '',
            fileId: '',
            graded: false,
            score: null,
            feedback: ''
        }
    ];
}

// Simpan data awal jika pertama kali dibuka di pelayar
function setupInitialData() {
    if (!readStore(DB_KEYS.USERS, null)) {
        writeStore(DB_KEYS.USERS, [
            {
                username: 'ADMIN@123',
                password: 'ADMIN@123',
                fullName: 'Dr. Nurul Huda binti Razak',
                staffId: '298104',
                faculty: 'KPPIM, UiTM'
            }
        ]);
    }
    if (!readStore(DB_KEYS.TASKS, null)) {
        writeStore(DB_KEYS.TASKS, getDefaultTasks());
    }
    if (!readStore(DB_KEYS.SUBS, null)) {
        writeStore(DB_KEYS.SUBS, getDefaultSubmissions());
    }
}
