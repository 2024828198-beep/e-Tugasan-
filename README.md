# e-Tugasan KPPIM - Course Assignment Submission & Grading Portal

## Student & Course Details
- **Student Name:** 	NOOR SYAHIRAH BINTI NASIR
- **Student ID:** 2024828198
- **Course:** IMS566 - Advanced Web Design Development and Content Management
- **Assessment:** Individual Assignment (20%)
- **Browser Compatibility:** Google Chrome (Desktop & Mobile Responsive)
- **Live Website (GitHub Pages):** https://2024828198-beep.github.io/e-Tugasan-/
- **GitHub Repository:** https://github.com/2024828198-beep/e-Tugasan-

---

## 1. Project Description
**e-Tugasan KPPIM** is a web application prototype built for lecturers to manage course assignments, monitor student submission statuses, review project deliverables, and record rubric marks across Information Management subjects (`IMS566`, `IMS565`, `IMS564`, and `IMS560`).

The interface uses a UiTM purple colour theme with a sticky top navigation bar, Light / Dark mode support, and an instant **BM | EN** language toggle.

---

## 2. Features Included
1. **Lecturer Authentication (`index.html` & `register.html`)**
   - Simulated staff login using hardcoded credentials and `localStorage` session checking.
   - Displays clear validation feedback alerts when fields are left blank or credentials are invalid.
   - Includes a staff registration form (`register.html`) to create additional lecturer accounts.
2. **Responsive Top Navigation, Language Switcher & Dark Mode (`js/i18n.js`)**
   - Consistent sticky top navigation bar across all internal pages with mobile hamburger menu support.
   - Live **BM | EN** language switcher and **Light / Dark Mode** button that update page content and chart themes without reloading.
3. **Automated Assessment Dashboard (`dashboard.html`)**
   - Read-only KPI summary cards calculated directly from active assignments and student submission records.
   - Quick lists for upcoming assignment deadlines and recent ungraded student submissions.
4. **Data Visualisation (`Chart.js`)**
   - **Doughnut Chart:** Breakdown of student submissions (*On-Time*, *Late*, and *Missing*).
   - **Vertical Bar Chart:** Comparison of average graded scores (%) and submission completion rates (%) by course code.
5. **Data View Page 1 - Course Assignments Directory (`tugasan.html`)**
   - Create, edit, delete, search, and filter course assignments by course code or open/closed status.
   - Includes a view switcher to toggle between **Table View** and **Card Grid View**.
6. **Data View Page 2 - Student Submissions & Rubric Grading (`serahan.html`)**
   - Search submissions by student name, UiTM matric number, or file name, and filter by assignment or grading status.
   - Log student submissions with GitHub repository links and file attachments (`IndexedDB`).
   - **Review & Grade Modal:** Inspect student deliverables, enter marks with range validation, auto-calculate UiTM letter grades (`A` to `D`), and print an A4 PDF Course Marksheet in Google Chrome.

---

## 3. Instructions to Test Login
1. Open the live GitHub Pages link (or open `index.html` locally) using **Google Chrome**.
2. Enter the default lecturer account credentials below:
   - **Username:** `ADMIN@123`
   - **Password:** `ADMIN@123`
3. Click **Log Masuk Portal / Sign In to Portal** to access `dashboard.html`.
4. *(Optional)* Enter an incorrect password first to verify the error feedback message, or register a new account on `register.html`.

---

## 4. Frameworks & Libraries Used
- **Bootstrap 5.3.3** - Responsive grid layout, sticky navbar, tables, forms, and scrollable modals.
- **Tailwind CSS (CDN with `tw-` prefix)** - Utility classes for spacing, rounded corners, and typography accents alongside Bootstrap.
- **Bootstrap Icons 1.11.3** - Vector UI icons.
- **Chart.js 4.4.3** - Interactive Doughnut and Vertical Bar charts on the dashboard.
- **Google Fonts (`Poppins`)** - Clean sans-serif typography.
- **Vanilla JavaScript (`localStorage` & `IndexedDB`)** - Client-side data persistence, language translation, and theme state.
