# TAGAD Interactive Research Presentation — Speaker Script

**Target Duration:** 15–18 minutes (plus Q&A)  
**Navigation Tip:** Press `Space` or `→` to advance slides, `1–4` on Demo slides to zoom into highlighted UI components, `0` to reset zoom, `N` to toggle on-screen notes, `G` to jump to any slide during Q&A, and `F` for full-screen mode.

---

### Slide 1 — Opening Title Slide (~30 sec)
> "Good morning/afternoon, esteemed members of the defense panel and faculty. We are proud to present our capstone project: **TAGAD — Enhancing Classroom Engagement through Real-Time Monitoring Using YOLO, MediaPipe, and Support Vector Machine**. TAGAD is a privacy-first, multi-camera web application built to give teachers real-time and slide-synchronized visibility into classroom engagement without ever saving student video or facial identities."

### Slide 2 — Research Team & What TAGAD Is (~40 sec)
> "Our research team from the BS in Information Technology program at the University of Mindanao consists of **Jessie M. Alegado Jr.**, **Kaye Ashley B. Mizal**, and **John Nikolai O. Lloren**, guided by our research adviser, **Dr. Somerset Elcid R. Siang, DIT**.  
> In short, TAGAD supports UN SDG 4 for Quality Education by combining three standard 1080p classroom cameras with an automated computer vision pipeline. It links live class attention directly to the teacher's active presentation slide and stores only anonymous, aggregated totals in compliance with the Philippine Data Privacy Act of 2012 (RA 10173)."

### Slide 3 — The Classroom Engagement Challenge (~55 sec)
> "Before discussing our solution, let's look at why this problem is urgent in Philippine classrooms. According to PIDS and EDCOM 2, around **53 instructional days**—nearly 30% of required classroom learning time—were lost in School Year 2023–2024. At the same time, DepEd faces roughly **86,000 unfilled teaching positions** and an average **1:40 student-to-teacher ratio**. CHED also reports an approximate **35% college dropout rate** rooted in years of undetected disengagement, while a local Philippine study reported an average classroom engagement score of just **2.04 out of 5**. When one teacher handles forty students under tight instructional schedules, unaided visual observation simply cannot keep track of the entire room."

### Slide 4 — Davao City SHS Survey Findings (~1 min)
> "To verify this locally, we conducted a Google Forms survey from February to June 2026 among **20 Senior High School teachers** and **22 Senior High School students** in Davao City. The findings were striking: **95.5% of students** admitted getting distracted during lectures; **95% of teachers** observed students appearing attentive while actually distracted; **80%** struggled to identify confused students in real time; and **80%** discovered disengagement only *after* quizzes or performance tasks had already concluded.  
> Encouragingly, **95% of teachers** and **90.9% of students** expressed openness to AI-assisted monitoring. Teachers also emphasized supportive, non-embarrassing re-engagement—using real-life examples, visual aids, and short group activities—which directly shaped TAGAD's instructional recommendation engine."

### Slide 5 — Research Gap: Existing Platforms vs. TAGAD (~55 sec)
> "We compared existing systems against these local classroom needs. **BeeHonest** focuses on online exam cheat detection; **ClassEngage AI** works as a video-conferencing add-on and reports only session-level metrics; and **SeenMood** is built for standalone online classes and tracks individualized user profiles.  
> None of these connect engagement directly to the **specific presentation slide** being taught in a **physical face-to-face classroom** while preserving anonymity and offering slide-specific teaching suggestions. That exact gap is what TAGAD was designed to close."

### Slide 6 — Research Objectives Connected to TAGAD (~50 sec)
> "Our General Objective was to develop TAGAD to support K–12 and higher education teachers in Davao City during live face-to-face instruction. We broke this into four Specific Objectives, each mapped directly to an implemented system module:  
> 1. **1.3.2.1** — Detect student heads and extract head pose and eye gaze cues using YOLOv11n and MediaPipe.  
> 2. **1.3.2.2** — Classify engagement into five states—*Engaged, Attentive, Confused, Bored, and Disengaged*—via a hierarchical SVM model.  
> 3. **1.3.2.3** — Synchronize descriptive engagement frequencies and score distributions with each presentation slide, firing alerts when disengagement exceeds 50%.  
> 4. **1.3.2.4** — Generate slide-specific post-lesson reports with data-driven instructional recommendations in PDF and CSV formats."

### Slide 7 — Spiral Development Model & 5 Iterative Cycles (~1 min)
> "Because TAGAD integrates computer vision, machine learning, real-time WebSockets, and multi-tenant web architecture, we followed the **Spiral Development Methodology** across roughly ten months. *(Optionally click Cycle 3 and Cycle 5.)*  
> Notice how every cycle addressed a real risk we uncovered in testing: in Cycle 1, we retrained YOLOv11n on both SCUT-HEAD Parts A and B to reach **91.98% mAP@50**; in Cycle 2, we rejected DAiSEE when its 5-feature baseline scored only 24.39%; in Cycle 3, an audit caught **98.46% near-duplicate leakage** in a random split, so we enforced strict perceptual-hash grouping (`pHash ≤ 1`); in Cycle 4, adding 20 facial blendshapes and a temporal attention SVM dramatically separated subtle states; and in Cycle 5, discovering that webcam-trained models only reached **3.80% Engaged recall** on wall-mounted classroom cameras led us to add in-person DIPSER consensus frames and camera-elevation augmentation—jumping real-world Engaged recall **15-fold to 56.90%**."

### Slide 8 — Real-Time Monitoring Pipeline (~1 min 15 sec)
> "Here is TAGAD's complete 7-stage processing pipeline (`hierarchical-1`). *(Click stages as you speak if desired.)*  
> First, three 1080p PoE cameras stream live video over the local network without saving footage to disk. Second, **YOLOv11n V2** locates visible student heads above 0.60 confidence and confirms tracks over 1.2 seconds to filter out raised hands. Third, **MediaPipe Face Landmarker** extracts 478 3D facial landmarks—if a face is blocked or heavily angled, it is preserved as *Unclassified* rather than forced into *Disengaged*. Fourth, we compute 25 numerical features plus 10 rolling temporal statistics. Fifth, our **Hierarchical RBF-SVM** classifies the five behavioral states. Sixth, Django synchronizes every aggregated count to the active slide and monitors for >50% disengagement. Finally, WebSockets stream live updates straight to the teacher's dashboard."

### Slide 9 — Smart Classroom 3-Camera Geometry, Features & Scoring (~55 sec)
> "Physically, TAGAD places three VIGI C440I 1080p cameras at the Front, Left, and Right of the room to cover up to 40 seated learners while eliminating blind spots, with optimal facial landmark extraction at **2 to 5 meters**.  
> From each detected head, MediaPipe extracts 5 head-pose and eye-gaze measurements plus 20 facial blendshapes—like brow furrowing, squinting, and eyelid closure—while a 10-second rolling window separates sustained *Engaged* focus from passive *Attentive* listening. For each slide, TAGAD calculates `DR_slide`, `ES_slide`, and the overall session score `OE`, mapping them to four interpretable rating bands—High, Moderate, Low, and Critical—so teachers receive clear, actionable next steps."

### Slide 10 — System Architecture & Technology Stack (~45 sec)
> "Architecturally, TAGAD uses a three-tier Hybrid Edge-Cloud design. Teachers and administrators need only a standard browser running our **Vue 3, Tailwind, and Chart.js** client—no local GPU required. On the campus side, a CUDA-enabled edge workstation processes the three RTSP streams locally and communicates with our **Django 5.2, DRF, Channels, and Redis** backend over outbound HTTPS using hashed station keys, requiring zero router port forwarding. **PostgreSQL** stores 26 normalized tables enforcing multi-tenant isolation across four distinct roles: System Administrator, Organization Administrator, IT Administrator, and Teacher."

### Slide 11 — Prototype Walkthrough Overview (~25 sec)
> "We now move to the heart of our presentation: a walkthrough of the **actual implemented TAGAD web application**. Every screen you are about to see was captured directly from our running Vue 3 and Django system across the complete six-step workflow."

### Slide 12 — Demo 1: Authentication & Public Portal (~45 sec)
> "Starting at login *(press `2` then `3` to zoom)*: TAGAD enforces encrypted role-based authentication across all four user roles, paired with brute-force throttling that pauses sign-in for 15 minutes after five consecutive failed attempts. *(Optionally switch to the Public Portal tab.)* Direct Privacy Policy links also explain our zero-video-storage commitment under RA 10173 right on entry."

### Slide 13 — Demo 2: Teacher Dashboard & Daily Schedule (~50 sec)
> "Once signed in, the teacher lands on a calm, distraction-free dashboard. *(Press `1`, `3`, `4` as you explain.)* The hero card provides a one-click **Start New Session** launch; KPI cards summarize today's classes, assigned subjects, saved lessons, and daily engagement; the **Today's Engagement** donut chart breaks down all five behavioral states alongside a crimson alert badge; and the right-hand **Agenda Rail** keeps today's room schedule and quick actions always within reach."

### Slide 14 — Demo 3: Classroom, Subject & 3-Camera Management (~45 sec)
> "From the administration side, Organization and IT Administrators configure rooms, cameras, subjects, schedules, and edge stations in one unified workspace. *(Press `2` and `4`.)* The guided four-step Setup Order tracks institutional readiness automatically, and separating physical classrooms from subjects allows one 3-camera room to be reused cleanly across different teachers and class schedules."

### Slide 15 — Demo 4: Presentation Upload & Guided Session Setup (~50 sec)
> "Before class starts, teachers open **Live Session**. *(Press `1`, `2`, `3`.)* Selecting a class from **Today's Classes** auto-loads its room and checks camera availability. On the right, teachers upload PPTX or PDF files to the **Presentation Library**, where LibreOffice and PyMuPDF automatically convert every slide into indexed images. Once all three readiness checks turn green, the teacher clicks **Prepare Session** and starts after a safe 5-second cancellable countdown. Teachers can also resume saved multi-day lessons right where they paused."

### Slide 16 — Demo 5: Live Classroom Monitoring, Multi-Camera Health & Alerts (~1 min 15 sec)
> "During an active lecture, this is what the teacher sees. *(Press `1`, `2`, `3` to zoom across the three zones.)*  
> On the left is the **synchronized slide presenter** with keyboard navigation and fullscreen projection—every slide change is timestamped automatically. On the top right, **Camera & Worker Health** confirms all three VIGI C440I cameras are **Online** at 3 FPS contributing official analytics, with an opt-in **Preview** canvas showing temporary `#track_id` boxes and live 25-feature measurements without saving video. Below it, **Engagement Monitoring** streams live WebSocket percentages for all five states plus unclassified counts, firing an automated alert whenever low engagement crosses 50%. Even if a camera briefly unplugs, TAGAD attempts auto-reconnection while slides continue uninterrupted."

### Slide 17 — Demo 6: Post-Lesson Analytics, Recommendations & PDF/CSV Reports (~1 min 15 sec)
> "As soon as the teacher finishes the lesson, TAGAD compiles comprehensive post-lesson analytics. *(Click through the 4 tabs: Slide Chart & Recs → Data Quality Header → Reports Library → Generated PDF Output.)*  
> On the stacked bar chart, teachers instantly see how attention shifted across all nine slides—here, Slide 2 achieved the highest engagement, Slide 5 spiked in confusion, and Slide 7 experienced peak disengagement. Directly beneath, TAGAD generates concrete, slide-targeted **Teaching Recommendations** like *Clarify concept* on Slide 5 and *Reset attention* on Slide 7. The header transparently reports **Data Quality: Good** with coverage and preserved unclassified samples. Finally, in **Reports**, teachers export raw CSV spreadsheets or a polished, print-ready **PDF Report** with one click."

### Slide 18 — AI Pipeline Results: YOLOv11n & Rich State SVM (~1 min)
> "Turning to our quantitative evaluation results: on the 1,000-image SCUT-HEAD Parts A and B test split, our fine-tuned **YOLOv11n V2** head detector achieved **91.05% precision**, **87.32% recall**, and **91.98% mAP@50**.  
> For engagement classification, we evaluated our progression strictly using leak-free 5-fold StratifiedGroupKFold. While the single-dataset webcam Rich SVM scored 95.50%, it failed in real classrooms at just 3.80% Engaged recall. Our deployed multi-dataset **SC + DIPSER Rich State SVM** reports **75.50% accuracy** and **80.00% Macro F1**—while keeping 93.30% on Student Concentration and multiplying real in-person Engaged recall **15-fold to 56.90%**. We also benchmarked 11 candidates including tree ensembles, retaining RBF-SVM (`C=10`) because it runs at just **5.0 ms per face** compared to 42–194 ms for tree models."

### Slide 19 — Per-Class Performance, Temporal Attention & Classroom Replays (~1 min)
> "Looking per class, **Confused (91.3%)**, **Drowsy (90.3%)**, and **LookingAway (86.7%)** achieved strong separation, while **Engaged (73.8%)** and **Bored (58.1%)** reflect the genuine difficulty of subtle in-person classroom posture—so we transparently advise interpreting Bored cautiously.  
> Separately, our **10-feature Temporal Attention SVM** reached **77.55% accuracy** and **66.04% Macro F1** across 20 unseen DIPSER subjects, outperforming the 5-feature static model on minority LowerAttention recall (49.12% vs. 41.23%). Because these two models evaluate distinct tasks, we never average them into one combined score. On actual classroom video replays, our domain-adapted upgrade cut high-camera false *Disengaged* classifications from **61.4% down to 19.5%**, and a 90-second 9-slide replay tracked 33 peak students at **90.70% classification coverage**."

### Slide 20 — Multi-Angle Coverage & 60-Minute CUDA Endurance (~1 min)
> "We also tested camera angles and sustained hardware reliability. Across three viewing angles, the **Center camera** yielded the highest valid-face coverage (**77.51%**) and classification coverage (**77.18%**), while oblique Left and Right views lost roughly 59% of landmarks due to side profiles—and 1080p close-range clips achieved **73.99% coverage** versus just **8.81%** on distant wide-angle footage, validating our 2–5 meter seating guidance.  
> In our **60-minute three-camera endurance run** on an **NVIDIA RTX 4050 laptop GPU**, TAGAD completed **37,779 analyses** at **275–282 ms mean latency**—more than seven times faster than our 2-second non-functional target—using 121% CPU compared to 843% saturation on CPU-only mode, steady 47–52 °C thermals, and **zero camera failures**. All browser, failover, security, and RA 10173 privacy tests passed."

### Slide 21 — Alpha, Beta, User Acceptance Testing & UM-SHS Deployment (~1 min)
> "Finally, stakeholder evaluations confirmed strong real-world readiness under ISO/IEC 25010 and CCE criteria. **Alpha Testing** with our research adviser, Dr. Somerset Elcid R. Siang, scored **95%**. **Beta Testing** with Senior High School Program Coordinator **Ms. Shannel Marie R. Ballen** and three IT professionals averaged **93.75%**, including perfect scores in **Functionality (10.0/10)** and **Product Quality Reliability (5.0/5)**.  
> On **December 9, 2026**, following turnover of the user's manual, formal **User Acceptance Testing** achieved **5.00 out of 5.00** across all 17 functional objectives, and UM Senior High School formally certified TAGAD's deployment and acceptance. Ms. Ballen responded *'Yes, very much'* on the pedagogical value of slide-specific recommendations, while rightly advising strong school internet connectivity."

### Slide 22 — Conclusion, Objectives Achieved & Next Spiral Roadmap (~55 sec)
> "In conclusion, TAGAD successfully fulfilled all four specific objectives—delivering a real-time, slide-synchronized, privacy-preserving classroom engagement system verified across detection, hierarchical classification, 60-minute GPU stability, and stakeholder UAT. Crucially, we maintain a clear ethical boundary: TAGAD measures observable visual cues strictly to **support teachers**, never to grade or discipline learners.  
> For the next Spiral cycle, we recommend testing **4.0 mm side-camera lenses** to reduce side-angle landmark loss, enforcing **2–5 m seating with 100% bare copper PoE cabling**, collecting **10–30 minute human-annotated live classroom ground truth**, expanding in-person samples for minority states, studying **cross-camera deduplication**, and ensuring reliable school network infrastructure."

### Slide 23 — Closing & Q&A Slide (~20 sec)
> "Thank you very much for your time, guidance, and attention. TAGAD was built with one guiding principle: **Helpful for teachers. Private for students.** We are now happy to answer your questions and can jump directly to any slide, dataset table, or demo screen for closer inspection."
