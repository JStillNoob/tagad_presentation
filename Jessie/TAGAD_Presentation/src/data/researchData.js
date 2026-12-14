// Verified academic data, test results, and references from ACM_Alegado_Mizal_Lloren_final.pdf and the TAGAD codebase.

export const NAV_SECTIONS = [
  { id: 'team', label: 'Team' },
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'methods', label: 'Methods' },
  { id: 'capstone', label: 'Capstone AI' },
  { id: 'demo', label: 'Demo' },
  { id: 'results', label: 'Results' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const TEAM_MEMBERS = [
  {
    name: 'Jessie M. Alegado Jr.',
    surname: 'ALEGADO',
    givenName: 'Jessie M. Jr.',
    initials: 'JA',
    role: 'Researcher',
    program: 'BS Information Technology',
    photo: '/assets/team_jessie.png',
    width: 392,
    height: 398,
    isAdviser: false,
    isLocked: false,
  },
  {
    name: 'Kaye Ashley B. Mizal',
    surname: 'MIZAL',
    givenName: 'Kaye Ashley B.',
    initials: 'KM',
    role: 'Researcher',
    program: 'BS Information Technology',
    photo: '/assets/team_kaye.png',
    width: 346,
    height: 388,
    isAdviser: false,
    isLocked: false,
  },
  {
    name: 'John Nikolai O. Lloren',
    surname: 'LLOREN',
    givenName: 'John Nikolai O.',
    initials: 'JL',
    role: 'Researcher',
    program: 'BS Information Technology',
    photo: '/assets/team_john.png',
    width: 380,
    height: 393,
    isAdviser: false,
    isLocked: false,
  },
  {
    name: 'Somerset Elcid R. Siang, DIT',
    surname: 'SIANG',
    givenName: 'Somerset Elcid R., DIT',
    initials: 'SS',
    role: 'Research Adviser',
    program: 'University of Mindanao',
    photo: null,
    width: 360,
    height: 390,
    isAdviser: true,
    isLocked: true,
  },
]

export const OVERVIEW_PILLARS = [
  {
    num: '01',
    title: 'Project description',
    summary:
      'A real-time face-to-face classroom monitoring web app linking three 1080p PoE cameras (YOLOv11n, MediaPipe, RBF-SVM) directly to each active presentation slide.',
  },
  {
    num: '02',
    title: 'Purpose and significance',
    summary:
      'Advances SDG 4 (Quality Education) by giving teachers live attention awareness and slide-specific instructional guidance while processing landmarks in RAM only under RA 10173.',
  },
  {
    num: '03',
    title: 'Scope and boundaries',
    summary:
      'Built for lectures and discussions with up to 40 seated learners (2 to 5 m optimal camera distance) strictly as a teacher support aid, never for grading or surveillance.',
  },
]

export const INTENDED_USERS = [
  {
    role: 'Teachers',
    audience: 'K-12 SHS & college instructors',
    needs: 'Upload decks, run slide-synced live monitoring, receive >50% alerts, and export PDF/CSV reports.',
  },
  {
    role: 'Organization Admins',
    audience: 'School coordinators & academic heads',
    needs: 'Manage teachers, rooms, terms, schedules, and school-wide reports with tenant isolation.',
  },
  {
    role: 'IT Administrators',
    audience: 'Campus technical staff',
    needs: 'Configure Front, Left, and Right RTSP cameras, pair Edge AI stations, and audit device health.',
  },
  {
    role: 'System Administrators',
    audience: 'Platform operators',
    needs: 'Manage multi-school organizations, access policies, plans, and platform-wide audit logs.',
  },
]

export const PROBLEM_CONTEXT_KPIS = [
  { value: '53 days', label: 'Lost instructional time (~30% of SY 2023-24, PIDS / EDCOM 2 [5])' },
  { value: '1 : 40', label: 'Typical class ratio alongside ~86,000 unfilled DepEd posts [10]' },
  { value: '35.15%', label: 'College dropout linked to early disengagement (CHED [7])' },
  { value: '2.04 / 5', label: 'Measured local classroom engagement baseline [4]' },
]

export const OPERATIONAL_GAPS = [
  {
    num: 1,
    title: 'Invisible distraction during lectures',
    pct: 95.5,
    desc: '95.5% of surveyed SHS students admit losing focus, and 95% of teachers see learners appear attentive while distracted.',
  },
  {
    num: 2,
    title: 'Silent confusion missed live',
    pct: 80.0,
    desc: '80% of teachers find it hard to recognize silent facial confusion while explaining complex concepts.',
  },
  {
    num: 3,
    title: 'Disengagement discovered too late',
    pct: 80.0,
    desc: '80% notice lost attention only after graded quizzes or performance tasks reveal learning gaps.',
  },
  {
    num: 4,
    title: 'Divided attention in crowded rooms',
    pct: 60.0,
    desc: '60% struggle to observe 20 to 50 students simultaneously while delivering slides and answering questions.',
  },
  {
    num: 5,
    title: 'No slide-linked face-to-face tool',
    pct: null,
    desc: 'Reviewed platforms focus on online exams or video calls without tying physical-room attention to specific slides.',
  },
]

export const RESEARCH_GAP_ROWS = [
  {
    feature: 'Classroom setting',
    beehonest: 'Online LMS exams',
    classengage: 'Video conferencing add-on',
    seenmood: 'Online classes',
    tagad: 'Face-to-face rooms (3 PoE cameras)',
  },
  {
    feature: 'Detected behaviors',
    beehonest: 'Cheating indicators',
    classengage: 'Drowsiness & presence',
    seenmood: 'Emotion & attention',
    tagad: '5 states + Unclassified + >50% alert',
  },
  {
    feature: 'Slide sync',
    beehonest: 'No',
    classengage: 'Session-level only',
    seenmood: 'No',
    tagad: 'Timestamped to every active slide',
  },
  {
    feature: 'Privacy & guidance',
    beehonest: 'Records exam incidents',
    classengage: 'Summary metrics only',
    seenmood: 'Individual user profiles',
    tagad: 'RAM-only (RA 10173) + slide advice',
  },
]

export const SPECIFIC_OBJECTIVES = [
  {
    num: '01',
    code: 'SO 1.3.2.1',
    title: 'Detect heads and extract behavioral features',
    desc: 'Capture multi-camera classroom feeds with YOLOv11n and MediaPipe to extract head pose, eye gaze, and blendshape indicators in RAM.',
    module: 'YOLOv11n V2 + MediaPipe Face Landmarker (25 + 10 numeric features)',
  },
  {
    num: '02',
    code: 'SO 1.3.2.2',
    title: 'Classify five engagement states',
    desc: 'Classify each valid face into Engaged, Attentive, Confused, Bored, or Disengaged via RBF-SVM, leaving occluded faces Unclassified.',
    module: 'Hierarchical RBF-SVM (C=10, 5.0 ms/face) + DIPSER Temporal SVM',
  },
  {
    num: '03',
    code: 'SO 1.3.2.3',
    title: 'Analyze engagement per presentation slide',
    desc: 'Compute per-slide frequencies, disengagement rate (DR_slide), engagement score (ES_slide), and overall score (OE) with >50% live alerts.',
    module: 'Django Channels Slide Synchronizer + Live Anomaly Alerting',
  },
  {
    num: '04',
    code: 'SO 1.3.2.4',
    title: 'Generate reports and teaching recommendations',
    desc: 'Deliver post-lesson analytics dashboards, Table 8 instructional recommendations, and downloadable PDF and CSV lesson summaries.',
    module: 'Per-Slide Analytics Dashboard + ReportLab PDF / CSV Exports',
  },
]

export const EXPECTED_OUTPUTS = [
  {
    num: '01',
    title: 'Real-Time Engagement Data Feed',
    desc: 'Live WebSocket dashboard displaying 5-state room distributions and camera status beside the active slide.',
  },
  {
    num: '02',
    title: 'Automated Anomaly Alerts',
    desc: 'Calm live banner and logged EngagementAlert triggered whenever slide disengagement DR_slide exceeds 50%.',
  },
  {
    num: '03',
    title: 'Post-Lesson Analytics & PDF/CSV Reports',
    desc: 'Per-slide stacked charts, data-quality checks, slide-targeted teaching advice, and exportable reports.',
  },
]

export const SPIRAL_CYCLES = [
  {
    num: '01',
    short: 'Head Detection',
    metric: '91.98% mAP@50',
    title: 'YOLOv11n V2 Retrained on SCUT-HEAD A + B',
    risk: 'V1 (Part A only) missed foreground faces and seated heads across 2 to 5 m classroom rows.',
    fix: 'Retrained on 4,405 SCUT-HEAD A+B images (640x640) with conf >= 0.60 and 1 to 2 s track confirmation.',
    outcome: '91.98% mAP@50, 91.05% Precision, and 87.32% Recall on the 1,000-image held-out test set.',
  },
  {
    num: '02',
    short: 'DAiSEE Audit',
    metric: '24.39% Rejected',
    title: 'Initial DAiSEE 5-Feature Static SVM Trial',
    risk: 'Online webcam labels (DAiSEE) suffered class imbalance and poor separability for physical classrooms.',
    fix: 'Audited a 5-feature SVM across 8,290 clean samples (1,345 validation) before committing to production.',
    outcome: 'Scored 24.39% Accuracy and 21.09% Macro F1, leading to rejection during Spiral risk analysis.',
  },
  {
    num: '03',
    short: 'Leakage Audit',
    metric: '98.5% Caught',
    title: 'Near-Duplicate Leakage Audit on Student Concentration',
    risk: 'Random splitting hit 94.67%, but audit exposed 30,668 near-duplicate pairs (pHash <= 4) affecting 98.46% of rows.',
    fix: 'Clustered frames with pHash <= 1 into 404 independent groups under 5-fold StratifiedGroupKFold.',
    outcome: 'Established an honest leakage-free 5-feature baseline of 89.53% Accuracy and 89.41% Macro F1.',
  },
  {
    num: '04',
    short: 'Rich Features',
    metric: '+20 Blendshapes',
    title: '25-Feature Rich State SVM & Temporal Attention SVM',
    risk: 'Five head-pose and gaze angles alone missed facial cues separating Confused, Bored, and Drowsy.',
    fix: 'Expanded to 25 features (+20 MediaPipe blendshapes) and added a 10-feature DIPSER Temporal SVM (~10 s windows).',
    outcome: 'Lifted grouped webcam CV to 95.50% Accuracy (95.12% F1) and reached 77.55% accuracy on 20 unseen DIPSER subjects.',
  },
  {
    num: '05',
    short: 'Classroom Domain',
    metric: '15x Recall Lift',
    title: 'DIPSER Consensus & Camera-Elevation Augmentation',
    risk: 'Webcam-only Rich SVM reached just 3.80% Engaged recall on real elevated in-person classroom clips.',
    fix: 'Merged 1,321 4-rater DIPSER consensus rows (2,945 total, 416 groups) with mirror and elevation augmentation.',
    outcome: 'Deployed RBF-SVM (C=10) reaches 80.0% Macro F1 at 5.0 ms/face and lifts real Engaged recall 15x (3.80% to 56.90%).',
  },
]

export const TECH_STACK_GROUPS = [
  {
    category: 'Frontend',
    tools: 'Vue 3 · Tailwind CSS · Chart.js',
    role: 'Light/Dark teacher dashboard, slide presenter, live charts, and inline PDF preview.',
  },
  {
    category: 'Backend & Sync',
    tools: 'Django 5.2 · DRF · Channels · Redis',
    role: '4-role auth, REST APIs, WebSocket streams, LibreOffice/PyMuPDF converter, and ReportLab PDFs.',
  },
  {
    category: 'Database',
    tools: 'PostgreSQL (26 Normalized Tables)',
    role: 'Multi-tenant isolation across 6 domain zones storing numeric summaries only (no students table).',
  },
  {
    category: 'Vision & ML',
    tools: 'YOLOv11n · MediaPipe · scikit-learn SVM',
    role: 'Real-time head detection, 478 landmarks, hierarchical RBF-SVM, and SHA-256 artifact checks.',
  },
  {
    category: 'Edge Hardware',
    tools: '3x VIGI C440I 1080p PoE · RTX 4050 CUDA',
    role: 'i5-12450H / 16 GB RAM processing 3 RTSP feeds at 3.0 FPS locally over Gigabit PoE LAN.',
  },
]

export const OTHER_METHODS = [
  {
    num: '01',
    title: 'Data gathering',
    points: [
      'Google Forms surveys (Feb to Jun 2026) with 20 Davao City SHS teachers and 22 students (survey-only method).',
      'Four audited ML datasets: SCUT-HEAD A+B (4,405), DAiSEE (8,290, rejected), Student Concentration (1,624), and DIPSER (20 subjects).',
    ],
  },
  {
    num: '02',
    title: 'Requirements & design',
    points: [
      'Functional and NFR specs (<= 2 s latency, <= 40 students, RA 10173 RAM-only privacy) with IPO Conceptual Framework.',
      'Use Case Diagram (4 roles), 26-table PostgreSQL ERD across 6 zones, 3-Tier Hybrid Architecture, and 4 UI prototypes.',
    ],
  },
  {
    num: '03',
    title: 'Evaluation & testing',
    points: [
      'ISO/IEC 25010 [29] checks across Hardware, Browser, RTSP/Network, RA 10173 Security, Specific Objectives (16/16), and 195 unit tests.',
      '5-fold StratifiedGroupKFold ML metrics [30], Alpha (95%), Beta (93.75%), and UM-SHS Formal UAT (5.00/5.00).',
    ],
  },
]

export const PIPELINE_STAGES = [
  {
    num: '01',
    name: 'Camera Input',
    sub: '3x PoE · 3 FPS',
    role: 'Reads Front, Left, and Right 1080p RTSP feeds strictly in volatile RAM (zero files saved to disk).',
    privacy: 'TAGAD_RECORD_SESSIONS=0 keeps every video frame strictly in memory.',
  },
  {
    num: '02',
    name: 'YOLOv11n V2',
    sub: 'Head Detection',
    role: 'Locates up to 40 seated heads per frame (conf >= 0.60) with 1 to 2 s temporary track confirmation.',
    privacy: 'Retrained on SCUT-HEAD A+B (91.98% mAP@50); filters raised hands without face recognition.',
  },
  {
    num: '03',
    name: 'MediaPipe',
    sub: '478 Landmarks',
    role: 'Extracts 478 3D facial landmarks and 52 expression blendshapes per detected head crop.',
    privacy: 'Occluded or steeply turned faces stay Unclassified instead of inflating Disengaged.',
  },
  {
    num: '04',
    name: '35 Features',
    sub: '5 + 20 + 10',
    role: 'Computes 5 pose/gaze angles, 20 facial blendshapes, and 10 rolling temporal stats (~10 s).',
    privacy: 'Converts visual frames into anonymous numeric vectors under RA 10173.',
  },
  {
    num: '05',
    name: '2-Stage SVM',
    sub: '5.0 ms / face',
    role: 'RBF-SVM (C=10, mirror + elevation) predicts behavioral states; DIPSER Temporal SVM splits Engaged vs. Attentive.',
    privacy: '80.0% Macro F1 at 5.0 ms/face, 8x faster than HistGB and 38x faster than ExtraTrees.',
  },
  {
    num: '06',
    name: 'Slide Sync',
    sub: 'DR_slide & ES_slide',
    role: 'Aggregates per-window counts and links them to the teacher’s active presentation slide index.',
    privacy: 'Raises a calm live EngagementAlert whenever slide disengagement exceeds 50%.',
  },
  {
    num: '07',
    name: 'Analytics & Advice',
    sub: 'Charts + PDF/CSV',
    role: 'Renders per-slide Chart.js breakdowns, Table 8 teaching advice, and downloadable PDF/CSV summaries.',
    privacy: 'Stores aggregated per-state counts only across 26 PostgreSQL tables.',
  },
]

export const ENGAGEMENT_STATES = [
  { name: 'Engaged', color: '#5A77DF' },
  { name: 'Attentive', color: '#3E53A0' },
  { name: 'Confused', color: '#323958' },
  { name: 'Bored', color: '#94A3B8' },
  { name: 'Disengaged', color: '#08112F' },
]

export const RATING_BANDS_TABLE8 = [
  { range: '80% to 100%', rating: 'High Engagement', color: '#5A77DF', advice: 'Maintain current teaching approach and pacing.' },
  { range: '60% to 79%', rating: 'Moderate Engagement', color: '#3E53A0', advice: 'Open next class with a quick review, example, or Q&A.' },
  { range: '40% to 59%', rating: 'Low Engagement', color: '#8A4F00', advice: 'Re-present using visual aids, multimedia, or group activity.' },
  { range: 'Below 40%', rating: 'Critical Disengagement', color: '#C73448', advice: 'Re-teach next session with real-life examples and recitation.' },
]

export const CANDIDATE_MODELS = [
  {
    model: 'RBF-SVM (C=10, mirror + elevation)',
    accuracy: '75.50%',
    macroF1: '80.00%',
    engagedRecall: '56.90%',
    boredRecall: '42.90%',
    latency: '5.0 ms',
    decision: 'Deployed (best SVM speed & Engaged recall)',
    deployed: true,
  },
  {
    model: 'RBF-SVM (C=5, mirror + elevation)',
    accuracy: '75.10%',
    macroF1: '79.80%',
    engagedRecall: '54.70%',
    boredRecall: '46.80%',
    latency: '5.7 ms',
    decision: 'Runner-up SVM candidate',
    deployed: false,
  },
  {
    model: 'MLP (64, 32, mirror + elevation)',
    accuracy: '78.70%',
    macroF1: '81.80%',
    engagedRecall: '67.50%',
    boredRecall: '37.50%',
    latency: '4.2 ms',
    decision: 'Outside study SVM family; lower Bored recall',
    deployed: false,
  },
  {
    model: 'HistGradientBoosting',
    accuracy: '81.30%',
    macroF1: '83.30%',
    engagedRecall: '77.10%',
    boredRecall: '31.20%',
    latency: '42.0 ms',
    decision: 'Rejected (8x slower for live multi-face rooms)',
    deployed: false,
  },
  {
    model: 'ExtraTrees (400)',
    accuracy: '82.80%',
    macroF1: '84.00%',
    engagedRecall: '81.80%',
    boredRecall: '31.90%',
    latency: '194.0 ms',
    decision: 'Rejected (38x slower; misses real-time target)',
    deployed: false,
  },
]

export const ARCHITECTURE_TIERS = [
  {
    num: '01',
    title: 'Client browser',
    stack: 'Vue 3 · Tailwind · Chart.js',
    desc: 'Zero GPU required on teacher laptops; live slides and charts update over WebSockets in Chrome, Edge, Firefox, or Brave.',
  },
  {
    num: '02',
    title: 'Backend & local edge AI',
    stack: 'Django 5.2 · Redis · CUDA RTX 4050',
    desc: 'Campus workstation processes 3 RTSP streams at 3.0 FPS in RAM using SHA-256 verified models and outbound HTTPS station keys.',
  },
  {
    num: '03',
    title: 'Multi-tenant data layer',
    stack: 'PostgreSQL · 26 Normalized Tables',
    desc: 'Isolates schools across 6 domain zones and omits any students table, storing aggregated per-slide counts, alerts, and logs only.',
  },
]

export const DEMO_SCREENS = [
  {
    id: 'auth',
    step: '01',
    tab: 'Portal & Login',
    title: 'Public Landing Portal and Role-Based Authentication',
    url: 'tagad.umindanao.edu.ph/login',
    summary:
      'Encrypted four-role onboarding with school tenant isolation, 5-attempt lockout protection, and visible RA 10173 privacy commitments.',
    views: [
      { label: 'Login Screen', image: '/assets/screen_02_login.png', width: 1800, height: 1125, alt: 'TAGAD role-based sign-in screen' },
      { label: 'Public Landing', image: '/assets/screen_01_landing.png', width: 1800, height: 1125, alt: 'TAGAD public landing page' },
    ],
    highlights: [
      { num: '1', title: 'Encrypted four-role sign-in', text: 'Routes System Admin, Org Admin, IT Admin, and Teacher cleanly to isolated workspaces.' },
      { num: '2', title: 'Brute-force throttling', text: 'Redis-backed 5-attempt, 15-minute lockout protects institutional accounts.' },
      { num: '3', title: 'RA 10173 transparency', text: 'Zero-video RAM-only guarantee is surfaced upfront before sign-in.' },
    ],
  },
  {
    id: 'dashboard',
    step: '02',
    tab: 'Teacher Dashboard',
    title: 'Teacher Dashboard and Daily Schedule Rail',
    url: 'tagad.umindanao.edu.ph/dashboard',
    summary:
      'Combines today’s classes, saved multi-day lessons, the 5-state engagement donut with alert badge, and an interactive daily agenda.',
    views: [
      { label: 'Teacher Dashboard', image: '/assets/screen_03_dashboard.png', width: 1800, height: 1125, alt: 'TAGAD teacher dashboard with engagement donut and agenda rail' },
    ],
    highlights: [
      { num: '1', title: 'Direct session launch', text: 'Start a live class or resume a saved lesson directly from the top banner.' },
      { num: '2', title: 'Engagement donut & alert badge', text: 'Summarizes today’s 5-state distribution beside active disengagement alerts.' },
      { num: '3', title: 'Daily agenda rail', text: 'Connects scheduled subjects and 3-camera rooms to quick launch actions.' },
    ],
  },
  {
    id: 'classes',
    step: '03',
    tab: 'Rooms & Cameras',
    title: 'Multi-Tenant Classroom, Subject, and 3-Camera Setup',
    url: 'tagad.umindanao.edu.ph/classes',
    summary:
      'Separates physical 3-camera rooms from subjects so multiple teachers share hardware cleanly, guided by a 4-step setup bar.',
    views: [
      { label: 'Resource Manager', image: '/assets/screen_04_classes_cameras.png', width: 1800, height: 1125, alt: 'TAGAD classroom and camera management screen' },
    ],
    highlights: [
      { num: '1', title: 'Guided 4-step setup', text: 'Classrooms, Cameras, Subjects & Schedules, then Edge Stations in sequence.' },
      { num: '2', title: 'Front, Left & Right RTSP map', text: 'Assigns three TP-Link VIGI C440I cameras per room with live status probes.' },
      { num: '3', title: 'SHA-256 station pairing', text: 'Links campus GPU workstations via outbound HTTPS with zero port forwarding.' },
    ],
  },
  {
    id: 'setup',
    step: '04',
    tab: 'Slide Upload',
    title: 'Presentation Conversion and Pre-Class Readiness',
    url: 'tagad.umindanao.edu.ph/session',
    summary:
      'Teachers pick a class, upload or reuse PPTX/PDF decks (converted via LibreOffice and PyMuPDF), verify cameras, and launch safely.',
    views: [
      { label: 'Session Setup', image: '/assets/screen_05_session_setup.png', width: 1800, height: 1125, alt: 'TAGAD session setup and presentation library' },
    ],
    highlights: [
      { num: '1', title: 'Automated slide indexing', text: 'Converts PPTX/PDF decks into indexed images for per-slide tracking.' },
      { num: '2', title: 'Pre-class camera check', text: 'Confirms Front, Left, and Right RTSP reachability before starting.' },
      { num: '3', title: 'Multi-day lesson continuity', text: 'Save for Later and resume on the exact slide during the next meeting.' },
    ],
  },
  {
    id: 'live',
    step: '05',
    tab: 'Live Session',
    title: 'Real-Time Slide-Synchronized Monitoring and Alerts',
    url: 'tagad.umindanao.edu.ph/session/live',
    summary:
      'Full-screen slide stage paired with three 3.0 FPS camera workers, live WebSocket 5-state bars, Unclassified counts, and >50% alerts.',
    views: [
      { label: 'Active Live Monitor', image: '/assets/screen_06_live_session.png', width: 1800, height: 1611, alt: 'TAGAD active live monitoring screen' },
      { label: 'YOLOv11n Head Scan', image: '/assets/diagram_yolo_detection.png', width: 1600, height: 817, alt: 'YOLOv11n student head detection diagram' },
      { label: 'MediaPipe 478 Mesh', image: '/assets/diagram_mediapipe_mesh.png', width: 1600, height: 796, alt: 'MediaPipe 478 facial landmark extraction diagram' },
    ],
    highlights: [
      { num: '1', title: 'Slide-synced stage', text: 'Each slide transition logs a timestamped SlideEvent linking engagement counts.' },
      { num: '2', title: 'Resilient camera failover', text: 'Auto-reconnects dropped RTSP cameras without interrupting the slide deck.' },
      { num: '3', title: 'Live 5-state WebSocket feed', text: 'Separates Unclassified faces transparently and alerts when DR_slide > 50%.' },
    ],
  },
  {
    id: 'analytics',
    step: '06',
    tab: 'Analytics & Reports',
    title: 'Per-Slide Analytics, Teaching Advice, and PDF/CSV Reports',
    url: 'tagad.umindanao.edu.ph/analytics',
    summary:
      'Turns completed classes into stacked per-slide engagement charts, Key Insights, Table 8 teaching advice, and one-click PDF/CSV exports.',
    views: [
      { label: 'Slide Chart & Advice', image: '/assets/screen_08_analytics_chart_recs.png', width: 1800, height: 1125, alt: 'TAGAD per-slide stacked bar chart and recommendations' },
      { label: 'Data Quality Audit', image: '/assets/screen_07_analytics_overview.png', width: 1800, height: 1125, alt: 'TAGAD analytics data quality overview' },
      { label: 'Reports Library', image: '/assets/screen_09_reports_library.png', width: 1800, height: 1125, alt: 'TAGAD reports export library' },
      { label: 'Generated PDF Report', image: '/assets/screen_10_pdf_report.png', width: 1800, height: 1272, alt: 'TAGAD generated PDF lesson summary report' },
    ],
    highlights: [
      { num: '1', title: 'Per-slide diagnostics', text: 'Pinpoints peak engagement, peak confusion, and lowest-focus slides immediately.' },
      { num: '2', title: 'Positive teaching advice', text: 'Applies Table 8 bands to recommend visual aids, examples, or short reviews.' },
      { num: '3', title: 'Provenance & PDF/CSV export', text: 'Audits coverage and confidence quality, then exports ReportLab PDF or CSV.' },
    ],
  },
]

export const SPECIFIC_OBJECTIVE_TESTS = [
  {
    code: 'SO 1.3.2.1',
    focus: 'Detection & Feature Extraction',
    cases: '4 / 4 Passed',
    evidence: '3 RTSP streams in RAM; YOLOv11n 91.98% mAP@50 (up to 33 peak students); 25 features; unreadable faces Unclassified.',
  },
  {
    code: 'SO 1.3.2.2',
    focus: '5-State SVM Classification',
    cases: '4 / 4 Passed',
    evidence: 'Rich State SVM 80.0% Macro F1; DIPSER Temporal SVM 77.55% Acc; false Disengaged fell 61.4% to 19.5%; 0 crashes in 60 min.',
  },
  {
    code: 'SO 1.3.2.3',
    focus: 'Slide-Level Descriptive Analysis',
    cases: '4 / 4 Passed',
    evidence: '30 windows bound across 9 slides; DR_slide, ES_slide, OE rendered in Light/Dark Chart.js; >50% alert verified.',
  },
  {
    code: 'SO 1.3.2.4',
    focus: 'Reports & Recommendations',
    cases: '4 / 4 Passed',
    evidence: 'Slide-targeted advice generated; PDF/CSV preview & download logged; multi-tenant isolation enforced; UAT 5.00/5.00.',
  },
]

export const UAT_INTERVIEW_FINDINGS = [
  { q: 'Q1', focus: 'Recognizing disengagement live (>50% alerts)', response: '“Yes”' },
  { q: 'Q2', focus: 'Pinpointing low-focus slides via breakdown', response: '“Yes”' },
  { q: 'Q3', focus: 'Improving future lessons via slide advice', response: '“Yes, very much”' },
  { q: 'Q4', focus: 'Comfort with zero face storage & dashboard', response: '“Yes”' },
  { q: 'Q5', focus: 'Recommended improvements for deployment', response: '“None for TAGAD, but improve campus internet.”' },
]

export const ACHIEVEMENTS = [
  {
    code: 'SO 1.3.2.1',
    title: 'Hybrid detection & privacy-first features',
    proof: 'YOLOv11n V2 (91.98% mAP@50) + MediaPipe extracting 25 numerical features in RAM with zero stored face images.',
  },
  {
    code: 'SO 1.3.2.2',
    title: 'Hierarchical 5-state SVM classification',
    proof: 'SC+DIPSER RBF-SVM (80.0% Macro F1, 5.0 ms/face, 15x real Engaged recall) + DIPSER Temporal SVM (77.55% Acc).',
  },
  {
    code: 'SO 1.3.2.3',
    title: 'Slide-level analysis & live >50% alerts',
    proof: 'Timestamped SlideEvent binding, DR_slide / ES_slide / OE scoring, and automated disengagement alerting.',
  },
  {
    code: 'SO 1.3.2.4',
    title: 'Post-lesson reports & teaching advice',
    proof: 'Per-slide analytics, Table 8 advice, and PDF/CSV exports validated at 95% Alpha, 93.75% Beta, and 5.00/5.00 UAT.',
  },
]

export const RESEARCHER_RECS = [
  {
    num: '01',
    title: '4.0 mm side camera optics',
    text: 'Keep 2.8 mm on Front/Center and test narrower 4.0 mm side lenses to reduce ~59% oblique landmark loss.',
  },
  {
    num: '02',
    title: '2 to 5 m range & bare copper PoE',
    text: 'Keep students within 2 to 5 m of a camera and use 100% bare copper Cat5e/Cat6 cabling (avoid CCA) for PoE.',
  },
  {
    num: '03',
    title: 'Live human-annotated ground truth',
    text: 'Benchmark 10 to 30 minute human-rated classroom sessions to report live end-to-end multi-class precision and recall.',
  },
  {
    num: '04',
    title: 'Expanded in-person dataset',
    text: 'Gather more real classroom samples for Confused, Bored (58.1% F1), LookingAway, and Drowsy states.',
  },
  {
    num: '05',
    title: 'Cross-camera student deduplication',
    text: 'Merge overlapping counts across Front, Left, and Right views into unified identity-free room totals.',
  },
]

export const USER_RECS = [
  {
    num: 'U1',
    title: 'Stable campus network & internet',
    text: 'Per UM-SHS UAT feedback, pair deployment with dependable campus internet and LAN for uninterrupted live sync and exports.',
  },
]

// Complete verbatim reference list [1] to [33] from ACM_Alegado_Mizal_Lloren_final.pdf (em dashes normalized).
export const PAPER_REFERENCES = [
  { id: 1, core: true, citation: 'J. Garzón, E. Patiño, and C. Marulanda, “Systematic review of artificial intelligence in education: Trends, benefits, and challenges,” Multimodal Technologies and Interaction, vol. 9, no. 8, Art. no. 84, Aug. 2025, doi: 10.3390/mti9080084.' },
  { id: 2, core: false, citation: 'M. Z. Hossain et al., “Real-Time Attention Monitoring System for Classroom: A Deep Learning Approach for Student’s Behavior Recognition,” Big Data and Cognitive Computing, vol. 7, no. 1, p. 48, 2023, doi: 10.3390/bdcc7010048.' },
  { id: 3, core: false, citation: 'C. J. P. Estrellado and J. C. Miranda, “Artificial Intelligence in the Philippine Educational Context: Circumspection and Future Inquiries,” International Journal of Scientific and Research Publications, vol. 13, no. 5, p. 16, May 2023, doi: 10.29322/IJSRP.13.05.2023.p13704.' },
  { id: 4, core: false, citation: 'N. J. B. Palarisan and C. M. Domag, “The Socio-Emotional Classroom Management and Student Engagement of Tertiary Teachers in Davao City,” Asian Journal of Education and Social Studies, vol. 48, no. 2, pp. 26-38, Aug. 2023, doi: 10.9734/ajess/2023/v48i21050.' },
  { id: 5, core: true, citation: 'Philippine Institute for Development Studies, “53 teaching days lost in SY 2023-2024: EDCOM 2, PIDS,” Jun. 18, 2024. https://www.pids.gov.ph/details/news/in-the-news/53-teaching-days-lost-in-sy-2023-2024-edcom-2-pids' },
  { id: 6, core: false, citation: 'C. Chi, “DepEd enrollment dips lower than pre-pandemic levels with 26.6 million students,” Philstar.com, Sep. 12, 2023.' },
  { id: 7, core: false, citation: 'Z. Sarao, “Dropout rate in universities, colleges at 35.15% in SY 2023-2024, says CHED,” INQUIRER.net, Oct. 2, 2023.' },
  { id: 8, core: false, citation: 'M. Zamayla and G. Labitad, “Teachers’ classroom management practices and learners’ behavior,” International Journal on Science and Technology, vol. 16, no. 3, Sep. 2025, doi: 10.71097/ijsat.v16.i3.8245.' },
  { id: 9, core: false, citation: 'C. Mendez, “Instructional challenges in senior high school,” International Journal of Progressive Research in Engineering Management and Science (IJPREMS), vol. 5, no. 6, Jun. 2025.' },
  { id: 10, core: false, citation: 'EDCOM 2 Communications, “Villanueva flags unfilled positions, teacher shortage in DepEd,” EDCOM 2, Sep. 6, 2023.' },
  { id: 11, core: true, citation: 'A. A. Murat and M. S. Kiran, “A comprehensive review on YOLO versions for object detection,” Engineering Science and Technology, an International Journal, vol. 70, Art. no. 102161, 2025, doi: 10.1016/j.jestch.2025.102161.' },
  { id: 12, core: false, citation: 'Y. Kartynnik, A. Ablavatski, I. Grishchenko, and M. Grundmann, “Real-time facial surface geometry from monocular video on mobile GPUs,” arXiv preprint arXiv:1907.06724, 2019.' },
  { id: 13, core: true, citation: 'Google for Developers, “Face landmark detection guide (MediaPipe Face Landmarker),” 2026. https://developers.google.com/mediapipe/solutions/vision/face_landmarker' },
  { id: 14, core: true, citation: 'B. Bhavsar and A. Panchal, “A review on Support Vector Machine for data classification,” International Journal of Advanced Research in Computer Engineering and Technology, vol. 1, no. 10, pp. 185-189, 2012.' },
  { id: 15, core: false, citation: 'SeenMood, “SeenMood Platform,” 2026. https://seenmood.com/' },
  { id: 16, core: false, citation: 'Vizenta AI, “ClassEngage AI,” 2026. https://vizenta.ai/classengage-ai' },
  { id: 17, core: false, citation: 'R. F. C. Cabangal, I. C. L. Cañete, and M. M. Jaganas, “BeeHonest: An online cheat prevention and detection mechanism with object and face detection using TensorFlow.js for online LMS assessments,” Undergraduate Capstone Project, College of Computing Education, University of Mindanao, Davao City, Mar. 2025.' },
  { id: 18, core: false, citation: 'Z. Y. Wong, G. A. D. Liem, M. Chan, and J. A. D. Datu, “Student engagement and its association with academic achievement and subjective well-being: A systematic review and meta-analysis,” Journal of Educational Psychology, vol. 116, no. 1, pp. 48-75, 2024.' },
  { id: 19, core: false, citation: 'N. Bergdahl, M. Bond, J. Sjöberg, and M. Dougherty, “Unpacking student engagement in higher education learning analytics: A systematic review,” International Journal of Educational Technology in Higher Education, vol. 21, Art. no. 63, 2024.' },
  { id: 20, core: false, citation: 'M. De Bruijn-Smolders and F. R. Prinsen, “Effective student engagement with blended learning: A systematic review,” Heliyon, vol. 10, no. 23, Art. no. e39439, 2024.' },
  { id: 21, core: false, citation: 'M. A. Kraft, J. Blazar, et al., “How teachers’ student voice practices affect student engagement and achievement,” Journal of Educational Change, vol. 26, pp. 89-118, 2025.' },
  { id: 22, core: false, citation: 'L. F. Vargas-Madriz et al., “A meta-analysis of the association between teacher support and school engagement,” Social Development, vol. 33, no. 4, Art. no. e12745, 2024.' },
  { id: 23, core: false, citation: 'K. Prananto, S. Cahyadi, F. Y. Lubis, and Z. R. Hinduan, “Perceived teacher support and student engagement among higher education students: A systematic literature review,” BMC Psychology, vol. 13, 2025.' },
  { id: 24, core: true, citation: 'R. Sari, A. M. Rifa’i, M. S. Ahsan, M. R. Pahlevi, and M. I. Arief, “The systematic literature review of the Spiral Development Model: Topics, trends, and application areas,” International Journal of Research and Applied Technology, vol. 2, no. 2, pp. 154-171, Dec. 2022, doi: 10.34010/injuratech.v2i2.8372.' },
  { id: 25, core: true, citation: 'L. A. Y. Aguirre and C. M. A. Dee, Privacy and Data Protection Law in the Philippines (RA 10173). Kluwer Law International B.V., 2022.' },
  { id: 26, core: false, citation: 'Ultralytics, “YOLO11 Model Documentation,” 2024. https://docs.ultralytics.com/models/yolo11' },
  { id: 27, core: false, citation: 'X. Ge and J. Xu, “Multimodal behavior detection for classroom engagement analysis and learning outcome prediction,” in Proc. 2026 2nd Int. Conf. Digital Education and Information Technology (DEIT 2026), Changsha, China, Jan. 2026, pp. 298-303, doi: 10.1145/3802607.3802654.' },
  { id: 28, core: false, citation: 'Z. Dan, Z. Yali, and Z. Tong, “A multimodal AI framework for real-time student engagement detection and adaptive feedback in higher education,” Journal of King Saud University Computer and Information Sciences, vol. 38, Art. no. 243, 2026, doi: 10.1007/s44443-026-00639-0.' },
  { id: 29, core: true, citation: 'ISO/IEC 25010:2023, Systems and Software Engineering: Systems and Software Quality Requirements and Evaluation (SQuaRE) Product Quality Model, 2nd ed., Nov. 2023.' },
  { id: 30, core: false, citation: 'M. Sokolova and G. Lapalme, “A systematic analysis of performance measures for classification tasks,” Information Processing & Management, vol. 45, no. 4, pp. 427-437, Jul. 2009, doi: 10.1016/j.ipm.2009.03.002.' },
  { id: 31, core: false, citation: 'R. F. Alruwaili and A. A. Alasmari, “Examining the Impact of Teachers’ Cognitive Load on Student Engagement and Learning Outcomes in Saudi Classrooms,” The Open Psychology Journal, vol. 18, Art. no. e18743501353561, Jan. 2025, doi: 10.2174/0118743501353561241217042908.' },
  { id: 32, core: false, citation: 'R. Kaliisa and J. A. Dolonen, “CADA: A teacher-facing learning analytics dashboard to foster teachers’ awareness of students’ participation and discourse patterns in online discussions,” Technology, Knowledge and Learning, Springer, doi: 10.1007/s10758-020-09488-w.' },
  { id: 33, core: false, citation: 'E. D. Lopez, C. Tang, Y. Taniguchi, F. Okubo, and A. Shimada, “Automated Recommendations for Revising Lecture Slides Using Reading Activity Data,” in Proc. 32nd Int. Conf. Computers in Education (ICCE 2024), APSCE, Nov. 2024, doi: 10.58459/icce.2024.4848.' },
]
