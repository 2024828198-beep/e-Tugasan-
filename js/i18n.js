// Kawalan bahasa (BM / EN) dan mod paparan gelap (Light / Dark Mode)

const LANG_DICT = {
    bm: {
        // Tajuk tab pelayar
        page_title_login: 'Log Masuk Pensyarah | e-Tugasan UiTM',
        page_title_reg: 'Daftar Akaun Pensyarah | e-Tugasan UiTM',
        page_title_dash: 'Papan Pemuka | e-Tugasan UiTM',
        page_title_tasks: 'Senarai Tugasan Kursus | e-Tugasan UiTM',
        page_title_subs: 'Serahan & Pemarkahan Pelajar | e-Tugasan UiTM',

        // Navigasi atas & footer
        brand_subtitle: 'Portal Pensyarah KPPIM',
        nav_dashboard: 'Papan Pemuka',
        nav_assignments: 'Tugasan Kursus',
        nav_submissions: 'Serahan & Markah',
        btn_logout: 'Log Keluar',
        footer_text: 'Portal Pengurusan Serahan Tugasan & Pemarkahan Kursus • Projek Individu IMS566',
        footer_browser: 'Dioptimumkan untuk Google Chrome',

        // Halaman Log Masuk & Pendaftaran
        auth_pill: 'FAKULTI SAINS MAKLUMAT • KPPIM',
        auth_hero_title: 'Portal Pengurusan Tugasan & Pemarkahan Kursus',
        auth_hero_desc: 'Platform berpusat untuk pensyarah mengurus tarikh akhir tugasan, menyemak penghantaran fail pelajar, dan merekod markah penilaian secara sistematik.',
        auth_point_1: 'Pemantauan kadar serahan tepat masa, lewat dan belum dihantar mengikut kod kursus.',
        auth_point_2: 'Semakan lampiran fail atau pautan GitHub pelajar berserta kiraan gred automatik.',
        login_title: 'Log Masuk Pensyarah',
        login_desc: 'Masukkan ID Staf / Pengguna dan kata laluan anda untuk meneruskan.',
        lbl_user: 'ID Pengguna / Staf',
        ph_user: 'Masukkan ID pengguna',
        lbl_pass: 'Kata Laluan',
        ph_pass: 'Masukkan kata laluan',
        btn_login_submit: 'Log Masuk Portal',
        login_footer_q: 'Pensyarah baharu di sistem ini?',
        login_footer_link: 'Daftar Akaun Pensyarah',
        err_auth_empty: 'Sila lengkapkan kedua-dua ruangan ID Pengguna dan Kata Laluan.',
        err_auth_wrong: 'ID Pengguna atau Kata Laluan tidak tepat. Sila cuba semula.',

        reg_title: 'Pendaftaran Akaun Pensyarah',
        reg_desc: 'Lengkapkan maklumat di bawah untuk akses pengurusan kursus.',
        lbl_lect_name: 'Nama Penuh Pensyarah',
        ph_lect_name: 'Contoh: Encik Hafizuddin bin Omar',
        lbl_staff_no: 'No. Pekerja / Staf',
        ph_staff_no: 'Contoh: 301422',
        ph_reg_user: 'Contoh: hafiz_ims',
        ph_reg_pass: 'Sekurang-kurangnya 6 aksara',
        lbl_pass_confirm: 'Sahkan Kata Laluan',
        ph_pass_confirm: 'Taip semula kata laluan',
        btn_reg_submit: 'Daftar Akaun',
        reg_back_q: 'Sudah mempunyai akaun?',
        reg_back_link: 'Kembali ke Log Masuk',
        err_reg_incomplete: 'Sila isi kesemua ruangan wajib.',
        err_reg_short_pw: 'Kata laluan hendaklah sekurang-kurangnya 6 aksara.',
        err_reg_pw_mismatch: 'Pengesahan kata laluan tidak sepadan.',
        err_reg_taken: 'ID Pengguna tersebut telah wujud dalam rekod.',
        msg_reg_ok: 'Pendaftaran berjaya! Mengalihkan ke halaman log masuk...',

        // Papan Pemuka (Dashboard)
        dash_welcome_tag: 'Ringkasan Semester Semasa',
        dash_title: 'Papan Pemuka Penilaian Kursus',
        dash_subtitle: 'Statistik dikira secara automatik berdasarkan rekod tugasan aktif dan serahan pelajar.',
        btn_goto_subs: 'Semak Serahan Pelajar',
        kpi_1_label: 'Jumlah Tugasan Kursus',
        kpi_1_sub: 'tugasan masih dibuka',
        kpi_2_label: 'Serahan Diterima',
        kpi_2_sub: 'kadar penghantaran keseluruhan',
        kpi_3_label: 'Lewat / Belum Hantar',
        kpi_3_sub: 'perlu tindakan susulan',
        kpi_4_label: 'Purata Markah Dinilai',
        kpi_4_sub: 'serahan menunggu semakan',
        chart_donut_title: 'Pecahan Status Penghantaran Pelajar',
        chart_donut_sub: 'Perbandingan serahan tepat masa, lewat dan belum dihantar',
        chart_bar_title: 'Prestasi Purata & Serahan Mengikut Kursus',
        chart_bar_sub: 'Peratus purata markah (%) dan kadar penghantaran (%) setiap subjek',
        chart_lbl_ontime: 'Tepat Masa',
        chart_lbl_late: 'Lewat Hantar',
        chart_lbl_missing: 'Belum Hantar',
        chart_ds_avg_score: 'Purata Markah (%)',
        chart_ds_sub_rate: 'Kadar Serahan (%)',
        dash_pending_title: 'Serahan Terkini Menunggu Pemarkahan',
        dash_view_all: 'Lihat Semua',
        dash_deadlines_title: 'Tarikh Akhir Tugasan Aktif',
        dash_no_pending: 'Semua serahan yang diterima telah selesai dinilai.',
        lbl_due: 'Tarikh Akhir:',
        lbl_weight: 'Pemberat:',
        btn_review_now: 'Nilai',

        // Halaman Data 1: Senarai Tugasan Kursus (tugasan.html)
        tasks_title: 'Senarai Tugasan Kursus',
        tasks_subtitle: 'Urus maklumat tugasan, tarikh akhir penghantaran, dan pemberat markah mengikut kumpulan.',
        btn_new_task: 'Cipta Tugasan Baru',
        ph_search_task: 'Cari tajuk tugasan, kod kursus atau kumpulan...',
        opt_all_courses: 'Semua Kod Kursus',
        opt_all_task_status: 'Semua Status Tugasan',
        opt_status_active: 'Dibuka (Aktif)',
        opt_status_closed: 'Ditutup',
        view_table: 'Jadual',
        view_grid: 'Kad Grid',
        th_task_code: 'Kursus & Kumpulan',
        th_task_title: 'Tajuk & Arahan Tugasan',
        th_task_type: 'Kategori',
        th_task_weight: 'Pemberat',
        th_task_due: 'Tarikh Akhir',
        th_task_progress: 'Serahan',
        th_task_status: 'Status',
        th_task_action: 'Tindakan',
        cat_individual: 'Individu',
        cat_group: 'Kumpulan',
        status_open: 'Dibuka',
        status_closed: 'Ditutup',
        msg_no_tasks: 'Tiada rekod tugasan ditemui untuk tapisan ini.',
        lbl_sub_count: 'dihantar',
        mdl_task_add: 'Cipta Tugasan Kursus Baru',
        mdl_task_edit: 'Kemaskini Maklumat Tugasan',
        lbl_course_code: 'Kod Kursus',
        lbl_group_code: 'Kumpulan Kelas',
        lbl_task_name: 'Tajuk Tugasan',
        ph_task_name: 'Contoh: Laporan Kajian Kes UI/UX',
        lbl_task_cat: 'Jenis Penilaian',
        lbl_weight_pct: 'Pemberat Markah (%)',
        lbl_due_date: 'Tarikh Akhir Serahan',
        lbl_task_state: 'Status Semasa',
        lbl_task_brief: 'Arahan / Deskripsi Ringkas',
        ph_task_brief: 'Nyatakan keperluan format laporan atau pautan yang perlu dihantar...',
        btn_cancel: 'Batal',
        btn_save_task: 'Simpan Tugasan',
        confirm_del_task: 'Padam tugasan ini daripada senarai kursus?',

        // Halaman Data 2: Rekod Serahan & Pemarkahan Pelajar (serahan.html)
        subs_title: 'Rekod Serahan & Pemarkahan Pelajar',
        subs_subtitle: 'Semak fail penghantaran pelajar, rekod markah rubrik, dan cetak lembaran markah kursus.',
        btn_print_report: 'Cetak Laporan PDF',
        btn_add_sub: 'Rekod Serahan Baru',
        sub_kpi_total: 'Jumlah Rekod',
        sub_kpi_ontime: 'Tepat Masa',
        sub_kpi_late_miss: 'Lewat / Belum Hantar',
        sub_kpi_graded: 'Selesai Dinilai',
        ph_search_sub: 'Cari nama pelajar, no. matrik (2024...) atau fail...',
        opt_all_tasks: 'Semua Tugasan',
        opt_all_sub_status: 'Semua Status Serahan',
        opt_sub_ontime: 'Tepat Masa',
        opt_sub_late: 'Lewat Hantar',
        opt_sub_missing: 'Belum Hantar',
        opt_sub_graded: 'Telah Dinilai',
        opt_sub_ungraded: 'Belum Dinilai',
        th_sub_student: 'Pelajar & No. Matrik',
        th_sub_task: 'Kursus & Tugasan',
        th_sub_file: 'Fail / Pautan Serahan',
        th_sub_date: 'Tarikh & Status',
        th_sub_score: 'Markah & Gred',
        th_sub_action: 'Tindakan',
        badge_ungraded: 'Belum Dinilai',
        msg_no_file: 'Tiada lampiran',
        btn_grade: 'Semak & Markah',
        msg_no_subs: 'Tiada rekod serahan pelajar yang sepadan.',

        // Modal Rekod Serahan & Modal Pemarkahan
        mdl_add_sub_title: 'Tambah Rekod Serahan Pelajar',
        lbl_sel_task: 'Pilih Tugasan Kursus',
        lbl_stu_name: 'Nama Pelajar / Kumpulan',
        ph_stu_name: 'Contoh: Nurul Aina binti Kamal',
        lbl_matric: 'No. Matrik UiTM',
        ph_matric: 'Contoh: 2024556120',
        lbl_sub_date: 'Tarikh Dihantar',
        lbl_sub_status: 'Status Penghantaran',
        lbl_repo_url: 'Pautan GitHub / Live URL (Jika Ada)',
        lbl_upload_file: 'Muat Naik Fail Tugasan (PDF / ZIP / Gambar)',
        btn_save_sub: 'Simpan Serahan',

        mdl_grade_title: 'Semakan Serahan & Pemarkahan Rubrik',
        lbl_submitted_work: 'Lampiran & Pautan Kerja Pelajar:',
        lbl_input_score: 'Markah Diperoleh',
        lbl_auto_grade: 'Gred Automatik',
        lbl_feedback: 'Ulasan / Maklum Balas Pensyarah',
        ph_feedback: 'Tulis komen penambahbaikan atau kekuatan tugasan pelajar...',
        btn_save_grade: 'Simpan Markah',
        err_score_range: 'Markah mestilah di antara 0 hingga pemberat maksimum tugasan: ',
        confirm_del_sub: 'Padam rekod serahan pelajar ini?',
        print_sheet_heading: 'LEMBARAN MARKAH & REKOD SERAHAN TUGASAN PELAJAR',
        print_generated_on: 'Tarikh Cetakan:'
    },

    en: {
        // Browser Tab Titles
        page_title_login: 'Lecturer Login | e-Tugasan UiTM',
        page_title_reg: 'Lecturer Registration | e-Tugasan UiTM',
        page_title_dash: 'Dashboard | e-Tugasan UiTM',
        page_title_tasks: 'Course Assignments | e-Tugasan UiTM',
        page_title_subs: 'Student Submissions & Grading | e-Tugasan UiTM',

        // Top Navbar & Footer
        brand_subtitle: 'KPPIM Lecturer Portal',
        nav_dashboard: 'Dashboard',
        nav_assignments: 'Assignments',
        nav_submissions: 'Submissions & Grades',
        btn_logout: 'Logout',
        footer_text: 'Course Assignment Submission & Grading Portal • IMS566 Individual Project',
        footer_browser: 'Optimized for Google Chrome',

        // Login & Registration Pages
        auth_pill: 'FACULTY OF INFORMATION SCIENCE • KPPIM',
        auth_hero_title: 'Course Assignment & Rubric Grading Portal',
        auth_hero_desc: 'A centralized workspace for lecturers to manage assignment deadlines, inspect student project deliverables, and record assessment grades.',
        auth_point_1: 'Track on-time, late, and missing submissions across multiple course codes.',
        auth_point_2: 'Review attached files or GitHub links with automatic UiTM letter-grade calculation.',
        login_title: 'Lecturer Sign In',
        login_desc: 'Enter your Staff ID / Username and password to continue.',
        lbl_user: 'Username / Staff ID',
        ph_user: 'Enter username',
        lbl_pass: 'Password',
        ph_pass: 'Enter password',
        btn_login_submit: 'Sign In to Portal',
        login_footer_q: 'New lecturer on this platform?',
        login_footer_link: 'Register Lecturer Account',
        err_auth_empty: 'Please enter both your Username and Password.',
        err_auth_wrong: 'Incorrect Username or Password. Please try again.',

        reg_title: 'Lecturer Account Registration',
        reg_desc: 'Fill in your details below to access course management tools.',
        lbl_lect_name: 'Lecturer Full Name',
        ph_lect_name: 'e.g. Mr. Hafizuddin bin Omar',
        lbl_staff_no: 'Staff ID Number',
        ph_staff_no: 'e.g. 301422',
        ph_reg_user: 'e.g. hafiz_ims',
        ph_reg_pass: 'At least 6 characters',
        lbl_pass_confirm: 'Confirm Password',
        ph_pass_confirm: 'Re-enter password',
        btn_reg_submit: 'Create Account',
        reg_back_q: 'Already registered?',
        reg_back_link: 'Back to Sign In',
        err_reg_incomplete: 'Please complete all required fields.',
        err_reg_short_pw: 'Password must contain at least 6 characters.',
        err_reg_pw_mismatch: 'Password confirmation does not match.',
        err_reg_taken: 'That Username is already registered.',
        msg_reg_ok: 'Account created! Redirecting to sign in...',

        // Dashboard
        dash_welcome_tag: 'Current Semester Overview',
        dash_title: 'Course Assessment Dashboard',
        dash_subtitle: 'Metrics are computed automatically from active course assignments and student submissions.',
        btn_goto_subs: 'Review Submissions',
        kpi_1_label: 'Course Assignments',
        kpi_1_sub: 'currently open',
        kpi_2_label: 'Submissions Received',
        kpi_2_sub: 'overall submission rate',
        kpi_3_label: 'Late / Missing',
        kpi_3_sub: 'require follow-up',
        kpi_4_label: 'Average Graded Score',
        kpi_4_sub: 'awaiting grading',
        chart_donut_title: 'Student Submission Status Breakdown',
        chart_donut_sub: 'Proportion of on-time, late, and missing deliverables',
        chart_bar_title: 'Average Score & Submission Rate by Course',
        chart_bar_sub: 'Mean graded score (%) alongside submission completion (%) per subject',
        chart_lbl_ontime: 'On-Time',
        chart_lbl_late: 'Late',
        chart_lbl_missing: 'Missing',
        chart_ds_avg_score: 'Average Score (%)',
        chart_ds_sub_rate: 'Submission Rate (%)',
        dash_pending_title: 'Recent Submissions Awaiting Grading',
        dash_view_all: 'View All',
        dash_deadlines_title: 'Active Assignment Deadlines',
        dash_no_pending: 'All received submissions have been graded.',
        lbl_due: 'Due Date:',
        lbl_weight: 'Weightage:',
        btn_review_now: 'Grade',

        // Data View 1: Course Assignments (tugasan.html)
        tasks_title: 'Course Assignments Directory',
        tasks_subtitle: 'Manage assignment briefs, submission deadlines, and assessment weightages by class group.',
        btn_new_task: 'New Assignment',
        ph_search_task: 'Search assignment title, course code, or group...',
        opt_all_courses: 'All Course Codes',
        opt_all_task_status: 'All Assignment Statuses',
        opt_status_active: 'Open (Active)',
        opt_status_closed: 'Closed',
        view_table: 'Table',
        view_grid: 'Card Grid',
        th_task_code: 'Course & Group',
        th_task_title: 'Assignment Title & Brief',
        th_task_type: 'Category',
        th_task_weight: 'Weightage',
        th_task_due: 'Due Date',
        th_task_progress: 'Submissions',
        th_task_status: 'Status',
        th_task_action: 'Actions',
        cat_individual: 'Individual',
        cat_group: 'Group',
        status_open: 'Open',
        status_closed: 'Closed',
        msg_no_tasks: 'No assignments match your current filter.',
        lbl_sub_count: 'submitted',
        mdl_task_add: 'Create New Course Assignment',
        mdl_task_edit: 'Edit Assignment Details',
        lbl_course_code: 'Course Code',
        lbl_group_code: 'Class Group',
        lbl_task_name: 'Assignment Title',
        ph_task_name: 'e.g. UI/UX Case Study Report',
        lbl_task_cat: 'Assessment Type',
        lbl_weight_pct: 'Score Weightage (%)',
        lbl_due_date: 'Submission Due Date',
        lbl_task_state: 'Current Status',
        lbl_task_brief: 'Instructions / Short Brief',
        ph_task_brief: 'Specify report format or repository link requirements...',
        btn_cancel: 'Cancel',
        btn_save_task: 'Save Assignment',
        confirm_del_task: 'Delete this assignment from the course list?',

        // Data View 2: Student Submissions & Grading (serahan.html)
        subs_title: 'Student Submissions & Rubric Grading',
        subs_subtitle: 'Inspect uploaded student files, key in assessment marks, and print official course marksheets.',
        btn_print_report: 'Print PDF Report',
        btn_add_sub: 'Log Submission',
        sub_kpi_total: 'Total Records',
        sub_kpi_ontime: 'On-Time',
        sub_kpi_late_miss: 'Late / Missing',
        sub_kpi_graded: 'Graded',
        ph_search_sub: 'Search student name, matric ID (2024...), or filename...',
        opt_all_tasks: 'All Assignments',
        opt_all_sub_status: 'All Submission Statuses',
        opt_sub_ontime: 'On-Time',
        opt_sub_late: 'Late Submission',
        opt_sub_missing: 'Missing',
        opt_sub_graded: 'Graded',
        opt_sub_ungraded: 'Pending Grading',
        th_sub_student: 'Student & Matric ID',
        th_sub_task: 'Course & Assignment',
        th_sub_file: 'Submitted File / Link',
        th_sub_date: 'Date & Status',
        th_sub_score: 'Score & Grade',
        th_sub_action: 'Actions',
        badge_ungraded: 'Ungraded',
        msg_no_file: 'No attachment',
        btn_grade: 'Review & Grade',
        msg_no_subs: 'No matching student submissions found.',

        // Modals for Submissions & Grading
        mdl_add_sub_title: 'Log Student Submission Record',
        lbl_sel_task: 'Select Course Assignment',
        lbl_stu_name: 'Student / Group Name',
        ph_stu_name: 'e.g. Nurul Aina binti Kamal',
        lbl_matric: 'UiTM Matric Number',
        ph_matric: 'e.g. 2024556120',
        lbl_sub_date: 'Submission Date',
        lbl_sub_status: 'Submission Status',
        lbl_repo_url: 'GitHub / Live Project URL (Optional)',
        lbl_upload_file: 'Attach Deliverable File (PDF / ZIP / Image)',
        btn_save_sub: 'Save Submission',

        mdl_grade_title: 'Deliverable Review & Rubric Grading',
        lbl_submitted_work: 'Student Attachment & Project Link:',
        lbl_input_score: 'Awarded Marks',
        lbl_auto_grade: 'Auto Letter Grade',
        lbl_feedback: 'Lecturer Feedback / Remarks',
        ph_feedback: 'Write constructive remarks on code quality, design, or documentation...',
        btn_save_grade: 'Save Grade',
        err_score_range: 'Marks must be between 0 and the maximum assignment weightage: ',
        confirm_del_sub: 'Delete this student submission record?',
        print_sheet_heading: 'COURSE ASSIGNMENT SUBMISSION & GRADING MARKSHEET',
        print_generated_on: 'Printed On:'
    }
};

function getLang() {
    const saved = readStore(DB_KEYS.LANG, 'bm');
    return saved === 'en' ? 'en' : 'bm';
}

function tr(key) {
    const lang = getLang();
    if (LANG_DICT[lang] && LANG_DICT[lang][key] !== undefined) {
        return LANG_DICT[lang][key];
    }
    return (LANG_DICT.bm && LANG_DICT.bm[key] !== undefined) ? LANG_DICT.bm[key] : key;
}

function updateDomLanguage(lang) {
    document.documentElement.lang = (lang === 'en') ? 'en' : 'ms';

    const titleKey = document.body ? document.body.getAttribute('data-title-key') : '';
    if (titleKey) {
        document.title = tr(titleKey);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const k = el.getAttribute('data-i18n');
        if (k) el.textContent = tr(k);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        const k = el.getAttribute('data-i18n-placeholder');
        if (k) el.placeholder = tr(k);
    });

    document.querySelectorAll('.js-lang-switch').forEach(function (btn) {
        const active = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('active', active);
    });
}

function switchLanguage(lang) {
    const next = (lang === 'en') ? 'en' : 'bm';
    writeStore(DB_KEYS.LANG, next);
    updateDomLanguage(next);
    window.dispatchEvent(new CustomEvent('portalLangChanged', { detail: { lang: next } }));
}

// Pengurusan tema cerah / gelap (Light & Dark Mode)
function getTheme() {
    return readStore(DB_KEYS.THEME, 'light') === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

    document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
        btn.innerHTML = isDark
            ? '<i class="bi bi-sun-fill"></i>'
            : '<i class="bi bi-moon-stars-fill"></i>';
        btn.setAttribute('title', isDark ? 'Light Mode' : 'Dark Mode');
    });
}

function togglePortalTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    writeStore(DB_KEYS.THEME, next);
    applyTheme(next);
    window.dispatchEvent(new CustomEvent('portalThemeChanged', { detail: { theme: next } }));
}

// Pasang tema awal sebelum DOM siap supaya tidak berkelip putih
applyTheme(getTheme());

document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getTheme());
    updateDomLanguage(getLang());

    document.querySelectorAll('.js-lang-switch').forEach(function (btn) {
        btn.addEventListener('click', function () {
            switchLanguage(this.getAttribute('data-lang'));
        });
    });

    document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
        btn.addEventListener('click', togglePortalTheme);
    });
});
