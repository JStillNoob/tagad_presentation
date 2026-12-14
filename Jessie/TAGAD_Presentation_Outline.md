# TAGAD Interactive Research Presentation — Slide-by-Slide Outline

**Project Title:** TAGAD: Enhancing Classroom Engagement through Real-Time Monitoring Using YOLO, MediaPipe, and Support Vector Machine  
**Institution:** College of Computing Education, BS in Information Technology — University of Mindanao, Matina, Davao City  
**Researchers:** Jessie M. Alegado Jr., Kaye Ashley B. Mizal, John Nikolai O. Lloren  
**Research Adviser:** Somerset Elcid R. Siang, DIT  
**Primary Source:** `ACM_Alegado_Mizal_Lloren_final.pdf` & actual TAGAD Vue 3 + Django codebase  
**Format:** 23-Slide 16:9 Interactive Website Presentation (`TAGAD_Presentation/`)

> **Note on Missing Information:** Individual per-member development roles (e.g., Frontend Lead, ML Engineer) are not explicitly listed in `ACM_Alegado_Mizal_Lloren_final.pdf`. Slide 2 labels all three authors accurately as *Researcher · BSIT* rather than inventing role titles; roles can be customized in `src/data/presentationData.js` if desired before defense.

---

## Section 1 — Team Introduction (Slides 1–2)

### Slide 1 — Opening Title Slide
- **Title:** TAGAD: Enhancing Classroom Engagement through Real-Time Monitoring Using YOLO, MediaPipe, and Support Vector Machine
- **Main Content:** Official TAGAD eye-circuit logo, research title with masked word-rise animation, institutional affiliation (University of Mindanao), core tech stack strip (YOLOv11n · MediaPipe Face Landmarker · RBF-SVM · Vue 3 & Django), classroom analytics illustration card, researcher & adviser names.
- **Purpose:** Establish a strong, modern conference-presentation visual tone aligned with TAGAD's deep navy (`#08112F`) and indigo (`#5A77DF`) identity.
- **Talking Points:** Greet the defense panel, state the research title clearly, and frame TAGAD as a privacy-first real-time classroom analytics platform.

### Slide 2 — Research Team & What TAGAD Is
- **Title:** Meet the Research Team & What TAGAD Is
- **Main Content:** Researcher profile cards (Jessie M. Alegado Jr., Kaye Ashley B. Mizal, John Nikolai O. Lloren), Research Adviser card (Somerset Elcid R. Siang, DIT), concise project overview with TAGAD's teacher illustration, SDG 4 alignment, and three core pillars (3-Camera Monitoring, Slide-Synchronized Analytics, RA 10173 Privacy).
- **Purpose:** Introduce the presenters and provide a plain-English summary of TAGAD before diving into the problem.
- **Talking Points:** Introduce each member and adviser; explain in one sentence what TAGAD solves for face-to-face classrooms.

---

## Section 2 — Problem of the Study & Motivation (Slides 3–5)

### Slide 3 — The Philippine Classroom Engagement Challenge
- **Title:** Why Real-Time Classroom Engagement Monitoring Matters
- **Main Content:** Animated KPI stat cards backed by literature: 53 instructional days lost (~30% learning time, SY 2023–24, PIDS/EDCOM 2 [5]); 1:40 student-teacher ratio & ~86,000 unfilled DepEd posts [10]; ~35% CHED college dropout rate traced to early disengagement [7]; 2.04/5 local classroom engagement score [4]; synthesis band on crowded classrooms, reactive observation, and resource constraints.
- **Purpose:** Ground the study's urgency in documented Philippine and Davao City educational data before introducing technology.
- **Talking Points:** Connect lost instructional days and 1:40 class sizes to why teachers cannot manually track every learner's attention while lecturing.

### Slide 4 — Davao City SHS Survey Findings
- **Title:** Davao City SHS Survey: Limitations of Manual Observation
- **Main Content:** Animated horizontal bar chart (Table 2; `n = 20` SHS teachers, `n = 22` SHS students, Feb–Jun 2026): 95.5% students get distracted during lectures, 95% teachers see students appear attentive while distracted, 80% struggle to spot confusion in real time, 80% detect disengagement only after assessments, 60% struggle monitoring everyone simultaneously. Highlighted acceptance banner: 95.0% teachers & 90.9% students open to AI monitoring. Right panel: 3 critical gaps + teacher cognitive load [31][32] + positive re-engagement practices informing TAGAD's recommendations.
- **Purpose:** Prove the real-world monitoring gap using primary local evidence from Davao City educators and students.
- **Talking Points:** Emphasize invisible distraction (95%), post-quiz lag (80%), and high stakeholder openness to supportive, non-embarrassing AI insights.

### Slide 5 — Research Gap: Existing Platforms vs. TAGAD
- **Title:** The Research Gap: Existing Platforms vs. TAGAD
- **Main Content:** Structured feature comparison matrix (Table 1) contrasting BeeHonest [17], ClassEngage AI [16], and SeenMood [15] against TAGAD across setting, AI stack, monitored states, slide synchronization, and privacy/guidance; bottom problem-vs-solution visual strip.
- **Purpose:** Clarify exactly what existing platforms lack (physical face-to-face classroom support tied directly to presentation slides + actionable recommendations) and how TAGAD fills that gap.
- **Talking Points:** Contrast exam proctoring and online conferencing tools with TAGAD's slide-linked face-to-face analytics and privacy-preserving architecture.

---

## Section 3 — Research Objectives (Slide 6)

### Slide 6 — General & Specific Objectives Mapped to TAGAD
- **Title:** Research Objectives Connected to TAGAD Capabilities
- **Main Content:** General Objective 1.3.1 banner + 4 sequential rows with animated SVG connectors mapping Specific Objectives 1.3.2.1 (Detect & Extract), 1.3.2.2 (Classify 5 States), 1.3.2.3 (Analyze per Slide), and 1.3.2.4 (Recommend & Report) directly to implemented TAGAD modules.
- **Purpose:** Show tight alignment between academic objectives and engineering deliverables.
- **Talking Points:** Trace each specific objective left-to-right into the exact module the panel will see in the methodology and live demo.

---

## Section 4 — Research Methodology (Slides 7–10)

### Slide 7 — Spiral Development Model & 5 Iterative Cycles
- **Title:** Spiral Development Model: 5 Risk-Driven Engineering Cycles
- **Main Content:** 4-quadrant Spiral SDLC diagram (Plan, Risk Analysis, Development, Evaluation over ~10 months [24]) paired with an interactive list of the 5 actual completed pipeline cycles (Table X, p. 27) detailing each risk discovered, action taken, and measured result.
- **Purpose:** Show rigorous, risk-driven iterative engineering — including catching 98.46% near-duplicate leakage and overcoming the webcam-to-classroom domain gap.
- **Talking Points:** Walk briefly through Cycles 1–5, spotlighting Cycle 3 (leakage audit) and Cycle 5 (DIPSER + elevation augmentation raising Engaged recall 15× from 3.80% to 56.90%).

### Slide 8 — End-to-End Computer Vision & Engagement Pipeline
- **Title:** Real-Time Monitoring Pipeline: Camera to Teacher Dashboard
- **Main Content:** Interactive 7-stage animated pipeline diagram (`Camera Input → YOLOv11n → MediaPipe → Features → SVM Model → Slide Sync → Dashboard`) with animated data-pulse connectors, clickable stage inspector, 5 official engagement state badges (+ *Unclassified* fallback), and RA 10173 privacy shield.
- **Purpose:** Make TAGAD's full computer vision and ML pipeline crystal clear to both technical and non-technical panel members.
- **Talking Points:** Step through the 7 stages cleanly; emphasize that occluded faces remain *Unclassified* and zero face images are ever stored.

### Slide 9 — Smart Classroom 3-Camera Geometry, Features & Scoring
- **Title:** Smart Classroom 3-Camera Setup, Features & Scoring Bands
- **Main Content:** Official Figure 4 3-Camera Classroom Layout (Front, Left, Right TP-Link VIGI C440I 1080p PoE cameras, 2–5 m optimal range, 3.0 FPS/cam, ≤ 40 students); Table 10 feature breakdown (5 head pose/gaze + 20 MediaPipe blendshapes + 10 rolling temporal stats); Equations 2–4 (`DR_slide`, `ES_slide`, `OE`, >50% alert threshold); Table 8 4-level Engagement Score Rating Bands & recommendations.
- **Purpose:** Connect physical classroom setup and extracted numerical geometry to interpretable teacher-facing scores and advice.
- **Talking Points:** Explain why 3 cameras reduce blind spots, why 20 blendshapes matter beyond head angles, and how raw percentages turn into four actionable rating bands.

### Slide 10 — System Architecture & Technology Stack
- **Title:** Three-Tier Hybrid Edge-Cloud Architecture & RBAC
- **Main Content:** Clean 3-layer diagram with animated bidirectional connectors: Client Browser (Vue 3, Tailwind, Chart.js) ↔ Server & Local Edge AI (Django 5.2, DRF, Channels WebSockets, Redis, Outbound HTTPS Station Key, CUDA RTX 4050 worker with SHA-256 model check) ↔ PostgreSQL (26 normalized tables). Bottom strip: 4 RBAC user roles (System Admin, Org Admin, IT Admin, Teacher; Table 3).
- **Purpose:** Demonstrate production-grade software architecture, local edge privacy, and multi-tenant SaaS scalability.
- **Talking Points:** Highlight that teachers need only a browser, video stays local on the campus LAN, and outbound HTTPS station keys eliminate router port forwarding.

---

## Section 5 — System Demonstration / Prototype (Slides 11–17)

### Slide 11 — Prototype Walkthrough Overview
- **Title:** Inside the Actual TAGAD Web Application
- **Main Content:** Section divider with TAGAD platform illustration, 6-step teacher/admin workflow roadmap, and note on interactive zoom-in callouts (`1–4`).
- **Purpose:** Frame the prototype demonstration as a walkthrough of the real, running Vue 3 + Django application.
- **Talking Points:** Clarify that every screenshot is captured directly from the live TAGAD system — no mockups, no unfinished features presented as done.

### Slide 12 — Demo 1: Public Portal & Role-Based Authentication
- **Title:** Authentication & Public Portal
- **Main Content:** Interactive zoomable screenshots of actual TAGAD `LoginView.vue` and `LandingView.vue` with 4 clickable focus pins (Institutional `#1A2A66` panel, Encrypted 4-Role Sign-In, 5-attempt/15-min lockout protection, RA 10173 Privacy Policy links).
- **Purpose:** Showcase secure role-based access, tenant isolation, and clean first-impression branding.
- **Talking Points:** Click pins 1–4 to highlight security protections and privacy transparency right at login.

### Slide 13 — Demo 2: Teacher Dashboard & Daily Schedule
- **Title:** Teacher Dashboard & Daily Schedule Overview
- **Main Content:** Interactive zoomable screenshot of actual `DashboardView.vue` with 4 focus pins (Quick-Launch Hero, Daily KPI Cards, Today's Engagement Donut + crimson `1 alert` indicator, Daily Agenda Calendar Rail).
- **Purpose:** Show how teachers monitor daily class status and engagement summaries without cognitive overload.
- **Talking Points:** Highlight how the dashboard combines schedule awareness, historical engagement, and active alert visibility on one calm screen.

### Slide 14 — Demo 3: Classroom, Subject & 3-Camera Management
- **Title:** Classroom, Subject & Multi-Camera Management
- **Main Content:** Interactive zoomable screenshot of actual `StudentsView.vue` (Org/IT Admin view) with 4 focus pins (Quick Setup Wizard, 4-Step Setup Order Bar, Room/Camera Inventory Counters, Multi-Tab Resource Manager for Classrooms, Cameras, Subjects, Schedules & Edge Stations).
- **Purpose:** Demonstrate multi-tenant school administration and hardware readiness workflows.
- **Talking Points:** Explain how separating physical classrooms from subjects lets multiple teachers share one 3-camera room effortlessly.

### Slide 15 — Demo 4: Presentation Upload & Guided Session Setup
- **Title:** Presentation Upload & Guided Session Setup
- **Main Content:** Interactive zoomable screenshot of actual `SessionView.vue` (Setup state) with 4 focus pins (Today's Classes quick-load, 3-Step Readiness Progress, PPTX/PDF Presentation Library with automated LibreOffice/PyMuPDF slide conversion, Saved Multi-Day Lessons & History).
- **Purpose:** Demonstrate how TAGAD establishes the slide index required for Objective 1.3.2.3 and supports multi-day lesson continuity.
- **Talking Points:** Emphasize how teachers simply pick their class and uploaded deck; TAGAD checks cameras and starts after a safe 5-second countdown.

### Slide 16 — Demo 5: Live Classroom Monitoring, Multi-Camera Health & Alerts
- **Title:** Live Classroom Monitoring, Multi-Camera Health & Alerts
- **Main Content:** Interactive tabbed showcase featuring actual active `SessionView.vue` (Slide 2 of 9 presenter stage, Front/Left/Right VIGI C440I cameras Online at 3 FPS with opt-in live `#track_id` preview, real-time WebSocket 5-state bars, Unclassified count, >50% alert mechanism, Save & Continue Later / Finish Lesson controls) plus reference tabs for YOLOv11n Head Detection and MediaPipe Face Mesh.
- **Purpose:** Deliver the centerpiece demonstration of real-time slide-synchronized classroom monitoring.
- **Talking Points:** Zoom into the slide stage, 3 online camera workers, and live WebSocket panel; emphasize resilient slide continuation even if a camera reconnects.

### Slide 17 — Demo 6: Post-Lesson Analytics, Recommendations & PDF/CSV Reports
- **Title:** Post-Lesson Analytics, Recommendations & PDF/CSV Reports
- **Main Content:** 4-tab interactive showcase of actual TAGAD post-lesson outputs: (1) Per-Slide Stacked Engagement Chart + Key Insights + Slide-Targeted Teaching Recommendations (`Clarify concept`, `Reset attention`, `Keep doing`), (2) Data Quality & Provenance Header (`Pipeline results · Data quality: Good · 94.7% Coverage`), (3) Reports Library (`Generate PDF` / `Export CSV`), and (4) Actual Generated Polished PDF Report Page 1.
- **Purpose:** Show how TAGAD fulfills Objectives 1.3.2.3 and 1.3.2.4 with actionable, exportable insights.
- **Talking Points:** Switch across all 4 tabs; show how Slide 5 (confusion) and Slide 7 (disengagement) immediately yield concrete next-session actions and a shareable PDF report.

---

## Section 6 — Results and Findings (Slides 18–21)

### Slide 18 — AI Pipeline Results: YOLOv11n & Rich State SVM
- **Title:** AI Pipeline Benchmarks: YOLOv11n & Rich State SVM
- **Main Content:** Animated Chart.js bar charts for YOLOv11n V2 (Table 49: Precision 91.05%, Recall 87.32%, mAP@50 91.98%, mAP@50–95 45.91%) and State SVM Evolution (Table 50: DAiSEE 24.39%/21.09% → SC Geometry 89.53%/89.41% → SC Rich Webcam 95.50%/95.12% → Deployed SC+DIPSER Rich SVM 75.50% Acc / 80.00% Macro F1). Bottom callout strip: 15× in-person Engaged recall gain (3.80% → 56.90%), 5.0 ms/face inference speed (Table 51), and camera-elevation augmentation.
- **Purpose:** Present objective, academically honest model evaluation results and justify the final RBF-SVM selection.
- **Talking Points:** Explain transparently why the deployed 75.50% model is dramatically superior in real classrooms to the 95.50% webcam-only model, and why RBF-SVM beat slower tree models on speed.

### Slide 19 — Per-Class Performance, Temporal Attention & Classroom Replays
- **Title:** Per-Class Performance, Temporal Attention & Classroom Replays
- **Main Content:** Animated horizontal F1 bar chart (Table 52: Confused 91.3%, Drowsy 90.3%, LookingAway 86.7%, Engaged 73.8%, Bored 58.1% with transparent caution note); DIPSER 10-Feature Temporal Attention SVM confusion matrix & metrics (Tables 53–55: 77.55% Acc, 66.04% Macro F1, 393 TP / 56 TN across 20 unseen subjects); Classroom Replay Upgrade metrics (Table 57 & Session #66: false Disengaged dropped 61.4% → 19.5%; 90s 9-slide replay tracked 33 peak students at 90.70% coverage).
- **Purpose:** Provide granular class-level accountability and prove real-video behavioral impact.
- **Talking Points:** Note clearly that State SVM and Attention SVM are evaluated on separate tasks and never averaged, and acknowledge Bored (58.1%) transparently.

### Slide 20 — Multi-Angle Coverage & 60-Minute CUDA Endurance
- **Title:** Multi-Angle Coverage & 60-Minute CUDA Stability Benchmark
- **Main Content:** Animated grouped bar chart of Three-Angle Camera Coverage (Table 56: Center 77.51%/77.18%, Left 40.62%/70.20%, Right 41.00%/61.80%) + distance comparison (1080p 73.99% vs. distant wide 8.81%); 60-Minute RTX 4050 CUDA Endurance scorecard (37,779 analyses, 275–282 ms latency vs. 2,000 ms NFR, 121.2% CPU vs. 842.9% CPU-only, 422–656 MiB VRAM, 47–52 °C, zero failures); Cross-browser, Failover & RA 10173 QA checks (All Passed).
- **Purpose:** Validate operational performance, hardware stability, privacy safeguards, and physical placement limits.
- **Talking Points:** Contrast RTX 4050 stability (275–282 ms) against CPU-only saturation (843%) and connect oblique side-angle loss directly to our 4.0 mm lens recommendation.

### Slide 21 — Alpha, Beta, User Acceptance Testing & UM-SHS Deployment
- **Title:** Alpha, Beta, User Acceptance Testing & UM-SHS Deployment
- **Main Content:** Animated scorecards — Alpha 95% (Mr. Somerset Elcid R. Siang, DIT), Beta 93.75% average (Ms. Shannel Marie R. Ballen + 3 IT professionals; 10.0/10 Functionality, 5.0/5 Product Reliability), UAT 5.00/5.00 across 17/17 functional objectives (Dec 9, 2026); normalized Beta criteria bar chart (Table 48); actual UM-SHS Certificates of Deployment & Acceptance ceremony photo; structured UAT interview quotes (Table 59).
- **Purpose:** Demonstrate real-world educational validation and formal partner school acceptance.
- **Talking Points:** Highlight both the quantitative ratings and Ms. Ballen's qualitative UAT feedback ("Yes, very much" on recommendations; internet reliability advice).

---

## Section 7 — Conclusion & Closing (Slides 22–23)

### Slide 22 — Conclusion, Objectives Achieved & Next Spiral Roadmap
- **Title:** Conclusion: Objectives Achieved & Next Spiral Roadmap
- **Main Content:** Checklist of all 4 fulfilled Specific Objectives (1.3.2.1–1.3.2.4) with verified metrics; Ethical Deployment Scope guardrail (decision support only, never grading/disciplining); 4 concrete recommendations from Section 4.2 (4.0 mm side lenses, 2–5 m range + bare copper Cat5e/Cat6 PoE, 10–30 min human-annotated classroom ground truth, expanded in-person dataset, cross-camera deduplication & reliable campus internet).
- **Purpose:** Close the academic argument rigorously and show clear self-awareness of next-cycle priorities.
- **Talking Points:** Confirm all objectives achieved, reiterate ethical boundaries, and frame the next Spiral cycle constructively.

### Slide 23 — Closing & Q&A Slide
- **Title:** Thank You — Questions & Discussion
- **Main Content:** Official TAGAD logo, clean Q&A heading, research title, tagline (*"Helpful for teachers. Private for students."*), full researcher & adviser roster, and quick-jump Overview button (`G`) for live panel Q&A.
- **Purpose:** End with a polished, confident defense closing screen ready for panel questions.
- **Talking Points:** Thank the defense panel, adviser, and UM Senior High School partner; invite questions and use `G` to jump straight to any relevant chart or demo slide.
