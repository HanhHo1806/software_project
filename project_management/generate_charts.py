"""
MIT Zone E-Commerce Platform — Project Management Charts
Generates: WBS diagram, Gantt chart (planned vs actual), Sprint burndown chart
"""

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np
from matplotlib.patches import FancyBboxPatch
import matplotlib.lines as mlines

OUT = "/Users/hannah.ho1806icloud.com/Desktop/software_project/project_management"

# ─────────────────────────────────────────────────────────────────────────────
# 1. WBS DIAGRAM
# ─────────────────────────────────────────────────────────────────────────────

def draw_box(ax, x, y, w, h, label, color="#2563eb", fontsize=8, text_color="white"):
    box = FancyBboxPatch((x - w/2, y - h/2), w, h,
                         boxstyle="round,pad=0.02", linewidth=1,
                         edgecolor="white", facecolor=color, zorder=3)
    ax.add_patch(box)
    ax.text(x, y, label, ha="center", va="center", fontsize=fontsize,
            color=text_color, fontweight="bold", wrap=True,
            multialignment="center", zorder=4)

def connect(ax, x1, y1, x2, y2, color="#94a3b8"):
    ax.plot([x1, x1, x2, x2], [y1 - 0.15, (y1+y2)/2, (y1+y2)/2, y2 + 0.15],
            color=color, linewidth=1.2, zorder=1)

fig, ax = plt.subplots(figsize=(22, 14))
ax.set_xlim(-0.5, 22.5)
ax.set_ylim(-1, 10)
ax.axis("off")
ax.set_facecolor("#0f172a")
fig.patch.set_facecolor("#0f172a")

ax.set_title("MIT Zone E-Commerce Platform — Work Breakdown Structure (WBS)",
             fontsize=14, color="white", fontweight="bold", pad=20)

# Level 0 — root
draw_box(ax, 11, 9, 5, 0.7, "1.0  MIT Zone E-Commerce Platform",
         color="#1e40af", fontsize=10)

# Level 1 — 6 main deliverables
L1 = [
    (2,   "1.1\nProject\nManagement", "#7c3aed"),
    (5.5, "1.2\nSystem\nDesign",      "#0891b2"),
    (9,   "1.3\nBackend\nDevelopment","#059669"),
    (13,  "1.4\nFrontend\nDevelopment","#d97706"),
    (17,  "1.5\nTesting\n& QA",       "#dc2626"),
    (20.5,"1.6\nDeployment\n& Closure","#6d28d9"),
]
Y1 = 7.2
for (x, label, color) in L1:
    draw_box(ax, x, Y1, 3.0, 0.9, label, color=color, fontsize=8)
    connect(ax, 11, 9 - 0.35, x, Y1 + 0.45)

# Level 2 — sub-deliverables
L2 = {
    2: [
        (1.0,  "1.1.1\nProject Charter"),
        (2.5,  "1.1.2\nWBS & Schedule"),
        (3.3,  "1.1.3\nRisk Register"),
    ],
    5.5: [
        (4.5,  "1.2.1\nSystem Architecture"),
        (5.5,  "1.2.2\nDB Schema"),
        (6.5,  "1.2.3\nUI Wireframes"),
    ],
    9: [
        (7.5,  "1.3.1\nAuth Service"),
        (8.5,  "1.3.2\nProduct API"),
        (9.5,  "1.3.3\nCart & Order API"),
        (10.5, "1.3.4\nFlash Sale API"),
        (11.5, "1.3.5\nNews & Review API"),
        (12.5, "1.3.6\nUser Mgmt API"),
    ],
    13: [
        (13.0, "1.4.1\nAuth Pages"),
        (14.0, "1.4.2\nProduct Pages"),
        (15.0, "1.4.3\nCart & Orders"),
        (16.0, "1.4.4\nAdmin Dashboard"),
    ],
    17: [
        (16.5, "1.5.1\nUnit Testing"),
        (17.5, "1.5.2\nIntegration Testing"),
        (18.5, "1.5.3\nUser Acceptance Testing"),
    ],
    20.5: [
        (19.5, "1.6.1\nDeployment Config"),
        (20.5, "1.6.2\nFinal Report"),
        (21.5, "1.6.3\nDemo Video"),
    ],
}

COLORS = {
    2: "#7c3aed", 5.5: "#0891b2", 9: "#059669",
    13: "#d97706", 17: "#dc2626", 20.5: "#6d28d9"
}

Y2 = 5.2
for parent_x, children in L2.items():
    color = COLORS[parent_x]
    for (cx, label) in children:
        draw_box(ax, cx, Y2, 1.3, 0.75, label, color=color, fontsize=6.5)
        connect(ax, parent_x, Y1 - 0.45, cx, Y2 + 0.375)

plt.tight_layout()
plt.savefig(f"{OUT}/wbs_diagram.png", dpi=180, bbox_inches="tight",
            facecolor="#0f172a")
plt.close()
print("WBS saved.")


# ─────────────────────────────────────────────────────────────────────────────
# 2. GANTT CHART — PLANNED vs ACTUAL
# ─────────────────────────────────────────────────────────────────────────────

tasks = [
    # (Task name, planned_start, planned_dur, actual_start, actual_dur, phase)
    # Weeks are 1-indexed
    ("Project Charter & Planning",        1, 1,  1, 1,  "Management"),
    ("System Architecture & DB Design",   1, 2,  1, 2,  "Design"),
    ("UI Wireframes",                      1, 2,  2, 2,  "Design"),
    ("JWT Authentication (Backend)",       2, 1,  2, 2,  "Backend"),
    ("Product & Category API",             2, 2,  3, 2,  "Backend"),
    ("Cart & Order API",                   3, 2,  4, 2,  "Backend"),
    ("Flash Sale API",                     4, 1,  5, 2,  "Backend"),
    ("News & Review API",                  4, 1,  6, 1,  "Backend"),
    ("User Management API",                5, 1,  6, 1,  "Backend"),
    ("Auth & Home Pages (Frontend)",       2, 2,  3, 2,  "Frontend"),
    ("Product Pages (Frontend)",           3, 2,  4, 2,  "Frontend"),
    ("Cart & Orders (Frontend)",           4, 2,  5, 2,  "Frontend"),
    ("Admin Dashboard (Frontend)",         5, 2,  6, 3,  "Frontend"),
    ("Unit & Integration Testing",         6, 2,  7, 2,  "Testing"),
    ("Bug Fixes & Refinement",             7, 1,  7, 2,  "Testing"),
    ("Deployment & Configuration",         7, 1,  8, 1,  "Deployment"),
    ("Final Report & Demo",                8, 1,  8, 1,  "Closure"),
]

PHASE_COLORS = {
    "Management": ("#6d28d9", "#a78bfa"),
    "Design":     ("#0891b2", "#67e8f9"),
    "Backend":    ("#059669", "#6ee7b7"),
    "Frontend":   ("#d97706", "#fcd34d"),
    "Testing":    ("#dc2626", "#fca5a5"),
    "Deployment": ("#1e40af", "#93c5fd"),
    "Closure":    ("#7c3aed", "#c4b5fd"),
}

fig, ax = plt.subplots(figsize=(18, 10))
fig.patch.set_facecolor("#0f172a")
ax.set_facecolor("#0f172a")

ax.set_title("MIT Zone — Planned vs Actual Schedule (Gantt Chart)",
             fontsize=13, color="white", fontweight="bold", pad=15)

n = len(tasks)
y_positions = list(range(n, 0, -1))
bar_h = 0.35

for i, (name, ps, pd, as_, ad, phase) in enumerate(tasks):
    y = y_positions[i]
    pc, ac = PHASE_COLORS[phase]
    # planned bar
    ax.barh(y + bar_h/2 + 0.02, pd, left=ps - 1, height=bar_h,
            color=pc, alpha=0.85, linewidth=0, zorder=2)
    # actual bar
    ax.barh(y - bar_h/2 - 0.02, ad, left=as_ - 1, height=bar_h,
            color=ac, alpha=0.75, linewidth=0, zorder=2)

ax.set_yticks(y_positions)
ax.set_yticklabels([t[0] for t in tasks], color="white", fontsize=8.5)

ax.set_xticks(range(9))
ax.set_xticklabels([""] + [f"W{w}" for w in range(1, 9)], color="#94a3b8", fontsize=9)
ax.set_xlim(0, 8)

# week grid lines
for w in range(1, 9):
    ax.axvline(w - 1, color="#1e293b", linewidth=1, zorder=1)

# midpoint marker (Week 8 = mid-point presentation)
ax.axvline(7, color="#f59e0b", linewidth=1.5, linestyle="--", zorder=3, alpha=0.8)
ax.text(7.02, n + 0.5, "Mid-Progress\nPresentation\n(Week 8)", color="#f59e0b",
        fontsize=7.5, va="top")

ax.tick_params(colors="#94a3b8")
for spine in ax.spines.values():
    spine.set_edgecolor("#334155")

legend_elements = [
    mpatches.Patch(color="#475569", label="Planned (darker shade)"),
    mpatches.Patch(color="#94a3b8", label="Actual (lighter shade)"),
    mlines.Line2D([0], [0], color="#f59e0b", linewidth=1.5,
                  linestyle="--", label="Week 8 Mid-Presentation"),
]
ax.legend(handles=legend_elements, loc="lower right",
          facecolor="#1e293b", edgecolor="#334155",
          labelcolor="white", fontsize=8.5)

plt.tight_layout()
plt.savefig(f"{OUT}/gantt_chart.png", dpi=180, bbox_inches="tight",
            facecolor="#0f172a")
plt.close()
print("Gantt saved.")


# ─────────────────────────────────────────────────────────────────────────────
# 3. SPRINT BURNDOWN CHART (Scrum — all 8 weeks treated as one release)
# ─────────────────────────────────────────────────────────────────────────────

# Total story points = 89
# Ideal burndown: evenly distributed across 8 sprints (weeks)
total_sp = 89
weeks = list(range(0, 9))   # 0 = start of project
ideal = [total_sp - (total_sp / 8) * w for w in weeks]

# Actual remaining: team was slow early (poor mid-progress review at W8),
# then accelerated in the final stretch.
actual = [89, 82, 74, 64, 58, 47, 32, 14, 3]

fig, ax = plt.subplots(figsize=(11, 6))
fig.patch.set_facecolor("#0f172a")
ax.set_facecolor("#0f172a")

ax.plot(weeks, ideal, "--", color="#94a3b8", linewidth=2,
        label="Ideal Burndown", zorder=2)
ax.plot(weeks, actual, "o-", color="#22d3ee", linewidth=2.5,
        markersize=7, label="Actual Remaining", zorder=3)
ax.fill_between(weeks, ideal, actual,
                where=[a > i for a, i in zip(actual, ideal)],
                alpha=0.2, color="#f59e0b", label="Behind schedule")
ax.fill_between(weeks, ideal, actual,
                where=[a <= i for a, i in zip(actual, ideal)],
                alpha=0.2, color="#22d3ee", label="Ahead of schedule")

ax.axvline(7, color="#f59e0b", linewidth=1.5, linestyle=":", alpha=0.9)
ax.text(7.08, 60, "Week 8\nMid-Presentation", color="#f59e0b", fontsize=8)

ax.set_xlabel("Week", color="#94a3b8", fontsize=10)
ax.set_ylabel("Remaining Story Points", color="#94a3b8", fontsize=10)
ax.set_title("MIT Zone — Project Burndown Chart", fontsize=13,
             color="white", fontweight="bold", pad=15)
ax.set_xticks(weeks)
ax.set_xticklabels([f"W{w}" if w > 0 else "Start" for w in weeks],
                   color="#94a3b8", fontsize=9)
ax.set_yticks(range(0, 100, 10))
ax.tick_params(colors="#94a3b8")
ax.set_ylim(0, 95)
ax.set_xlim(0, 8)

for spine in ax.spines.values():
    spine.set_edgecolor("#334155")
ax.grid(True, color="#1e293b", linewidth=1, zorder=0)

ax.legend(facecolor="#1e293b", edgecolor="#334155",
          labelcolor="white", fontsize=9)

# Annotate story point values
for w, a in zip(weeks, actual):
    ax.annotate(str(a), (w, a), textcoords="offset points",
                xytext=(4, 6), color="#e2e8f0", fontsize=7.5)

plt.tight_layout()
plt.savefig(f"{OUT}/burndown_chart.png", dpi=180, bbox_inches="tight",
            facecolor="#0f172a")
plt.close()
print("Burndown saved.")
print("\nAll charts generated successfully.")
