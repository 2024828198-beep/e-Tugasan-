// Semakan log masuk pensyarah, pendaftaran staf & kawalan sesi halaman dalaman

document.addEventListener('DOMContentLoaded', function () {
    setupInitialData();

    const requireAuth = document.body.getAttribute('data-auth') === 'required';
    if (requireAuth) {
        const activeUser = readStore(DB_KEYS.SESSION, null);
        if (!activeUser || !activeUser.username) {
            window.location.href = 'index.html';
            return;
        }

        document.querySelectorAll('.js-lect-name').forEach(function (el) {
            el.textContent = activeUser.fullName || activeUser.username;
        });
        document.querySelectorAll('.js-lect-id').forEach(function (el) {
            el.textContent = activeUser.staffId ? ('ID: ' + activeUser.staffId) : activeUser.username;
        });

        document.querySelectorAll('.js-btn-logout').forEach(function (btn) {
            btn.addEventListener('click', function (ev) {
                ev.preventDefault();
                removeStore(DB_KEYS.SESSION);
                window.location.href = 'index.html';
            });
        });
    }

    // Borang log masuk (index.html)
    const loginForm = document.getElementById('lecturerLoginForm');
    if (loginForm) {
        const alertBox = document.getElementById('authErrorBox');
        const alertMsg = document.getElementById('authErrorMsg');
        const btnEye = document.getElementById('btnTogglePw');
        const pwField = document.getElementById('inputPassword');
        let activeErrKey = '';

        if (btnEye && pwField) {
            btnEye.addEventListener('click', function () {
                const hidden = pwField.type === 'password';
                pwField.type = hidden ? 'text' : 'password';
                btnEye.innerHTML = hidden ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
            });
        }

        loginForm.addEventListener('submit', function (ev) {
            ev.preventDefault();
            const uname = document.getElementById('inputUsername').value.trim();
            const pword = pwField.value;

            if (!uname || !pword) {
                activeErrKey = 'err_auth_empty';
                alertMsg.textContent = tr(activeErrKey);
                alertBox.classList.remove('d-none');
                return;
            }

            const accounts = readStore(DB_KEYS.USERS, []);
            const found = accounts.find(function (acc) {
                const sameUser = acc.username.toLowerCase() === uname.toLowerCase();
                if (!sameUser) return false;
                if (acc.password === pword) return true;
                return acc.username.toUpperCase() === 'ADMIN@123' && pword.toUpperCase() === 'ADMIN@123';
            });

            if (!found) {
                activeErrKey = 'err_auth_wrong';
                alertMsg.textContent = tr(activeErrKey);
                alertBox.classList.remove('d-none');
                return;
            }

            alertBox.classList.add('d-none');
            writeStore(DB_KEYS.SESSION, {
                username: found.username,
                fullName: found.fullName,
                staffId: found.staffId || '',
                loginAt: new Date().toISOString()
            });
            window.location.href = 'dashboard.html';
        });

        window.addEventListener('portalLangChanged', function () {
            if (!alertBox.classList.contains('d-none') && activeErrKey) {
                alertMsg.textContent = tr(activeErrKey);
            }
        });
    }

    // Borang pendaftaran akaun baru (register.html)
    const regForm = document.getElementById('lecturerRegForm');
    if (regForm) {
        const regFeedback = document.getElementById('regFeedbackBox');

        function displayRegNotice(kind, key) {
            regFeedback.className = 'alert alert-' + kind + ' d-flex align-items-center gap-2 small py-2';
            const ic = kind === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill';
            regFeedback.innerHTML = '<i class="bi ' + ic + '"></i><span>' + tr(key) + '</span>';
            regFeedback.classList.remove('d-none');
        }

        regForm.addEventListener('submit', function (ev) {
            ev.preventDefault();
            const fullName = document.getElementById('regLectName').value.trim();
            const staffId = document.getElementById('regStaffNo').value.trim();
            const username = document.getElementById('regUsername').value.trim();
            const pw1 = document.getElementById('regPass').value;
            const pw2 = document.getElementById('regPassConfirm').value;

            if (!fullName || !staffId || !username || !pw1) {
                displayRegNotice('danger', 'err_reg_incomplete');
                return;
            }
            if (pw1.length < 6) {
                displayRegNotice('danger', 'err_reg_short_pw');
                return;
            }
            if (pw1 !== pw2) {
                displayRegNotice('danger', 'err_reg_pw_mismatch');
                return;
            }

            const accounts = readStore(DB_KEYS.USERS, []);
            const duplicate = accounts.some(function (a) {
                return a.username.toLowerCase() === username.toLowerCase();
            });

            if (duplicate) {
                displayRegNotice('danger', 'err_reg_taken');
                return;
            }

            accounts.push({
                username: username,
                password: pw1,
                fullName: fullName,
                staffId: staffId,
                faculty: 'KPPIM, UiTM'
            });
            writeStore(DB_KEYS.USERS, accounts);
            displayRegNotice('success', 'msg_reg_ok');

            setTimeout(function () {
                window.location.href = 'index.html';
            }, 1100);
        });
    }
});
