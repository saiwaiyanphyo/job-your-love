# Job Your Love — 5-minute demo script

Live app: https://job-your-love.megiapps.workers.dev/

Format from Chapter 6: Hook 30s · Solution 1 min · Live demo 3 min · Tech 30s · What I learned 30s.
Spoken parts are in quotes. *Italic lines* are what to do on screen.

## Before you start

- Log in to a demo account that already has 8–10 applications in different statuses (some interviewing, one offer, a couple rejected). An empty dashboard makes a weak demo.
- Have one real-looking application confirmation email copied to the clipboard. Remove any personal details from it.
- Open the landing page in one tab and the dashboard in another.
- Have a phone (or browser dev tools at phone size) ready for the mobile view.
- Plan B: if the AI import is slow or busy, say "the AI service is busy right now, it retries automatically", and use **Add Application** to fill the form by hand instead.

---

## 1. Hook (30s)

*Landing page on screen.*

"When I was job hunting, I was sending out a lot of applications. After a few weeks I couldn't remember who I had applied to, what stage each one was at, or which companies had just gone quiet. My spreadsheet got messier every week, and a shared tracker would mean other people could see my data. So I built the tool I wanted."

## 2. Solution (1 min)

*Scroll the landing page slowly.*

"This is Job Your Love, a private, spreadsheet-style job application tracker. Every row is one application, like a spreadsheet, but you can't break it. Every user only ever sees their own data.

It does three things for you. First, it shows where your job search stands at a glance: how many applications, interviews, offers and rejections, and your response rate. Second, it makes updating fast: change a status right from the table. Third, it saves typing: paste the confirmation email you got after applying, and AI fills in the details for you.

It works on desktop and on mobile, and it's live on the internet right now."

## 3. Live demo (3 min)

**Dashboard (40s)**
*Switch to the dashboard tab.*

"This is the dashboard. These four cards show my total applications, interviews, offers and rejections, with my response rate. Below them are my most recent applications."

**Applications table (40s)**
*Click **Applications** in the sidebar. Type a company name in the search box, then clear it. Change one row's status from the dropdown.*

"Here's every application in one table. I can search and sort, and when a company replies I change the status right here. No need to open anything. The colors make the pipeline easy to scan."

*Click **Interviews** in the sidebar.*

"And these views filter to just interviews, offers or rejections."

**AI email import (60s)**
*Go to the import page. Paste the email. Click **Extract Details**.*

"This is my favourite part. I got this email after applying. Instead of typing it all in, I paste it and click Extract."

*Wait for the form to fill in.*

"The AI pulled out the company, the role, the date and the contact person. I always get to review the details before saving, so if the AI gets something wrong, I fix it here."

*Click **Save Application**. Show it in the table.*

**Application detail (20s)**
*Open the application you just saved.*

"Each application has its own page with the job details, contact and follow-up date."

**Mobile (20s)**
*Show the app on a phone or at phone size.*

"And on a phone, the sidebar becomes a bottom tab bar and the table becomes cards."

## 4. Tech (30s)

"It's built with Next.js and TypeScript, styled with Tailwind, and deployed on Cloudflare Workers. App data lives in Cloudflare D1, and Supabase handles sign-in. The email import uses Google Gemini.

Because D1 has no row-level security, every database query is filtered by the signed-in user's id. In Chapter 6 I also ran a security audit, fixed an open redirect in the login flow, and patched a critical Next.js vulnerability."

## 5. What I learned (30s)

"Before this cohort, I was just an indie dev and an engineering student who loved coding and building apps for my own use with AI. I didn't know about writing markdown files, creating skills, or any of that. After this cohort... oh man, it opened my eyes and gave me the best practices to code with AI."

*End on the dashboard.* "Thank you! The link is job-your-love.megiapps.workers.dev, and I'm happy to take questions."

---

## Practice checklist

- [ ] Read it aloud once with a timer and cut lines if it runs over 5 minutes
- [ ] Ran through the live demo clicks on the real deployed app
- [ ] Demo account has realistic data and no personal details
- [ ] Wrote "What I learned" in my own words
