# Jira Setup Guide — MIT Zone Project
## Step-by-step: account → project → import → screenshots for report

---

## Step 1 — Create a Free Jira Account (5 minutes)

1. Go to **https://www.atlassian.com/software/jira**
2. Click **Get it free**
3. Sign up with your RMIT email (`s4028021@rmit.edu.vn`)
4. Choose **Jira Software** (not Jira Service Management)
5. When asked for a site name, enter something like: `mitzone-isys2101`
   → Your Jira URL will be: `https://mitzone-isys2101.atlassian.net`

---

## Step 2 — Create a Scrum Project (2 minutes)

1. Once logged in, click **Create project**
2. Select **Scrum** template → click **Select**
3. Fill in:
   - **Project name:** `MIT Zone E-Commerce Platform`
   - **Project key:** `MIT` (this auto-generates your issue keys: MIT-1, MIT-2…)
   - **Project type:** Team-managed (simpler for a 3-person team)
4. Click **Create project**

---

## Step 3 — Invite Team Members (2 minutes)

1. Go to **Project Settings → People**
2. Click **Add people**
3. Add:
   - `s3878655@rmit.edu.vn` (Nguyen Tuan Anh)
   - `s4098857@rmit.edu.vn` (Tran Minh Quang)
4. Set both to **Member** role

---

## Step 4 — Import All Tasks from CSV (5 minutes)

The file `jira_import.csv` in this folder contains all 30 issues (6 Epics + 24 Stories) pre-filled with:
- Sprint assignments (Sprint 1–8)
- Assignees (hanh / anh / quang)
- Story points
- Status (Done / In Progress / To Do)
- Epic links

**To import:**

1. In your Jira project, click the **⚙ Settings icon** (bottom-left sidebar)
2. Go to **System** (you may need to switch to Company-managed for CSV import)

   > **Easier alternative:** Use the Jira CSV importer at:
   > **Project Settings → Import issues → CSV**

3. Click **Import from CSV**
4. Upload `jira_import.csv`
5. On the field mapping screen, map these columns:
   | CSV Column | Jira Field |
   |-----------|-----------|
   | Issue Type | Issue Type |
   | Summary | Summary |
   | Epic Name | Epic Name |
   | Epic Link | Epic Link |
   | Sprint | Sprint |
   | Assignee | Assignee |
   | Priority | Priority |
   | Status | Status |
   | Story Points | Story Points (or Story point estimate) |
   | Description | Description |
6. Click **Begin Import**

> **Note:** Jira imports Epics separately from Stories. If the import asks you to import Epics first — do a first pass importing only the rows where Issue Type = Epic, then re-import for Stories.

---

## Step 5 — Set Up Sprints (3 minutes)

After import, your sprints should already exist. If not:

1. Go to **Backlog** view
2. Click **Create Sprint** for each sprint
3. Rename each sprint:
   - Sprint 1: `MIT Zone Sprint 1 (Mar 30 – Apr 5)`
   - Sprint 2: `MIT Zone Sprint 2 (Apr 6 – Apr 12)`
   - … and so on through Sprint 8
4. Drag stories into the correct sprints
5. For Sprint 8, click **Start Sprint** → this makes it the "active sprint"

---

## Step 6 — Take the Screenshots You Need for the Report (10 minutes)

Take these **4 screenshots** and insert them into the Final Report in **Section 4**:

### Screenshot A — Active Sprint Board (Kanban view)
1. Click **Board** in the left sidebar
2. You will see columns: **To Do | In Progress | In Review | Done**
3. Screenshot the full board
4. **Where to use:** Section 4.2 Plan vs. Reality Analysis

### Screenshot B — Backlog View (all sprints)
1. Click **Backlog** in the left sidebar
2. Scroll to show all 8 sprints collapsed/expanded
3. Screenshot the full backlog list
4. **Where to use:** Section 4.1 Schedule Comparison

### Screenshot C — Velocity Chart
1. Click **Reports** in the left sidebar
2. Select **Velocity Chart**
3. Screenshot the chart (shows committed vs completed SP per sprint)
4. **Where to use:** Section 4.2 alongside the Burndown chart

### Screenshot D — Burndown Chart (Jira's version)
1. Click **Reports → Sprint Burndown Chart**
2. Select Sprint 8 (active sprint)
3. Screenshot
4. **Where to use:** Section 4.2 (use alongside or instead of the Python burndown)

---

## Step 7 — Export Board as Image (Optional)

If you want a clean board image for the report without taking a browser screenshot:
1. On the Board view, press **Cmd+Shift+4** (Mac) to take a cropped screenshot
2. Or use browser → **Print → Save as PDF** and crop

---

## What the Generated Charts Are For

While you are setting up Jira, the three Python-generated charts in this folder can go in the report **immediately**:

| File | Report section | Purpose |
|------|---------------|---------|
| `jira_sprint_board.png` | Section 4.2 | Kanban board showing task status |
| `jira_sprint_backlog.png` | Section 4.1 | All 8 sprints with stories and SP |
| `jira_velocity_chart.png` | Section 4.2 | Committed vs completed per sprint |

Once you have real Jira screenshots, you can replace these with the actual tool screenshots — or keep both (the generated ones as "planned view" and Jira screenshots as "actual tool evidence").

---

## Checklist Before Submitting the Report

- [ ] Jira project created at atlassian.net
- [ ] All 3 team members added as members
- [ ] CSV imported — 6 Epics + 24 Stories visible
- [ ] Sprints 1–8 named and populated
- [ ] Sprint 8 marked as active (In Progress)
- [ ] Board screenshot taken (Section 4.2)
- [ ] Backlog screenshot taken (Section 4.1)
- [ ] Velocity chart screenshot taken (Section 4.2)
- [ ] Screenshots inserted into FINAL_REPORT.md / Word document
- [ ] Demo video recorded and link inserted in Section 3.2
- [ ] UI screenshots added to Section 2.2 (one per feature)
