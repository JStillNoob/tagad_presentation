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

export const SPIRAL_PHASES = [
  { num: '01', name: 'Planning', desc: 'Set goals and pick datasets, features, or system tasks.' },
  { num: '02', name: 'Risk Analysis', desc: 'Look for data leaks, low scores, or classroom issues.' },
  { num: '03', name: 'Development', desc: 'Build features, train models, or adjust the pipeline.' },
  { num: '04', name: 'Evaluation', desc: 'Test on unseen data and real classroom clips.' },
]

export const SPIRAL_CYCLES = [
  {
    num: '01',
    short: 'Head Detection',
    metric: '91.98% mAP@50',
    title: 'Cycle 1: Retrained Head Detector on SCUT-HEAD A + B',
    problem: 'Our first head detector missed students sitting closer to the cameras.',
    change: 'Retrained YOLOv11n on 4,405 SCUT-HEAD A + B images with track confirmation.',
    result: 'Reached 91.98% mAP@50 (91.05% precision, 87.32% recall) on 1,000 test images.',
  },
  {
    num: '02',
    short: 'Dataset Change',
    metric: '24.39% Rejected',
    title: 'Cycle 2: Tested and Dropped DAiSEE',
    problem: 'DAiSEE webcam data scored only 24.39% accuracy and 21.09% macro F1.',
    change: 'Rejected DAiSEE and switched to cleaner student engagement images.',
    result: 'Avoided building our classifier on noisy online webcam labels.',
  },
  {
    num: '03',
    short: 'Data Leak Fix',
    metric: '89.53% Honest',
    title: 'Cycle 3: Caught Near-Duplicate Leakage',
    problem: 'A random split scored 94.67%, but near-duplicate images appeared in both train and test sets.',
    change: 'Rejected the random split and grouped similar frames with 5-fold grouped cross-validation.',
    result: 'Got an honest 89.53% accuracy (89.41% macro F1) baseline with no leakage.',
  },
  {
    num: '04',
    short: '25 Face Features',
    metric: '95.50% Accuracy',
    title: 'Cycle 4: Added 20 Facial Blendshapes',
    problem: 'Five head and gaze angles alone missed cues for Confused, Bored, and Drowsy.',
    change: 'Added 20 MediaPipe facial blendshapes (25 features total) and an Attention SVM.',
    result: 'Accuracy rose from 89.53% to 95.50% (95.12% macro F1) on student images.',
  },
  {
    num: '05',
    short: 'In-Person Data',
    metric: '3.80% → 56.90%',
    title: 'Cycle 5: Added DIPSER Data and Camera Augmentation',
    problem: 'On real in-person classroom clips, Engaged recall dropped to 3.80%.',
    change: 'Added DIPSER in-person data (2,945 rows total) with mirror and camera-angle augmentation.',
    result: 'In-person Engaged recall jumped from 3.80% to 56.90%, with 80.0% Macro F1.',
  },
]

export const TECH_STACK_GROUPS = [
  {
    category: 'Frontend',
    tools: 'Vue 3, Tailwind CSS, Chart.js',
    role: 'Teacher dashboard, slide presenter, and live engagement charts.',
  },
  {
    category: 'Backend & Sync',
    tools: 'Django 5.2, Channels, Redis',
    role: 'User accounts, slide sync, and live WebSocket updates.',
  },
  {
    category: 'Database',
    tools: 'PostgreSQL',
    role: 'Stores rooms, sessions, alerts, and numeric slide counts (no student photos or names).',
  },
  {
    category: 'Machine Learning',
    tools: 'YOLOv11n, MediaPipe, scikit-learn SVM',
    role: 'Detects student heads, measures 25 face features, and classifies engagement states.',
  },
  {
    category: 'Hardware',
    tools: '3 VIGI C440I cameras, RTX 4050 GPU',
    role: 'Captures Front, Left, and Right classroom views and runs the models locally in real time.',
  },
]

export const OTHER_METHODS = [
  {
    num: '01',
    title: 'Survey (Feb to June 2026)',
    points: [
      'Surveyed 20 teachers and 22 students to confirm classroom attention challenges.',
    ],
  },
  {
    num: '02',
    title: 'Requirements & Design Diagrams',
    points: [
      'Set key system targets: under 2 s delay, up to 40 students, and RAM-only privacy.',
      'Designed the IPO framework, Use Case diagram, database ERD, 3-tier architecture, and UI layouts.',
    ],
  },
  {
    num: '03',
    title: 'Testing & Validation',
    points: [
      'Objective tests: 16/16 passed · Alpha: 95% · Beta: 93.75% · User acceptance: 5.00/5.00.',
      'Models evaluated with 5-fold grouped cross-validation to prevent near-duplicate leakage.',
    ],
  },
]

export const PIPELINE_STAGES = [
  {
    num: '01',
    name: '3 Cameras',
    sub: 'Front, Left, Right',
    role: 'Three VIGI C440I cameras capture live classroom frames in RAM only.',
    detail: 'Video frames are never saved to disk.',
  },
  {
    num: '02',
    name: 'YOLOv11n',
    sub: 'Head detection',
    role: 'Finds each visible student head in the camera frame.',
    detail: 'Retrained on SCUT-HEAD A + B (91.98% mAP@50).',
  },
  {
    num: '03',
    name: 'Tracking ID',
    sub: 'Short-term ID',
    role: 'Assigns a temporary tracking ID to follow each head across frames.',
    detail: 'No student names or face recognition are used.',
  },
  {
    num: '04',
    name: 'MediaPipe',
    sub: '25 features',
    role: 'Extracts 5 head/gaze angles and 20 facial blendshapes per detected head.',
    detail: 'Pretrained tool; blocked or sharply turned faces stay Unclassified.',
  },
  {
    num: '05',
    name: 'Rich State SVM',
    sub: 'Main classifier',
    role: 'Classifies each face into Engaged, Confused, Bored, LookingAway, or Drowsy.',
    detail: 'LookingAway and Drowsy are shown together as Disengaged.',
  },
  {
    num: '06',
    name: 'Attention SVM',
    sub: 'Engaged only',
    role: 'Runs only on Engaged faces to separate Engaged from Attentive.',
    detail: 'Uses a short rolling window over recent frames.',
  },
  {
    num: '07',
    name: 'Slide Counts',
    sub: 'Per-slide totals',
    role: 'Groups the five state counts under the teacher’s active slide.',
    detail: 'Only anonymous numeric totals are saved to PostgreSQL.',
  },
  {
    num: '08',
    name: 'Dashboard',
    sub: 'Charts & alerts',
    role: 'Shows the donut chart, per-slide stacked bar chart, and slide table.',
    detail: 'Sends an alert if disengagement goes above 50%.',
  },
]

export const ML_EXPERIMENTS = [
  {
    step: '01',
    problem: 'DAiSEE scored only 24.39%',
    action: 'Changed the dataset to cleaner student images',
    result: 'Dropped noisy online webcam labels early',
  },
  {
    step: '02',
    problem: 'Random split scored 94.67% but had near-duplicate images',
    action: 'Rejected it and used 5-fold grouped cross-validation',
    result: 'Got an honest 89.53% baseline without leakage',
  },
  {
    step: '03',
    problem: '5 features scored 89.53%',
    action: 'Added 20 MediaPipe facial blendshapes (25 features total)',
    result: 'Accuracy rose to 95.50%',
  },
  {
    step: '04',
    problem: 'In-person Engaged recall was only 3.80%',
    action: 'Added DIPSER in-person data and camera-angle augmentation',
    result: 'In-person Engaged recall rose to 56.90%',
  },
]

export const ENGAGEMENT_STATES = [
  { name: 'Engaged', color: '#5A77DF' },
  { name: 'Attentive', color: '#3E53A0' },
  { name: 'Confused', color: '#323958' },
  { name: 'Bored', color: '#94A3B8' },
  { name: 'Disengaged', color: '#08112F' },
]

export const RATING_BANDS_RULE_BASED = [
  { range: '80% to 100%', rating: 'High Engagement', color: '#5A77DF', advice: 'Keep the current teaching approach and pacing.' },
  { range: '60% to 79%', rating: 'Moderate Engagement', color: '#3E53A0', advice: 'Open the next class with a quick review, example, or Q&A.' },
  { range: '40% to 59%', rating: 'Low Engagement', color: '#8A4F00', advice: 'Re-present the topic with visual aids or a short group activity.' },
  { range: 'Below 40%', rating: 'Critical Disengagement', color: '#C73448', advice: 'Re-teach next session with real-life examples and recitation.' },
]

export const SYSTEM_VIZ_ITEMS = [
  {
    title: '5-state donut chart',
    desc: 'Shows the overall share of Engaged, Attentive, Confused, Bored, and Disengaged students.',
  },
  {
    title: 'Per-slide stacked bar chart',
    desc: 'Compares the five states across every slide so teachers see where focus dropped.',
  },
  {
    title: 'Per-slide summary table',
    desc: 'Lists the exact state percentages and engagement score for each slide.',
  },
  {
    title: 'Live alert above 50% disengagement',
    desc: 'Warns the teacher when more than half of the detected class looks disengaged.',
  },
  {
    title: 'Rule-based recommendations',
    desc: 'Suggestions follow fixed engagement score bands, not machine learning.',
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
