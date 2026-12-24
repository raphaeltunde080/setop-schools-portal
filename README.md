# SETOP SCHOOLS Digital Portal — complete front-end package

This package contains the updated responsive portal interface and the supplied school images. It includes the Student/Parent, Teacher/Staff and Admin login screens, registration and password-recovery forms, password show/hide, school information, and responsive layouts.

## Important before real school use
This is the **front-end package**, not a production-ready school database. Login, registration, password reset, student records, score saving, Excel import and report-card generation are not connected to a secure server yet. The forms deliberately do not save passwords or student information in the browser. Do not enter real student data or publish this as a working account system.

A live system still requires a secure backend/database, role-based permissions, server-side secret-code verification, admission-number uniqueness checks, teacher score entry, admin corrections, result history, and printable PDF report cards. The secret codes ADMIN2026 and STAFF2026 must be kept on the server only and must never be placed in app.js or any public website file.

## Preview
Open `index.html` in a modern browser. The pages and navigation display; account actions show a message that secure server connection is required.

## Deploy the front-end to Vercel
1. Extract this ZIP.
2. Upload the **contents** of the `setop_schools_portal` folder to the root of the GitHub repository. `index.html` must be at the repository root.
3. Vercel should redeploy automatically after the GitHub commit.
4. No build command is needed for this static front-end.

## School information
- Campus 1: 5, Okobaba Street, Ebute Meta (East), Lagos State.
- Campus 2: 5, Femi Akinsete Street, Imoyeni Bus Stop, Agbede Meeting, Agric-Ikorodu, Lagos State.
- Telephone: 08149445306, 08062635770, 08173041794.
- Email: setop2006@yahoo.com.

## Files
- `index.html` — page structure and portal forms
- `styles.css` — responsive visual design
- `app.js` — front-end interactions only
- `assets/` — school logo and school photographs
- `vercel.json` — static hosting configuration
