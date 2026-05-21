"""
MIT Zone — Jira-style project management board visuals
Generates: Kanban Sprint Board, Sprint Backlog, Sprint Velocity Chart
"""

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch, Circle
import matplotlib.lines as mlines
import numpy as np

OUT = "/Users/hannah.ho1806icloud.com/Desktop/software_project/project_management"

# ── Jira colour palette ───────────────────────────────────────────────────────
BG       = "#F4F5F7"
COL_HDR  = "#EBECF0"
CARD_BG  = "#FFFFFF"
BORDER   = "#DFE1E6"
TEXT     = "#172B4D"
SUBTEXT  = "#5E6C84"
BLUE     = "#0052CC"   # Hanh
GREEN    = "#00875A"   # Anh
RED      = "#DE350B"   # Quang
PURPLE   = "#6554C0"   # All / shared

EPIC_COL = {
    "Planning":   "#6554C0",
    "Design":     "#0065FF",
    "Backend":    "#00875A",
    "Frontend":   "#FF8B00",
    "Testing":    "#DE350B",
    "Deployment": "#403294",
    "Closure":    "#172B4D",
}
STATUS_COL = {
    "TO DO":       "#DFE1E6",
    "IN PROGRESS": "#0052CC",
    "IN REVIEW":   "#6554C0",
    "DONE":        "#00875A",
}
ASSIGNEE = {
    "H":   (BLUE,   "H"),
    "A":   (GREEN,  "A"),
    "Q":   (RED,    "Q"),
    "All": (PURPLE, "★"),
}

# ─────────────────────────────────────────────────────────────────────────────
# HELPER: draw one Kanban card
# ─────────────────────────────────────────────────────────────────────────────
def draw_card(ax, x, y, w, h, key, summary, sp, owner, epic):
    # shadow
    shadow = FancyBboxPatch((x + 0.03, y - 0.04), w, h,
                            boxstyle="round,pad=0.06",
                            facecolor="#C1C7D0", edgecolor="none", zorder=2)
    ax.add_patch(shadow)
    # card body
    card = FancyBboxPatch((x, y), w, h,
                          boxstyle="round,pad=0.06",
                          facecolor=CARD_BG, edgecolor=BORDER,
                          linewidth=0.6, zorder=3)
    ax.add_patch(card)
    # left epic accent strip
    strip = FancyBboxPatch((x, y), 0.10, h,
                           boxstyle="round,pad=0",
                           facecolor=EPIC_COL.get(epic, PURPLE),
                           edgecolor="none", zorder=4)
    ax.add_patch(strip)
    # issue key
    ax.text(x + 0.18, y + h - 0.20, key,
            fontsize=6.5, color=BLUE, fontweight="bold", zorder=5)
    # summary (truncated)
    short = (summary[:30] + "…") if len(summary) > 30 else summary
    ax.text(x + 0.18, y + h * 0.48, short,
            fontsize=7.8, color=TEXT, zorder=5, va="center")
    # assignee circle
    ac, ai = ASSIGNEE[owner]
    circ = Circle((x + w - 0.38, y + 0.22), 0.17,
                  facecolor=ac, edgecolor="none", zorder=5)
    ax.add_patch(circ)
    ax.text(x + w - 0.38, y + 0.22, ai,
            fontsize=6, color="white", ha="center", va="center",
            fontweight="bold", zorder=6)
    # story-points badge
    sp_box = FancyBboxPatch((x + w - 0.75, y + 0.10), 0.30, 0.26,
                            boxstyle="round,pad=0.03",
                            facecolor=COL_HDR, edgecolor=BORDER,
                            linewidth=0.5, zorder=5)
    ax.add_patch(sp_box)
    ax.text(x + w - 0.60, y + 0.23, str(sp),
            fontsize=7, color=TEXT, ha="center", va="center",
            fontweight="bold", zorder=6)


# ─────────────────────────────────────────────────────────────────────────────
# 1. JIRA KANBAN SPRINT BOARD
# ─────────────────────────────────────────────────────────────────────────────

COLUMNS = ["TO DO", "IN PROGRESS", "IN REVIEW", "DONE"]

# (key, summary, SP, owner, epic)
col_data = {
    "TO DO": [
        ("MIT-28", "Social Login (OAuth2 Google)", 3, "H", "Backend"),
        ("MIT-29", "Production Cloud Deployment",  5, "H", "Deployment"),
        ("MIT-30", "Mobile Admin Responsiveness",  2, "A", "Frontend"),
    ],
    "IN PROGRESS": [
        ("MIT-31", "Product Demo Video Recording", 2, "All", "Closure"),
        ("MIT-32", "Final Report Compilation",     5, "Q",   "Closure"),
    ],
    "IN REVIEW": [
        ("MIT-33", "UAT — Full Platform Sign-off", 3, "Q",   "Testing"),
    ],
    "DONE": [
        ("MIT-01", "Project Charter & Planning",   3, "H", "Planning"),
        ("MIT-02", "WBS & Gantt Schedule",         2, "H", "Planning"),
        ("MIT-03", "System Architecture Design",   3, "H", "Design"),
        ("MIT-04", "MySQL Database Schema",        3, "H", "Design"),
        ("MIT-05", "JWT Authentication Service",   3, "H", "Backend"),
        ("MIT-06", "Product & Category API",       5, "H", "Backend"),
        ("MIT-07", "Cart & Order API",             5, "H", "Backend"),
        ("MIT-08", "Flash Sale API",               3, "H", "Backend"),
        ("MIT-09", "News & Review API",            3, "H", "Backend"),
        ("MIT-10", "User Management API",          3, "H", "Backend"),
        ("MIT-11", "Auth & Home Pages",            2, "A", "Frontend"),
        ("MIT-12", "Product Category Pages",       5, "A", "Frontend"),
        ("MIT-13", "Cart & Order Pages",           3, "A", "Frontend"),
        ("MIT-14", "Admin Dashboard (all panels)", 8, "A", "Frontend"),
        ("MIT-15", "Unit & Integration Tests",     8, "Q", "Testing"),
        ("MIT-16", "Bug Fixes & Refinement",       5, "Q", "Testing"),
        ("MIT-17", "Deployment Configuration",     3, "H", "Deployment"),
    ],
}

CARD_H   = 0.82
CARD_GAP = 0.18
COL_W    = 4.60
COL_GAP  = 0.30
HDR_H    = 0.70
TOP_Y    = 16.8
MAX_DONE = 10  # show first N DONE cards + overflow note

fig, ax = plt.subplots(figsize=(22, 18))
fig.patch.set_facecolor(BG)
ax.set_facecolor(BG)
ax.set_xlim(0, 22)
ax.set_ylim(0, 18.5)
ax.axis("off")

# Title bar
title_box = FancyBboxPatch((0, 17.8), 22, 0.65,
                           boxstyle="round,pad=0",
                           facecolor=BLUE, edgecolor="none", zorder=1)
ax.add_patch(title_box)
ax.text(11, 18.13, "MIT Zone — Jira Sprint Board  |  Sprint 8  (Final Sprint)",
        fontsize=13, color="white", ha="center", va="center",
        fontweight="bold", zorder=2)

for ci, col_name in enumerate(COLUMNS):
    x0 = 0.30 + ci * (COL_W + COL_GAP)

    # column header background
    hdr = FancyBboxPatch((x0, TOP_Y), COL_W, HDR_H,
                         boxstyle="round,pad=0.06",
                         facecolor=COL_HDR, edgecolor=BORDER,
                         linewidth=0.6, zorder=2)
    ax.add_patch(hdr)

    cards = col_data[col_name]
    count = len(cards)

    # column title + count badge
    ax.text(x0 + 0.25, TOP_Y + HDR_H / 2, col_name,
            fontsize=9.5, color=TEXT, va="center",
            fontweight="bold", zorder=3)
    badge = Circle((x0 + COL_W - 0.35, TOP_Y + HDR_H / 2), 0.22,
                   facecolor=STATUS_COL[col_name], edgecolor="none", zorder=3)
    ax.add_patch(badge)
    ax.text(x0 + COL_W - 0.35, TOP_Y + HDR_H / 2, str(count),
            fontsize=8, color="white" if col_name != "TO DO" else TEXT,
            ha="center", va="center", fontweight="bold", zorder=4)

    # draw cards
    visible = cards[:MAX_DONE] if col_name == "DONE" else cards
    overflow = len(cards) - len(visible)

    for ri, (key, summ, sp, owner, epic) in enumerate(visible):
        cy = TOP_Y - (ri + 1) * (CARD_H + CARD_GAP)
        draw_card(ax, x0, cy, COL_W, CARD_H, key, summ, sp, owner, epic)

    if overflow > 0:
        oy = TOP_Y - (len(visible) + 1) * (CARD_H + CARD_GAP)
        ax.text(x0 + COL_W / 2, oy + CARD_H / 2,
                f"+ {overflow} more completed tasks",
                fontsize=8.5, color=SUBTEXT, ha="center", va="center",
                style="italic", zorder=3)

# legend
legend_items = [
    mpatches.Patch(color=EPIC_COL["Planning"],   label="Planning"),
    mpatches.Patch(color=EPIC_COL["Design"],     label="Design"),
    mpatches.Patch(color=EPIC_COL["Backend"],    label="Backend"),
    mpatches.Patch(color=EPIC_COL["Frontend"],   label="Frontend"),
    mpatches.Patch(color=EPIC_COL["Testing"],    label="Testing"),
    mpatches.Patch(color=EPIC_COL["Deployment"], label="Deployment"),
    mpatches.Patch(color=EPIC_COL["Closure"],    label="Closure"),
]
ax.legend(handles=legend_items, title="Epic", loc="lower right",
          facecolor="white", edgecolor=BORDER, labelcolor=TEXT,
          title_fontsize=8, fontsize=8, framealpha=1)

plt.tight_layout(pad=0.3)
plt.savefig(f"{OUT}/jira_sprint_board.png", dpi=180,
            bbox_inches="tight", facecolor=BG)
plt.close()
print("Kanban board saved.")


# ─────────────────────────────────────────────────────────────────────────────
# 2. SPRINT BACKLOG VIEW
# ─────────────────────────────────────────────────────────────────────────────

sprints = [
    {"name": "Sprint 1", "dates": "Mar 30 – Apr 5",  "committed": 11, "completed":  7,
     "stories": [
         ("MIT-01", "Project Charter & Planning",       "H",   3, "DONE"),
         ("MIT-02", "WBS & Gantt Schedule",             "H",   2, "DONE"),
         ("MIT-03", "Risk Register",                    "H",   2, "DONE"),
         ("MIT-04", "System Architecture Design",       "H",   3, "DONE"),
         ("MIT-W1", "UI Wireframes (partial)",          "A",   1, "DONE"),
     ]},
    {"name": "Sprint 2", "dates": "Apr 6 – Apr 12",  "committed": 11, "completed": 11,
     "stories": [
         ("MIT-05", "MySQL Database Schema",            "H",   3, "DONE"),
         ("MIT-06", "UI Wireframes (completed)",        "A",   2, "DONE"),
         ("MIT-07", "JWT Auth Backend Setup",           "H",   3, "DONE"),
         ("MIT-08", "Auth Pages (Login/Register)",      "A",   3, "DONE"),
     ]},
    {"name": "Sprint 3", "dates": "Apr 13 – Apr 19", "committed": 13, "completed": 10,
     "stories": [
         ("MIT-09", "Product & Category API",           "H",   5, "DONE"),
         ("MIT-10", "Product Category Pages",           "A",   5, "DONE"),
         ("MIT-11", "Flash Sale API (started)",         "H",   3, "IN PROGRESS"),
     ]},
    {"name": "Sprint 4", "dates": "Apr 20 – Apr 26", "committed": 11, "completed": 11,
     "stories": [
         ("MIT-12", "Cart & Order API",                 "H",   5, "DONE"),
         ("MIT-13", "Cart & Order Pages",               "A",   3, "DONE"),
         ("MIT-14", "Flash Sale API (completed)",       "H",   3, "DONE"),
     ]},
    {"name": "Sprint 5", "dates": "Apr 27 – May 3",  "committed": 11, "completed": 11,
     "stories": [
         ("MIT-15", "News & Review API",                "H",   3, "DONE"),
         ("MIT-16", "User Management API",              "H",   3, "DONE"),
         ("MIT-17", "Admin Dashboard (started)",        "A",   5, "DONE"),
     ]},
    {"name": "Sprint 6", "dates": "May 4 – May 10",  "committed": 13, "completed": 13,
     "stories": [
         ("MIT-18", "Admin Dashboard (completed)",      "A",   8, "DONE"),
         ("MIT-19", "Unit Tests — Backend (JUnit)",     "Q",   3, "DONE"),
         ("MIT-20", "Unit Tests — Frontend (Vitest)",   "Q",   2, "DONE"),
     ]},
    {"name": "Sprint 7", "dates": "May 11 – May 17", "committed": 16, "completed": 16,
     "stories": [
         ("MIT-21", "Integration Tests (MSW/Postman)", "Q",   5, "DONE"),
         ("MIT-22", "Bug Fixes & Refinement",           "Q",   5, "DONE"),
         ("MIT-23", "UAT — Full Platform Sign-off",     "Q",   3, "DONE"),
         ("MIT-24", "Deployment Configuration",         "H",   3, "DONE"),
     ]},
    {"name": "Sprint 8", "dates": "May 18 – May 24", "committed": 10, "completed":  7,
     "stories": [
         ("MIT-25", "Final Report Compilation",         "Q",   5, "IN PROGRESS"),
         ("MIT-26", "Product Demo Video Recording",     "All", 2, "IN PROGRESS"),
         ("MIT-27", "Social Login (OAuth2)",            "H",   3, "TO DO"),
     ]},
]

ROW_H   = 0.46
HDR_H2  = 0.52
GAP     = 0.14
S_PAD   = 0.28   # extra gap between sprints

# compute total height needed
total_h = sum(HDR_H2 + len(s["stories"]) * (ROW_H + 0.06) + S_PAD
              for s in sprints) + 1.0

fig2, ax2 = plt.subplots(figsize=(18, max(total_h, 20)))
fig2.patch.set_facecolor(BG)
ax2.set_facecolor(BG)
ax2.set_xlim(0, 18)
ax2.axis("off")

# page title
ax2.text(9, total_h - 0.2,
         "MIT Zone — Product Backlog  (Jira Scrum Board View)",
         fontsize=13, color=TEXT, ha="center", fontweight="bold")
ax2.text(9, total_h - 0.62,
         "Project: ISYS2101-2026-S1  |  Team: Hanh (H)  ·  Anh (A)  ·  Quang (Q)",
         fontsize=9, color=SUBTEXT, ha="center")

# column headers
COLS_X  = [0.4,  1.3,  9.5, 13.8, 15.2, 16.5]
COLS_LBL= ["",   "Key","Summary","Assignee","SP","Status"]
for cx, cl in zip(COLS_X, COLS_LBL):
    ax2.text(cx, total_h - 1.05, cl,
             fontsize=8.5, color=SUBTEXT, fontweight="bold")

ax2.axhline(total_h - 1.18, xmin=0.02, xmax=0.98,
            color=BORDER, linewidth=1)

cy = total_h - 1.35

for sp_data in sprints:
    # sprint header
    pct = int(sp_data["completed"] / sp_data["committed"] * 100)
    bar_w = 4.5
    done_w = bar_w * sp_data["completed"] / sp_data["committed"]

    hdr_box = FancyBboxPatch((0.3, cy - HDR_H2 + 0.05), 17.4, HDR_H2,
                             boxstyle="round,pad=0.04",
                             facecolor=COL_HDR, edgecolor=BORDER,
                             linewidth=0.5, zorder=2)
    ax2.add_patch(hdr_box)

    ax2.text(0.55, cy - HDR_H2 / 2 + 0.05,
             f"▶  {sp_data['name']}  ({sp_data['dates']})",
             fontsize=9.5, color=TEXT, va="center", fontweight="bold", zorder=3)

    # mini progress bar
    pb_x = 8.5
    ax2.add_patch(FancyBboxPatch((pb_x, cy - HDR_H2/2 - 0.10 + 0.05),
                                 bar_w, 0.22,
                                 boxstyle="round,pad=0.02",
                                 facecolor="#DFE1E6", edgecolor="none", zorder=3))
    if done_w > 0:
        ax2.add_patch(FancyBboxPatch((pb_x, cy - HDR_H2/2 - 0.10 + 0.05),
                                     done_w, 0.22,
                                     boxstyle="round,pad=0.02",
                                     facecolor=GREEN, edgecolor="none", zorder=4))
    ax2.text(pb_x + bar_w + 0.2, cy - HDR_H2/2 + 0.05,
             f"{pct}% ({sp_data['completed']}/{sp_data['committed']} SP)",
             fontsize=8, color=SUBTEXT, va="center", zorder=3)

    cy -= HDR_H2 + 0.06

    # story rows
    for i, (key, summ, owner, sp, status) in enumerate(sp_data["stories"]):
        row_bg = "#FAFBFC" if i % 2 == 0 else CARD_BG
        ax2.add_patch(FancyBboxPatch((0.3, cy - ROW_H + 0.04), 17.4, ROW_H,
                                     boxstyle="round,pad=0.02",
                                     facecolor=row_bg, edgecolor=BORDER,
                                     linewidth=0.4, zorder=2))

        # status dot
        s_col = {"DONE": GREEN, "IN PROGRESS": BLUE, "TO DO": "#DFE1E6"}.get(status, SUBTEXT)
        dot = Circle((0.65, cy - ROW_H/2 + 0.04), 0.09,
                     facecolor=s_col, edgecolor="none", zorder=3)
        ax2.add_patch(dot)

        ax2.text(1.30, cy - ROW_H/2 + 0.04, key,
                 fontsize=7.5, color=BLUE, va="center",
                 fontweight="bold", zorder=3)
        ax2.text(3.20, cy - ROW_H/2 + 0.04,
                 (summ[:48] + "…") if len(summ) > 48 else summ,
                 fontsize=8, color=TEXT, va="center", zorder=3)

        ac, ai = ASSIGNEE[owner]
        a_circ = Circle((14.4, cy - ROW_H/2 + 0.04), 0.15,
                        facecolor=ac, edgecolor="none", zorder=3)
        ax2.add_patch(a_circ)
        ax2.text(14.4, cy - ROW_H/2 + 0.04, ai,
                 fontsize=6.5, color="white", ha="center", va="center",
                 fontweight="bold", zorder=4)

        ax2.text(15.6, cy - ROW_H/2 + 0.04, str(sp),
                 fontsize=8, color=TEXT, ha="center", va="center",
                 fontweight="bold", zorder=3)

        # status pill
        pill = FancyBboxPatch((16.0, cy - ROW_H/2 - 0.11 + 0.04), 1.65, 0.26,
                              boxstyle="round,pad=0.04",
                              facecolor=s_col,
                              edgecolor="none", zorder=3)
        ax2.add_patch(pill)
        ax2.text(16.83, cy - ROW_H/2 + 0.04, status,
                 fontsize=6.5,
                 color="white" if status != "TO DO" else TEXT,
                 ha="center", va="center", fontweight="bold", zorder=4)

        cy -= ROW_H + 0.06

    cy -= S_PAD

ax2.set_ylim(cy - 0.5, total_h + 0.3)
plt.tight_layout(pad=0.4)
plt.savefig(f"{OUT}/jira_sprint_backlog.png", dpi=160,
            bbox_inches="tight", facecolor=BG)
plt.close()
print("Sprint backlog saved.")


# ─────────────────────────────────────────────────────────────────────────────
# 3. SPRINT VELOCITY CHART
# ─────────────────────────────────────────────────────────────────────────────

sprint_names  = [f"Sprint {i}" for i in range(1, 9)]
committed_sp  = [11, 11, 13, 11, 11, 13, 16, 10]
completed_sp  = [ 7, 11, 10, 11, 11, 13, 16,  7]
avg_velocity  = np.mean(completed_sp[:-1])   # exclude ongoing sprint 8

x = np.arange(len(sprint_names))
bar_w = 0.35

fig3, ax3 = plt.subplots(figsize=(13, 6))
fig3.patch.set_facecolor(BG)
ax3.set_facecolor(BG)

bars_c = ax3.bar(x - bar_w/2, committed_sp, bar_w,
                 label="Committed", color="#DFE1E6", edgecolor=BORDER,
                 linewidth=0.8, zorder=2)
bars_d = ax3.bar(x + bar_w/2, completed_sp, bar_w,
                 label="Completed", color=BLUE, alpha=0.85,
                 edgecolor="none", zorder=2)

# colour Sprint 8 bars differently (in progress)
bars_c[-1].set_facecolor("#FFF0B3")
bars_d[-1].set_facecolor("#FF991F")

# average velocity line
ax3.axhline(avg_velocity, color=RED, linewidth=1.8,
            linestyle="--", zorder=3,
            label=f"Avg Velocity (Sprints 1–7): {avg_velocity:.1f} SP")

# value labels
for bar in bars_c:
    ax3.text(bar.get_x() + bar.get_width()/2,
             bar.get_height() + 0.3, str(int(bar.get_height())),
             ha="center", va="bottom", fontsize=8.5, color=SUBTEXT,
             fontweight="bold")
for bar in bars_d:
    ax3.text(bar.get_x() + bar.get_width()/2,
             bar.get_height() + 0.3, str(int(bar.get_height())),
             ha="center", va="bottom", fontsize=8.5, color=TEXT,
             fontweight="bold")

ax3.set_xticks(x)
ax3.set_xticklabels(sprint_names, fontsize=9.5, color=TEXT)
ax3.set_ylabel("Story Points", fontsize=10, color=TEXT)
ax3.set_ylim(0, 22)
ax3.set_title("MIT Zone — Sprint Velocity Chart  (Jira)",
              fontsize=13, color=TEXT, fontweight="bold", pad=14)

ax3.tick_params(colors=SUBTEXT)
for spine in ax3.spines.values():
    spine.set_edgecolor(BORDER)
ax3.set_facecolor(BG)
ax3.grid(axis="y", color=BORDER, linewidth=0.8, zorder=0)

# Sprint 8 annotation
ax3.annotate("Sprint 8\n(in progress)", xy=(7, 7), xytext=(6.3, 18),
             fontsize=8, color="#FF8B00",
             arrowprops=dict(arrowstyle="->", color="#FF8B00", lw=1.2))

legend = ax3.legend(facecolor="white", edgecolor=BORDER,
                    labelcolor=TEXT, fontsize=9, framealpha=1)

plt.tight_layout()
plt.savefig(f"{OUT}/jira_velocity_chart.png", dpi=180,
            bbox_inches="tight", facecolor=BG)
plt.close()
print("Velocity chart saved.")
print("\nAll Jira board visuals generated successfully.")
