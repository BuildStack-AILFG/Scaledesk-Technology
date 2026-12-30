"""ScaleDesk site illustrations — original artwork, no third-party images.

PeopleForGrow (HR) scenes are drawn here. The other products' illustrations in public/images/products/
are copied from each product's own site (same kit, same licence: ours).
Run from the repo root: `python scripts/site-illustrations/build.py`
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from draw import CARD, FRONTEND, INK, LINE, MUTED, Svg  # noqa: E402

O = "#E58A00"        # PeopleForGrow accent (lib/catalog/platforms.js)
O_DARK = "#B86E00"
NAVY = "#0A2F6B"     # ScaleDesk navy
TEAL = "#00A3B0"
GREEN = "#16A34A"
RED = "#E5484D"
BLUE = "#0A5FBE"
THEME = {
    "bg1": "#FFF9F0", "bg2": "#FCE7C8", "glow": "#FFC46B", "glow_op": 0.5, "dot": O_DARK, "dot_op": 0.08, "shadow_op": 0.13,
    "header": NAVY, "avatar": O_DARK, "wallpaper": "#F7F8FA", "wall_dot": NAVY, "out": "#FFF1DC", "out_text": INK,
    "out_time": MUTED, "in": CARD, "link": BLUE, "frame": "#0F172A",
}
W, H = 800, 400


def new(glow=(0.8, 0.15)):
    s = Svg(W, H, THEME)
    s.background(glow)
    return s


def attendance():
    s = new()
    s.card(30, 30, 470, 340)
    s.text(52, 66, "Attendance · today", 17, INK, 800)
    s.chip(330, 46, "Mon, 14 Oct", "#FFF4E2", O_DARK, 12, "calendar-days")
    rows = [("Priya Nair", "09:02", "Present", GREEN), ("Arjun Mehta", "09:41", "Late", O), ("Neha Gupta", "—", "On leave", BLUE),
            ("Kabir Singh", "08:55", "Present", GREEN), ("Sana Qureshi", "09:10", "Present", GREEN)]
    for i, (n, t, st, c) in enumerate(rows):
        y = 92 + i * 54
        s.rect(46, y, 438, 44, 10, "#FAFBFC", LINE)
        s.avatar(70, y + 22, 14, "".join(p[0] for p in n.split()), [NAVY, TEAL, O_DARK, "#7C3AED", BLUE][i])
        s.text(94, y + 27, n, 13.5, INK, 700)
        s.icon("clock", 262, y + 13, 17, MUTED)
        s.text(286, y + 27, t, 13, INK, 600)
        s.chip(370, y + 10, st, c + "1A", c, 11.5)
    s.card(530, 40, 240, 150)
    s.text(550, 72, "Present today", 13, MUTED, 600)
    s.text(550, 112, "42 / 46", 32, INK, 800)
    s.rect(550, 132, 200, 10, 5, "#F1F2F4")
    s.rect(550, 132, 200 * 42 / 46, 10, 5, O)
    s.text(550, 168, "2 late · 2 on leave", 12.5, MUTED)
    s.card(530, 210, 240, 150)
    s.icon_badge("fingerprint-pattern", 568, 254, 20, O, shadow=False)
    s.text(598, 248, "Check-in", 15, INK, 800)
    s.text(598, 268, "from phone or desk", 12.5, MUTED)
    s.chip(550, 300, "Leave requests in one tap", "#FFF4E2", O_DARK, 11.5, "calendar-days")
    return s


def payroll():
    s = new((0.15, 0.2))
    s.card(30, 30, 330, 340)
    s.text(52, 66, "Payroll · October", 17, INK, 800)
    s.chip(240, 46, "Ready", "#E7F7EE", GREEN, 12, "check")
    for i, (k, v) in enumerate((("Employees", "46"), ("Working days", "23"), ("Gross pay", "₹18,42,600"), ("PF + ESI + PT", "₹2,21,100"), ("Net pay", "₹16,21,500"))):
        y = 104 + i * 40
        s.text(52, y, k, 13.5, MUTED, 600)
        s.text(338, y, v, 14.5 if i < 4 else 17, INK if i < 4 else O_DARK, 700 if i < 4 else 800, "end")
        if i < 4:
            s.line(52, y + 14, 338, y + 14, LINE, 1)
    s.rect(52, 310, 286, 44, 22, NAVY)
    s.text(195, 338, "Run payroll", 15, "#FFFFFF", 700, "middle")
    s.path("M360 200 C 400 200, 395 150, 420 150", stroke=O, sw=2.4, dash="6 7")
    s.card(420, 40, 350, 230)
    s.icon_badge("file-text", 456, 80, 18, O, shadow=False)
    s.text(484, 76, "Payslip · Priya Nair", 15, INK, 800)
    s.text(484, 96, "October 2026", 12.5, MUTED)
    for i, (k, v) in enumerate((("Basic", "₹32,000"), ("HRA", "₹12,800"), ("Allowances", "₹6,200"), ("Deductions", "– ₹4,350"))):
        y = 134 + i * 28
        s.text(442, y, k, 13, MUTED, 600)
        s.text(750, y, v, 13.5, INK, 700, "end")
    s.text(442, 254, "Net pay", 13.5, INK, 800)
    s.text(750, 254, "₹46,650", 17, O_DARK, 800, "end")
    s.card(420, 290, 350, 80)
    s.icon_badge("send", 456, 330, 18, GREEN, shadow=False)
    s.text(484, 326, "Payslips shared with 46 employees", 14, INK, 700)
    s.text(484, 346, "by email and in the employee app", 12.5, MUTED)
    return s


def lifecycle():
    s = new((0.5, 0.0))
    stages = [("user-plus", "Offer", "Signed"), ("clipboard-check", "Onboarding", "7 of 9 done"), ("calendar-check", "Probation", "Review 12 Dec"),
              ("trending-up", "Appraisal", "Due March"), ("log-out", "Exit", "—")]
    for i, (ic, t, sub) in enumerate(stages):
        x = 40 + i * 148
        on = i <= 1
        s.card(x, 40, 132, 112, 14)
        s.icon_badge(ic, x + 30, 76, 16, O if on else "#C9CED6", shadow=False)
        s.text(x + 16, 120, t, 14, INK, 800)
        s.text(x + 16, 140, sub, 11.5, MUTED)
        if i < 4:
            s.line(x + 132, 96, x + 148, 96, O if i < 1 else "#D5D9E0", 3)
    s.card(40, 176, 420, 194)
    s.avatar(84, 222, 24, "AM", TEAL)
    s.text(120, 216, "Arjun Mehta", 17, INK, 800)
    s.text(120, 238, "Sales Executive · joined 2 Oct", 12.5, MUTED)
    for i, (t, done) in enumerate((("Offer letter signed", True), ("ID & bank details", True), ("Laptop & email", True), ("Policy acknowledgement", False))):
        y = 270 + i * 24
        s.icon("circle-check" if done else "circle", 62, y - 13, 16, GREEN if done else "#B8BEC8", 2.2)
        s.text(86, y, t, 13.5, INK if done else MUTED, 600)
    s.card(480, 176, 290, 194)
    s.text(500, 208, "Documents", 15, INK, 800)
    for i, (n, c) in enumerate((("Offer_letter.pdf", RED), ("Aadhaar_masked.pdf", RED), ("Form_16.pdf", RED), ("Appraisal_2025.docx", BLUE))):
        y = 226 + i * 34
        s.rect(500, y, 250, 28, 8, "#FAFBFC", LINE)
        s.icon("file-text", 510, y + 6, 16, c)
        s.text(534, y + 19, n, 12.5, INK, 600)
    return s


SCENES = {"peopleforgrow/attendance": attendance, "peopleforgrow/payroll": payroll, "peopleforgrow/lifecycle": lifecycle}

if __name__ == "__main__":
    out = FRONTEND / "public" / "images" / "products"
    for name, fn in SCENES.items():
        f = out / f"{name}.svg"
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(fn().render(), encoding="utf-8")
        print(name)
