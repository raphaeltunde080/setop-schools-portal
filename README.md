# SETOP SCHOOLS Digital Portal — starter website

This ZIP contains a responsive front-end starter website for SETOP SCHOOLS.

## Included
- School logo and supplied school photographs in `assets/`
- Blue, white, navy and gold visual theme
- Responsive horizontal navigation
- Student/Parent, Teacher/Staff and Admin/Principal login selection
- Password show/hide control
- School information and portal feature sections
- Mobile-friendly layout

## Preview locally
Open `index.html` in a modern browser.

## Deploy to Vercel
1. Extract this ZIP on your computer.
2. Create a GitHub repository and upload the contents of this folder (the `index.html` file should be at the repository root).
3. In Vercel, choose **Add New → Project**, import that GitHub repository and deploy.
4. No build command is required for this static starter site.

You can also use Vercel's static deployment flow if available in your account.

## Important: this is the visual starter, not the live portal yet
The login form is a front-end preview only. It does not create or verify accounts, save scores, upload Excel files, store student photographs, or generate real report PDFs. Do not enter real student information into this preview.

Before the school uses it, the next development stage must add:
- Supabase database and secure authentication
- Server-side role permissions for admin, teachers and students/parents
- Secure admin/staff access-code validation (never expose secret codes in browser JavaScript)
- Student/class/subject/session/term records
- Teacher score entry (Test 1 /20, Test 2 /20, Exam /60, total /100)
- Optional validated Excel bulk import
- Admin corrections and audit history
- Student result access and printable PDF report cards with student photos
- Backups and appropriate privacy controls

## Contact details
Campus addresses updated from the school's latest instructions:
- Campus 1 (Main): 5, Okobaba Street, Ebute Meta (East), Lagos State.
- Campus 2 (Annex): 5, Femi Akinsete Street, Imoyeni Bus Stop, Agbede Meeting, Agric-Ikorodu, Lagos State.

The phone numbers and email in this starter are still the ones shown in the screenshot reference. Confirm them before publishing.
