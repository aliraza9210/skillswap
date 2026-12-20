import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def create_deck():
    prs = Presentation()
    # 16:9 widescreen
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette
    BG_DARK = RGBColor(15, 23, 42)        # #0F172A
    CARD_BG = RGBColor(30, 41, 59)        # #1E293B
    CARD_BORDER = RGBColor(51, 65, 85)    # #334155
    PRIMARY_INDIGO = RGBColor(99, 102, 241) # #6366F1
    LIGHT_INDIGO = RGBColor(129, 140, 248)  # #818CF8
    VIOLET = RGBColor(192, 132, 252)        # #C084FC
    TEXT_WHITE = RGBColor(255, 255, 255)
    TEXT_GRAY = RGBColor(148, 163, 184)     # #94A3B8
    TEXT_LIGHT = RGBColor(203, 213, 225)    # #CBD5E1
    BADGE_BG = RGBColor(49, 46, 129)       # #312E81

    blank_slide_layout = prs.slide_layouts[6]

    def set_slide_background(slide):
        bg = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5)
        )
        bg.fill.solid()
        bg.fill.fore_color.rgb = BG_DARK
        bg.line.color.rgb = BG_DARK
        return bg

    def add_badge(slide, text, top=Inches(0.6), left=Inches(0.8)):
        badge = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE, left, top, Inches(2.8), Inches(0.42)
        )
        badge.fill.solid()
        badge.fill.fore_color.rgb = BADGE_BG
        badge.line.color.rgb = PRIMARY_INDIGO
        badge.line.width = Pt(1.5)
        tf = badge.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = text
        p.alignment = PP_ALIGN.CENTER
        p.font.size = Pt(11.5)
        p.font.bold = True
        p.font.color.rgb = LIGHT_INDIGO
        return badge

    def add_header(slide, badge_text, title_text, subtitle_text):
        add_badge(slide, badge_text)
        
        # Title
        tb_title = slide.shapes.add_textbox(Inches(0.8), Inches(1.15), Inches(11.7), Inches(0.75))
        tf_title = tb_title.text_frame
        tf_title.word_wrap = True
        p_title = tf_title.paragraphs[0]
        p_title.text = title_text
        p_title.font.size = Pt(28)
        p_title.font.bold = True
        p_title.font.color.rgb = TEXT_WHITE
        
        # Subtitle
        tb_sub = slide.shapes.add_textbox(Inches(0.8), Inches(1.85), Inches(11.7), Inches(0.45))
        tf_sub = tb_sub.text_frame
        tf_sub.word_wrap = True
        p_sub = tf_sub.paragraphs[0]
        p_sub.text = subtitle_text
        p_sub.font.size = Pt(14)
        p_sub.font.color.rgb = TEXT_GRAY

    def add_card(slide, left, top, width, height, title, text, icon=""):
        card = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height
        )
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = CARD_BORDER
        card.line.width = Pt(1)

        tf = card.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.25)
        tf.margin_right = Inches(0.25)
        tf.margin_top = Inches(0.22)
        tf.margin_bottom = Inches(0.2)

        # Title / Icon
        p1 = tf.paragraphs[0]
        p1.text = f"{icon} {title}".strip()
        p1.font.size = Pt(16)
        p1.font.bold = True
        p1.font.color.rgb = LIGHT_INDIGO
        p1.space_after = Pt(8)

        # Description text
        p2 = tf.add_paragraph()
        p2.text = text
        p2.font.size = Pt(13)
        p2.font.color.rgb = TEXT_LIGHT
        p2.line_spacing = 1.2
        return card

    # ==========================================
    # SLIDE 1: Title Slide
    # ==========================================
    s1 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s1)
    add_badge(s1, "🚀 Project Presentation", top=Inches(1.0), left=Inches(0.8))

    tb_main = s1.shapes.add_textbox(Inches(0.8), Inches(1.6), Inches(11.7), Inches(1.6))
    tf_main = tb_main.text_frame
    tf_main.word_wrap = True
    p1 = tf_main.paragraphs[0]
    p1.text = "Welcome to SkillSwap"
    p1.font.size = Pt(44)
    p1.font.bold = True
    p1.font.color.rgb = TEXT_WHITE
    p1.space_after = Pt(6)

    p2 = tf_main.add_paragraph()
    p2.text = "A Modern Peer-to-Peer Knowledge & Skill Barter Platform"
    p2.font.size = Pt(18)
    p2.font.color.rgb = LIGHT_INDIGO

    card_w = Inches(3.64)
    add_card(s1, Inches(0.8), Inches(3.6), card_w, Inches(2.8),
             "100% Cashless",
             "Exchange skills and knowledge directly with peers without spending or charging any money.",
             "🤝")

    add_card(s1, Inches(4.84), Inches(3.6), card_w, Inches(2.8),
             "Smart Matching",
             "AI matching engine automatically pairs users based on complementary skills, timezones, and schedules.",
             "🧠")

    add_card(s1, Inches(8.88), Inches(3.6), card_w, Inches(2.8),
             "Live & Video Hub",
             "Learn via 1-on-1 live video calls and recorded video lessons with auto progress tracking.",
             "🎥")

    # ==========================================
    # SLIDE 2: The Problem
    # ==========================================
    s2 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s2)
    add_header(s2, "⚠️ The Problem", "Why Do We Need SkillSwap?",
               "Traditional online learning models create huge barriers for everyday learners.")

    grid_w = Inches(5.65)
    grid_h = Inches(2.1)
    add_card(s2, Inches(0.8), Inches(2.5), grid_w, grid_h,
             "Expensive Online Courses",
             "Bootcamps and certified courses cost hundreds or thousands of dollars, making high-quality education unaffordable.",
             "💰")

    add_card(s2, Inches(6.88), Inches(2.5), grid_w, grid_h,
             "No 1-on-1 Guidance",
             "Pre-recorded tutorials cannot answer personal questions, review your code, or give personalized feedback.",
             "👤")

    add_card(s2, Inches(0.8), Inches(4.8), grid_w, grid_h,
             "Unused Skills",
             "Millions of people have great skills (like Coding or Design) but have no direct way to barter them for new knowledge.",
             "❓")

    add_card(s2, Inches(6.88), Inches(4.8), grid_w, grid_h,
             "Lack of Trust & Safety",
             "Finding learning partners on social media is disorganized and lacks structured agreements, schedules, and accountability.",
             "🔒")

    # ==========================================
    # SLIDE 3: The Solution
    # ==========================================
    s3 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s3)
    add_header(s3, "💡 The Solution", "How SkillSwap Solves It",
               "A structured, safe, and friendly platform built exclusively for reciprocal skill exchanges.")

    c_w = Inches(3.64)
    add_card(s3, Inches(0.8), Inches(2.6), c_w, Inches(4.0),
             "Fair Reciprocal Barter",
             "You teach what you know best, and in return, someone teaches you what you want to learn. Both parties benefit equally.",
             "🔄")

    add_card(s3, Inches(4.84), Inches(2.6), c_w, Inches(4.0),
             "Structured Agreements",
             "Set exact session counts (e.g., 8 classes), durations, schedules, and learning goals in a legally tracked barter agreement.",
             "📜")

    add_card(s3, Inches(8.88), Inches(2.6), c_w, Inches(4.0),
             "Trust & Community Reviews",
             "Verified user badges, transparent 5-star ratings, and community reviews ensure high teaching quality and accountability.",
             "⭐")

    # ==========================================
    # SLIDE 4: Smart Matching Engine
    # ==========================================
    s4 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s4)
    add_header(s4, "🧠 Smart Algorithm", "Intelligent Matchmaking System",
               "Our 5-factor scoring engine automatically calculates a 0–100% compatibility score for every pair.")

    add_card(s4, Inches(0.8), Inches(2.5), grid_w, grid_h,
             "Mutual Skill Overlap (50%)",
             "Matches people who teach what you want to learn, and want to learn what you can teach.",
             "🎯")

    add_card(s4, Inches(6.88), Inches(2.5), grid_w, grid_h,
             "Schedule & Timezone (15%)",
             "Compares weekly free days and time slots to ensure you can actually meet comfortably.",
             "⏰")

    add_card(s4, Inches(0.8), Inches(4.8), grid_w, grid_h,
             "Experience Level (10%)",
             "Pairs beginners and intermediate learners with proficient, experienced mentors.",
             "📊")

    add_card(s4, Inches(6.88), Inches(4.8), grid_w, grid_h,
             "Trust & Rating Score (10%)",
             "Boosts verified users who have positive review histories and completed past exchanges.",
             "🛡️")

    # ==========================================
    # SLIDE 5: How It Works
    # ==========================================
    s5 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s5)
    add_header(s5, "🚀 User Journey", "How It Works in 4 Easy Steps",
               "A smooth, intuitive process from discovering a partner to completing your barter.")

    step_w = Inches(2.68)
    add_card(s5, Inches(0.8), Inches(2.6), step_w, Inches(4.0),
             "1. Create Profile",
             "Set up your profile with your bio, timezone, skills you teach, and skills you want to learn.",
             "1️⃣")

    add_card(s5, Inches(3.78), Inches(2.6), step_w, Inches(4.0),
             "2. Send Proposal",
             "Find a compatible match and send a proposal with session counts, duration, and preferred times.",
             "2️⃣")

    add_card(s5, Inches(6.76), Inches(2.6), step_w, Inches(4.0),
             "3. Learn Together",
             "Conduct live video calls, share study resources, and watch recorded video lectures with progress tracking.",
             "3️⃣")

    add_card(s5, Inches(9.74), Inches(2.6), step_w, Inches(4.0),
             "4. Rate & Review",
             "Mark your barter complete and leave honest ratings to build your reputation on the platform.",
             "4️⃣")

    # ==========================================
    # SLIDE 6: Key Features
    # ==========================================
    s6 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s6)
    add_header(s6, "✨ Core Features", "Everything You Need to Learn & Teach",
               "A full suite of collaborative tools built directly into every exchange agreement.")

    f_w = Inches(3.64)
    f_h = Inches(1.95)
    add_card(s6, Inches(0.8), Inches(2.5), f_w, f_h,
             "Real-Time Chat",
             "Instant direct messaging with online presence, typing status, and unread badges.",
             "💬")

    add_card(s6, Inches(4.84), Inches(2.5), f_w, f_h,
             "Video Classroom",
             "Upload class recordings with auto-progress tracking and resume playback.",
             "📹")

    add_card(s6, Inches(8.88), Inches(2.5), f_w, f_h,
             "Resource Center",
             "Attach PDF cheat sheets, code files, and study notes directly to agreements.",
             "📁")

    add_card(s6, Inches(0.8), Inches(4.7), f_w, f_h,
             "Session Calendar",
             "Timezone-aware scheduling with 1-click WhatsApp invite link generator.",
             "📅")

    add_card(s6, Inches(4.84), Inches(4.7), f_w, f_h,
             "Progress Tracker",
             "Visual progress bar showing completed vs. remaining classes for both roles.",
             "📈")

    add_card(s6, Inches(8.88), Inches(4.7), f_w, f_h,
             "Live Notifications",
             "Instant alerts for incoming proposals, scheduled sessions, and new messages.",
             "🔔")

    # ==========================================
    # SLIDE 7: Safety & Admin Control
    # ==========================================
    s7 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s7)
    add_header(s7, "🛡️ Admin & Safety", "Trust, Safety & Community Control",
               "Powerful moderation tools to ensure a respectful, active, and high-quality community.")

    add_card(s7, Inches(0.8), Inches(2.6), c_w, Inches(4.0),
             "User Moderation",
             "Admins can review all user profiles, grant verified badges, or suspend and ban accounts violating community standards.",
             "👥")

    add_card(s7, Inches(4.84), Inches(2.6), c_w, Inches(4.0),
             "Skills Taxonomy",
             "Add, edit, and categorize skills (Web Dev, AI, Marketing, Design) and manage popularity rankings across the platform.",
             "🏷️")

    add_card(s7, Inches(8.88), Inches(2.6), c_w, Inches(4.0),
             "Analytics & Reports",
             "Visual dashboard charts tracking user growth, active agreements, completed sessions, and user dispute reports.",
             "📊")

    # ==========================================
    # SLIDE 8: Tech Stack
    # ==========================================
    s8 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s8)
    add_header(s8, "⚡ Technology Stack", "Built with Modern Technologies",
               "Fast, responsive, secure, and easily scalable architecture.")

    t_w = Inches(5.65)
    t_h = Inches(4.1)

    card_front = s8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(2.6), t_w, t_h)
    card_front.fill.solid()
    card_front.fill.fore_color.rgb = CARD_BG
    card_front.line.color.rgb = CARD_BORDER
    tf_f = card_front.text_frame
    tf_f.word_wrap = True
    tf_f.margin_left = Inches(0.3)
    tf_f.margin_top = Inches(0.3)
    p_f0 = tf_f.paragraphs[0]
    p_f0.text = "💻 Frontend (Client)"
    p_f0.font.size = Pt(18)
    p_f0.font.bold = True
    p_f0.font.color.rgb = LIGHT_INDIGO
    p_f0.space_after = Pt(14)

    items_front = [
        ("React 18 & Vite", "Lightning fast user interface & instant page loads"),
        ("TypeScript", "Type-safe, reliable and bug-free code"),
        ("Tailwind CSS", "Modern responsive dark/light styling"),
        ("Redux Toolkit & React Query", "Smooth global state & server caching"),
        ("Framer Motion", "Sleek, fluid animations & UI transitions")
    ]
    for name, desc in items_front:
        pf = tf_f.add_paragraph()
        pf.text = f"• {name}: {desc}"
        pf.font.size = Pt(12.5)
        pf.font.color.rgb = TEXT_LIGHT
        pf.space_after = Pt(6)

    card_back = s8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.88), Inches(2.6), t_w, t_h)
    card_back.fill.solid()
    card_back.fill.fore_color.rgb = CARD_BG
    card_back.line.color.rgb = CARD_BORDER
    tf_b = card_back.text_frame
    tf_b.word_wrap = True
    tf_b.margin_left = Inches(0.3)
    tf_b.margin_top = Inches(0.3)
    p_b0 = tf_b.paragraphs[0]
    p_b0.text = "⚙️ Backend (Server)"
    p_b0.font.size = Pt(18)
    p_b0.font.bold = True
    p_b0.font.color.rgb = LIGHT_INDIGO
    p_b0.space_after = Pt(14)

    items_back = [
        ("Node.js & Express 5", "High performance REST API server"),
        ("MongoDB & Mongoose", "Flexible, scalable NoSQL database"),
        ("Socket.IO Gateway", "Real-time WebSocket chat & notifications"),
        ("JWT Authentication", "Secure access tokens & refresh token rotation"),
        ("Cloudinary & Multer", "Fast video lecture & resource storage")
    ]
    for name, desc in items_back:
        pb = tf_b.add_paragraph()
        pb.text = f"• {name}: {desc}"
        pb.font.size = Pt(12.5)
        pb.font.color.rgb = TEXT_LIGHT
        pb.space_after = Pt(6)

    # ==========================================
    # SLIDE 9: Thank You & Author
    # ==========================================
    s9 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(s9)
    add_badge(s9, "🎉 Conclusion", top=Inches(0.6), left=Inches(0.8))

    tb_ty = s9.shapes.add_textbox(Inches(0.8), Inches(1.15), Inches(11.7), Inches(0.9))
    tf_ty = tb_ty.text_frame
    tf_ty.word_wrap = True
    p_ty = tf_ty.paragraphs[0]
    p_ty.text = "Thank You!"
    p_ty.font.size = Pt(40)
    p_ty.font.bold = True
    p_ty.font.color.rgb = TEXT_WHITE
    p_ty.space_after = Pt(4)

    p_tys = tf_ty.add_paragraph()
    p_tys.text = "Questions, Feedback & Collaboration are warmly welcomed."
    p_tys.font.size = Pt(15)
    p_tys.font.color.rgb = TEXT_GRAY

    # Author Container Box
    author_card = s9.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(2.4), Inches(11.73), Inches(4.3)
    )
    author_card.fill.solid()
    author_card.fill.fore_color.rgb = CARD_BG
    author_card.line.color.rgb = PRIMARY_INDIGO
    author_card.line.width = Pt(1.8)

    tf_a = author_card.text_frame
    tf_a.word_wrap = True
    tf_a.margin_left = Inches(0.4)
    tf_a.margin_right = Inches(0.4)
    tf_a.margin_top = Inches(0.3)

    p_a1 = tf_a.paragraphs[0]
    p_a1.text = "👨‍💻 Project Developer: Muhammad Ali Raza"
    p_a1.font.size = Pt(22)
    p_a1.font.bold = True
    p_a1.font.color.rgb = LIGHT_INDIGO
    p_a1.space_after = Pt(6)

    p_a2 = tf_a.add_paragraph()
    p_a2.text = "Full-Stack Web & Software Developer specializing in modern, scalable web platforms."
    p_a2.font.size = Pt(13.5)
    p_a2.font.color.rgb = TEXT_LIGHT
    p_a2.space_after = Pt(16)

    p_a3 = tf_a.add_paragraph()
    p_a3.text = "🛠️ Core Programming Skillset:"
    p_a3.font.size = Pt(15)
    p_a3.font.bold = True
    p_a3.font.color.rgb = VIOLET
    p_a3.space_after = Pt(8)

    skill_lines = [
        ("• Frontend Development", "React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Redux Toolkit"),
        ("• Backend Development", "Node.js, Express.js, RESTful APIs, WebSocket / Socket.io, JWT Authentication"),
        ("• Databases & Storage", "MongoDB, Mongoose ODM, PostgreSQL, Cloudinary Media Management"),
        ("• Programming Languages", "JavaScript, TypeScript, Python, C++"),
        ("• DevOps, Tools & Workflow", "Git, GitHub, Docker, Postman, Linux, Vite, Nginx")
    ]

    for category, skill_str in skill_lines:
        ps = tf_a.add_paragraph()
        ps.text = f"{category}: {skill_str}"
        ps.font.size = Pt(12)
        ps.font.color.rgb = TEXT_LIGHT
        ps.space_after = Pt(4)

    # Save presentation
    output_path = "SkillSwap_Presentation.pptx"
    prs.save(output_path)
    print(f"Presentation successfully saved to: {output_path}")

if __name__ == "__main__":
    create_deck()
