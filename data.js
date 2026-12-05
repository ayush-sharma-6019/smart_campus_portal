// Smart Campus Management System - Initial Seed Data & Configurations
// All data is fully editable and persists to browser localStorage

window.CAMPUS_INITIAL_DATA = {
  // Student Profile
  student: {
    name: "Aarav Sharma",
    rollNumber: "2023CSB1042",
    course: "B.Tech Computer Science & Engineering",
    semester: "6th Semester",
    section: "Section A",
    batch: "2023 - 2027",
    email: "aarav.sharma23@apexuniv.edu",
    phone: "+91 98765 43210",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    mentor: "Dr. Radhika Iyer (Associate Dean, CSE)",
    mentorEmail: "radhika.iyer@apexuniv.edu",
    hostel: "Hostel Block 3, Room 214",
    bloodGroup: "O+",
    academicStatus: "Active / Good Standing",
    currentCGPA: 8.74,
    totalCreditsEarned: 134,
    totalCreditsRequired: 160
  },

  // System Settings
  settings: {
    minAttendancePercent: 75,
    earlyPaymentDiscountPercent: 5,
    twoSemesterDiscountPercent: 8,
    fourSemesterDiscountPercent: 12,
    currencySymbol: "₹",
    semesterFeeAmount: 75000,
    academicYear: "2025-2026",
    currentSemesterName: "Semester 6 (Spring 2026)",
    gradingScale: [
      { grade: "O", minMarks: 90, points: 10, description: "Outstanding" },
      { grade: "A+", minMarks: 80, points: 9, description: "Excellent" },
      { grade: "A", minMarks: 70, points: 8, description: "Very Good" },
      { grade: "B+", minMarks: 60, points: 7, description: "Good" },
      { grade: "B", minMarks: 50, points: 6, description: "Above Average" },
      { grade: "C", minMarks: 40, points: 5, description: "Pass" },
      { grade: "F", minMarks: 0, points: 0, description: "Fail" }
    ]
  },

  // Module 2: College Announcements
  announcements: [
    {
      id: "ann-1",
      title: "End-Semester Examination Schedule - Spring 2026 Announced",
      category: "Examination",
      date: "2026-11-20",
      urgency: "Important",
      pinned: true,
      author: "Controller of Examinations",
      read: false,
      summary: "Theory examinations for B.Tech Semester 6 will commence from December 22, 2026. Hall tickets available for download starting Dec 12.",
      content: `The Examination Regulatory Branch has published the official timetable for the upcoming Spring 2026 End-Semester Examinations. 
All regular and backlog students must ensure their attendance criteria (minimum 75%) and semester dues clearance are completed before December 10, 2026. 
Admit cards will be released digitally through this student portal on December 12, 2026. Students must carry a printed admit card along with their smart RFID campus card to the examination hall.`
    },
    {
      id: "ann-2",
      title: "Annual Apex 36-Hour National Hackathon - Registrations Open",
      category: "Events",
      date: "2026-11-18",
      urgency: "Normal",
      pinned: true,
      author: "Dept. of CSE & GDSC Club",
      read: false,
      summary: "36 hours of non-stop code, innovation, and product creation. Over ₹1,50,000 in cash prizes, internship opportunities, and cloud credits.",
      content: `Apex University in partnership with Google Developer Student Club is thrilled to host the 4th edition of the Apex Hackathon on December 5-6, 2026. 
Tracks include Generative AI & Autonomous Agents, Web3 & FinTech, Healthcare IoT, and Sustainable Smart Cities. 
Teams of 2 to 4 members can register directly from the Events section. Free food, swag packs, and industry mentorship provided.`
    },
    {
      id: "ann-3",
      title: "Submission of Elective Track Specializations for Semester 7",
      category: "Academic",
      date: "2026-11-15",
      urgency: "Important",
      pinned: false,
      author: "Dean of Academic Affairs",
      read: true,
      summary: "Mandatory elective track selection window for upcoming Semester 7 is open until November 30. Choose between AI/ML, Cloud Systems, and Cybersecurity.",
      content: `Students entering Semester 7 must finalize their specialization tracks. 
Available tracks: 
1. Artificial Intelligence & Deep Learning
2. Cloud Native Architecture & DevOps
3. Cyber Defense & Threat Intelligence.
Course syllabi and faculty advisor guidance sheets have been uploaded under Academic Resources.`
    },
    {
      id: "ann-4",
      title: "Fee Deposit Window & Early Settlement Rebate for AY 2026-27",
      category: "General",
      date: "2026-11-10",
      urgency: "Important",
      pinned: false,
      author: "Finance & Accounts Section",
      read: true,
      summary: "Pay remaining semester dues before December 15, 2026. Avail up to 12% fee discount on multi-semester advance settlement.",
      content: `Students with outstanding tuition or laboratory balances for Semester 6 are advised to clear pending amounts by December 15, 2026 to avoid late penalty surcharges. 
Explore the new multi-semester benefit schemes on your Fee Dashboard to lock in guaranteed educational fee rebates.`
    },
    {
      id: "ann-5",
      title: "Campus Placement Prep & Mock Technical Interview Marathon",
      category: "General",
      date: "2026-11-08",
      urgency: "Normal",
      pinned: false,
      author: "Training & Placement Cell",
      read: true,
      summary: "Weekend mock interviews and resume reviews by alumni working at Google, Microsoft, and Amazon.",
      content: `The Training & Placement Cell invites 6th-semester students to a series of 1-on-1 mock technical interviews on DSA, System Design, and Behavioral rounds on November 29-30. Slots are allotted on a first-come basis.`
    }
  ],

  // Module 3: Events Management
  events: [
    {
      id: "evt-1",
      title: "Apex 36-Hour National Hackathon 2026",
      category: "Technical",
      date: "2026-12-05",
      time: "09:00 AM - 09:00 PM (Next Day)",
      venue: "Main Auditorium & Computing Labs 1-4",
      organizer: "Google Developer Student Club & CSE Dept.",
      capacity: 300,
      registeredCount: 258,
      isRegistered: true,
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600",
      description: "Build cutting-edge prototypes in AI agents, Web3, and green energy. Includes 24/7 food, cloud infrastructure credits, and direct interviews with top sponsor companies."
    },
    {
      id: "evt-2",
      title: "Keynote: Scalable Distributed Systems & AI on Edge",
      category: "Workshop",
      date: "2026-11-28",
      time: "02:00 PM - 05:00 PM",
      venue: "Seminar Hall C, Science Block",
      organizer: "Apex ACM Student Chapter",
      capacity: 150,
      registeredCount: 132,
      isRegistered: true,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600",
      description: "Featuring Senior Principal Engineers from leading tech labs discussing consensus algorithms, microservices scaling, and quantization for edge AI devices."
    },
    {
      id: "evt-3",
      title: "Vibrance 2026 - Inter-University Cultural Fest",
      category: "Cultural",
      date: "2026-12-18",
      time: "10:00 AM - 10:30 PM",
      venue: "Campus Open Air Amphitheatre & Sports Arena",
      organizer: "Apex Student Cultural Council",
      capacity: 1200,
      registeredCount: 880,
      isRegistered: false,
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=600",
      description: "Annual cultural extravaganza spanning music concerts, battle of the bands, choreography battles, fashion runway, and street food carnival."
    },
    {
      id: "evt-4",
      title: "Inter-Department Cricket & Football Tournament",
      category: "Sports",
      date: "2026-12-01",
      time: "08:30 AM - 06:00 PM",
      venue: "University Central Sports Complex",
      organizer: "Department of Physical Education",
      capacity: 200,
      registeredCount: 145,
      isRegistered: false,
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600",
      description: "Cheer for CSE Titans or join the department squad. Knockout stages leading up to the grand finals with trophies and medals."
    },
    {
      id: "evt-5",
      title: "UI/UX & Product Design Masterclass with Figma",
      category: "Workshop",
      date: "2026-11-30",
      time: "11:00 AM - 03:00 PM",
      venue: "Design Innovation Lab 2, Media Center",
      organizer: "Apex Design & Creative Guild",
      capacity: 75,
      registeredCount: 68,
      isRegistered: false,
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=600",
      description: "Learn design systems, micro-interactions, Figma component auto-layouts, and user testing methodologies from top UX leads."
    }
  ],

  // Module 4: Student Community (Clubs)
  clubs: [
    {
      id: "club-1",
      name: "Google Developer Student Club (GDSC)",
      category: "Technical",
      leadMentor: "Dr. Radhika Iyer",
      studentLead: "Aarav Sharma (President)",
      membersCount: 284,
      isMember: true,
      iconBg: "bg-blue-500",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600",
      description: "A community for university developers eager to learn Google technologies, cloud architecture, machine learning, and open-source software.",
      activities: [
        "Weekly competitive programming sprints",
        "Google Cloud Study Jam & certification sprints",
        "Open source contributions to campus tools"
      ],
      meetingSchedule: "Every Wednesday at 05:15 PM in Lab 3"
    },
    {
      id: "club-2",
      name: "Apex Robotics & Automation Guild",
      category: "Engineering",
      leadMentor: "Prof. Vikram Nambiar",
      studentLead: "Kavya Reddy",
      membersCount: 146,
      isMember: true,
      iconBg: "bg-emerald-500",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600",
      description: "Designing, building, and programming autonomous combat bots, search-and-rescue quadcopters, and industrial robotic arms.",
      activities: [
        "National Robowar Championship preparation",
        "ROS2 and computer vision workshops",
        "PCB design & 3D printing masterclasses"
      ],
      meetingSchedule: "Fridays at 04:30 PM in Robotics Arena"
    },
    {
      id: "club-3",
      name: "E-Cell: Entrepreneurship & Innovation Hub",
      category: "Business",
      leadMentor: "Dr. Arvind Subramanian",
      studentLead: "Rohan Verma",
      membersCount: 189,
      isMember: true,
      iconBg: "bg-amber-500",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600",
      description: "Fostering entrepreneurial mindsets, venture incubation, pitch deck preparation, and connecting student founders with venture capital angels.",
      activities: [
        "Campus Startup Pitch Marathon",
        "Founder fireside chats with unicorn executives",
        "Legal & patent filing assistance"
      ],
      meetingSchedule: "Saturdays at 11:00 AM in Incubation Center"
    },
    {
      id: "club-4",
      name: "Apex Debating Society & Model UN",
      category: "Literary",
      leadMentor: "Dr. Meenakshi Sundaram",
      studentLead: "Tanvi Saxena",
      membersCount: 94,
      isMember: false,
      iconBg: "bg-indigo-500",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600",
      description: "Developing oratory prowess, geopolitical acumen, parliamentary debates, and representing the university at premier national MUNs.",
      activities: [
        "Asian Parliamentary Debate practice",
        "Geopolitical crisis simulations",
        "Public speaking and extempore bootcamps"
      ],
      meetingSchedule: "Tuesdays at 05:00 PM in Conference Room A"
    },
    {
      id: "club-5",
      name: "Harmony Music & Cultural Society",
      category: "Arts",
      leadMentor: "Prof. Shilpa Nair",
      studentLead: "Devansh Roy",
      membersCount: 135,
      isMember: false,
      iconBg: "bg-rose-500",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600",
      description: "Uniting vocalists, multi-instrumentalists, classical fusion artists, and audio engineers for live college concerts and recording studio jams.",
      activities: [
        "Acoustic jam nights under the amphitheatre stars",
        "Digital audio workstation (Logic/Ableton) labs",
        "Inter-collegiate battle of bands participation"
      ],
      meetingSchedule: "Thursdays at 05:30 PM in Music Studio"
    },
    {
      id: "club-6",
      name: "ShutterBug Photography & Film Club",
      category: "Media",
      leadMentor: "Prof. T. Khurana",
      studentLead: "Rhea Sen",
      membersCount: 88,
      isMember: false,
      iconBg: "bg-cyan-500",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600",
      description: "Visual storytelling through DSLR photography, cinematic drone videography, street photography, and post-production color grading.",
      activities: [
        "Weekend campus and heritage photo walks",
        "Short documentary film production",
        "Darkroom & Lightroom masterclasses"
      ],
      meetingSchedule: "Sundays at 08:00 AM on Campus Grounds"
    }
  ],

  // Module 5: Lost & Found
  lostAndFound: [
    {
      id: "lf-1",
      title: "Apple Pencil (2nd Generation)",
      type: "Lost",
      category: "Electronics",
      location: "Central Library 2nd Floor, Quiet Reading Zone",
      date: "2026-11-21",
      time: "04:30 PM",
      status: "Open",
      description: "White Apple Pencil with a thin blue silicone protective sleeve and initials 'AS' faintly etched near the magnetic strip. Lost during revision.",
      contactName: "Aarav Sharma",
      contactInfo: "aarav.sharma23@apexuniv.edu / +91 98765 43210",
      image: "https://images.unsplash.com/photo-1585336261026-7f415dcba957?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "lf-2",
      title: "Casio FX-991EX ClassWiz Scientific Calculator",
      type: "Found",
      category: "Electronics",
      location: "Academic Block B, Room 304 (Desk 14)",
      date: "2026-11-20",
      time: "01:15 PM",
      status: "Open",
      description: "Left behind on a desk following the Discrete Mathematics test. Has a silver NASA sticker on the protective hard case.",
      contactName: "Rahul Deshmukh (Lab Assistant)",
      contactInfo: "Handed over to Block B Security Desk (Token #B-42)",
      image: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "lf-3",
      title: "Smart Campus RFID Student Identity Card",
      type: "Found",
      category: "ID Cards",
      location: "Central Food Court, Near Counter 2",
      date: "2026-11-19",
      time: "12:45 PM",
      status: "Claimed",
      description: "Belongs to student Sneha Gupta (Roll No: 2023CSB1098). Safely deposited with the Food Court Administrative Office.",
      contactName: "Canteen Operations Desk",
      contactInfo: "Visit Food Court Manager Office between 09:00 AM - 05:00 PM",
      image: "https://images.unsplash.com/photo-1589330694653-dad6bc01cf0f?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "lf-4",
      title: "Operating System Concepts Hardcover (Silberschatz, 10th Ed)",
      type: "Lost",
      category: "Books",
      location: "Nescafe Student Plaza Outdoor Benches",
      date: "2026-11-18",
      time: "06:00 PM",
      status: "Open",
      description: "Navy blue hardcover textbook with neon yellow sticky notes in Chapters 7 & 8 on Deadlocks and Memory Management.",
      contactName: "Karan Patel",
      contactInfo: "karan.patel@apexuniv.edu / +91 98220 11223",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400"
    }
  ],

  // Module 6: Academic Resources
  resources: [
    {
      id: "res-1",
      title: "Unit 3 & 4: Consensus Algorithms (Raft & Paxos) In-Depth Guide",
      subjectCode: "CS601",
      subjectName: "Distributed Systems & Cloud Computing",
      category: "Lecture Notes",
      fileType: "PDF",
      fileSize: "4.8 MB",
      author: "Dr. Radhika Iyer",
      uploadDate: "2026-11-14",
      downloadsCount: 342,
      bookmarked: true,
      url: "#download-res-1",
      description: "Comprehensive lecture slides and handwritten notes explaining leader election, log replication, safety invariants, and Byzantine fault tolerance."
    },
    {
      id: "res-2",
      title: "Distributed Systems Laboratory Docker Setup & Go Skeleton Code",
      subjectCode: "CS601",
      subjectName: "Distributed Systems & Cloud Computing",
      category: "Lab Manual",
      fileType: "ZIP",
      fileSize: "12.4 MB",
      author: "CSE Systems Lab Staff",
      uploadDate: "2026-11-02",
      downloadsCount: 295,
      bookmarked: false,
      url: "#download-res-2",
      description: "Docker compose files and multi-node Go framework for implementing raft clusters on local virtual network."
    },
    {
      id: "res-3",
      title: "Deep Neural Networks, CNNs & Backpropagation Derivations",
      subjectCode: "CS602",
      subjectName: "Machine Learning & Data Intelligence",
      category: "Lecture Notes",
      fileType: "PDF",
      fileSize: "6.2 MB",
      author: "Prof. Animesh Sen",
      uploadDate: "2026-11-12",
      downloadsCount: 418,
      bookmarked: true,
      url: "#download-res-3",
      description: "Mathematical proofs of gradient descent, loss functions, convolution filter matrix arithmetic, and Adam optimizer equations."
    },
    {
      id: "res-4",
      title: "Previous 3-Year Solved End-Semester Question Papers (2023-2025)",
      subjectCode: "CS602",
      subjectName: "Machine Learning & Data Intelligence",
      category: "Question Bank",
      fileType: "PDF",
      fileSize: "8.1 MB",
      author: "Department Examination Archive",
      uploadDate: "2026-10-28",
      downloadsCount: 512,
      bookmarked: true,
      url: "#download-res-4",
      description: "Solved questions with detailed grading keys covering supervised learning, SVMs, clustering, and evaluation metrics."
    },
    {
      id: "res-5",
      title: "Modern Full-Stack Architecture: React 18, State & RESTful APIs",
      subjectCode: "CS603",
      subjectName: "Web Technologies & Cloud Applications",
      category: "Lecture Notes",
      fileType: "PDF",
      fileSize: "3.7 MB",
      author: "Prof. Sarah Mathew",
      uploadDate: "2026-11-08",
      downloadsCount: 280,
      bookmarked: false,
      url: "#download-res-5",
      description: "Detailed course notes on component lifecycle, hooks, asynchronous state synchronization, and Tailwind design tokens."
    },
    {
      id: "res-6",
      title: "Cryptography: Public-Key Cryptosystems, RSA & Elliptic Curves",
      subjectCode: "CS604",
      subjectName: "Information & Network Security",
      category: "Reference Book",
      fileType: "PDF",
      fileSize: "15.0 MB",
      author: "Dr. K. V. Raman",
      uploadDate: "2026-10-15",
      downloadsCount: 220,
      bookmarked: false,
      url: "#download-res-6",
      description: "Standard reference reading on modular arithmetic, Euler's totient function, digital signatures, and TLS 1.3 protocol handshakes."
    },
    {
      id: "res-7",
      title: "Agile Scrum Sprint Simulation & User Story Estimation Handbook",
      subjectCode: "CS605",
      subjectName: "Software Project Management & Quality",
      category: "Lab Manual",
      fileType: "PDF",
      fileSize: "2.9 MB",
      author: "Prof. T. Khurana",
      uploadDate: "2026-11-01",
      downloadsCount: 198,
      bookmarked: false,
      url: "#download-res-7",
      description: "Practical guide to grooming product backlogs, planning poker estimation, velocity tracking, and retrospective templates."
    },
    {
      id: "res-8",
      title: "MIT OpenCourseWare 6.824: Distributed Systems Online Hub",
      subjectCode: "CS601",
      subjectName: "Distributed Systems & Cloud Computing",
      category: "External Link",
      fileType: "LINK",
      fileSize: "External URL",
      author: "MIT EECS / Robert Morris",
      uploadDate: "2026-09-10",
      downloadsCount: 680,
      bookmarked: true,
      url: "https://pdos.csail.mit.edu/6.824/",
      description: "Curated external course syllabus, video lectures, and classic papers on MapReduce, GFS, Raft, and Spanner."
    }
  ],

  // Module 7: Student Attendance Management
  attendance: {
    overallPercentage: 82.4,
    totalClassesConducted: 160,
    totalClassesAttended: 132,
    totalClassesAbsent: 21,
    totalLeavesApproved: 7,
    subjects: [
      {
        code: "CS601",
        name: "Distributed Systems & Cloud Computing",
        faculty: "Dr. Radhika Iyer",
        conducted: 34,
        attended: 29,
        absent: 3,
        leaves: 2,
        percentage: 85.3,
        status: "Good"
      },
      {
        code: "CS602",
        name: "Machine Learning & Data Intelligence",
        faculty: "Prof. Animesh Sen",
        conducted: 36,
        attended: 31,
        absent: 4,
        leaves: 1,
        percentage: 86.1,
        status: "Good"
      },
      {
        code: "CS603",
        name: "Web Technologies & Cloud Applications",
        faculty: "Prof. Sarah Mathew",
        conducted: 32,
        attended: 28,
        absent: 3,
        leaves: 1,
        percentage: 87.5,
        status: "Good"
      },
      {
        code: "CS604",
        name: "Information & Network Security",
        faculty: "Dr. K. V. Raman",
        conducted: 30,
        attended: 21,
        absent: 8,
        leaves: 1,
        percentage: 70.0,
        status: "Warning" // Below configurable 75%
      },
      {
        code: "CS605",
        name: "Software Project Management & Quality",
        faculty: "Prof. T. Khurana",
        conducted: 28,
        attended: 23,
        absent: 3,
        leaves: 2,
        percentage: 82.1,
        status: "Good"
      }
    ],
    // November 2026 Calendar days (1 to 30)
    calendar: [
      { day: 1, date: "2026-11-01", status: "Holiday", dayName: "Sun", desc: "Weekend" },
      { day: 2, date: "2026-11-02", status: "Present", dayName: "Mon", periods: [ { subject: "CS601", status: "P" }, { subject: "CS602", status: "P" }, { subject: "CS603", status: "P" } ] },
      { day: 3, date: "2026-11-03", status: "Present", dayName: "Tue", periods: [ { subject: "CS604", status: "P" }, { subject: "CS605", status: "P" }, { subject: "CS601 Lab", status: "P" } ] },
      { day: 4, date: "2026-11-04", status: "Present", dayName: "Wed", periods: [ { subject: "CS602", status: "P" }, { subject: "CS603", status: "P" }, { subject: "CS604", status: "P" } ] },
      { day: 5, date: "2026-11-05", status: "Absent", dayName: "Thu", periods: [ { subject: "CS604", status: "A" }, { subject: "CS605", status: "A" } ], desc: "Sick leave unapproved" },
      { day: 6, date: "2026-11-06", status: "Present", dayName: "Fri", periods: [ { subject: "CS601", status: "P" }, { subject: "CS602 Lab", status: "P" } ] },
      { day: 7, date: "2026-11-07", status: "Holiday", dayName: "Sat", desc: "Weekend" },
      { day: 8, date: "2026-11-08", status: "Holiday", dayName: "Sun", desc: "Weekend" },
      { day: 9, date: "2026-11-09", status: "Present", dayName: "Mon", periods: [ { subject: "CS601", status: "P" }, { subject: "CS602", status: "P" }, { subject: "CS603", status: "P" } ] },
      { day: 10, date: "2026-11-10", status: "Leave", dayName: "Tue", desc: "Official Academic Hackathon Duty Leave", periods: [ { subject: "CS604", status: "L" }, { subject: "CS605", status: "L" } ] },
      { day: 11, date: "2026-11-11", status: "Present", dayName: "Wed", periods: [ { subject: "CS602", status: "P" }, { subject: "CS603", status: "P" }, { subject: "CS604", status: "P" } ] },
      { day: 12, date: "2026-11-12", status: "Present", dayName: "Thu", periods: [ { subject: "CS604", status: "P" }, { subject: "CS605", status: "P" } ] },
      { day: 13, date: "2026-11-13", status: "Absent", dayName: "Fri", desc: "Unexcused Absence", periods: [ { subject: "CS601", status: "A" }, { subject: "CS604", status: "A" } ] },
      { day: 14, date: "2026-11-14", status: "Holiday", dayName: "Sat", desc: "Children's Day University Holiday" },
      { day: 15, date: "2026-11-15", status: "Holiday", dayName: "Sun", desc: "Weekend" },
      { day: 16, date: "2026-11-16", status: "Present", dayName: "Mon", periods: [ { subject: "CS601", status: "P" }, { subject: "CS602", status: "P" }, { subject: "CS603", status: "P" } ] },
      { day: 17, date: "2026-11-17", status: "Present", dayName: "Tue", periods: [ { subject: "CS604", status: "P" }, { subject: "CS605", status: "P" } ] },
      { day: 18, date: "2026-11-18", status: "Present", dayName: "Wed", periods: [ { subject: "CS602", status: "P" }, { subject: "CS603", status: "P" }, { subject: "CS604", status: "P" } ] },
      { day: 19, date: "2026-11-19", status: "Absent", dayName: "Thu", desc: "Missed Security Lecture", periods: [ { subject: "CS604", status: "A" }, { subject: "CS605", status: "P" } ] },
      { day: 20, date: "2026-11-20", status: "Present", dayName: "Fri", periods: [ { subject: "CS601", status: "P" }, { subject: "CS602", status: "P" } ] },
      { day: 21, date: "2026-11-21", status: "Holiday", dayName: "Sat", desc: "Weekend" },
      { day: 22, date: "2026-11-22", status: "Holiday", dayName: "Sun", desc: "Today" },
      { day: 23, date: "2026-11-23", status: "Upcoming", dayName: "Mon", periods: [ { subject: "CS601", status: "U" }, { subject: "CS602", status: "U" }, { subject: "CS603", status: "U" } ] },
      { day: 24, date: "2026-11-24", status: "Upcoming", dayName: "Tue", periods: [ { subject: "CS604", status: "U" }, { subject: "CS605", status: "U" } ] },
      { day: 25, date: "2026-11-25", status: "Upcoming", dayName: "Wed", periods: [ { subject: "CS602", status: "U" }, { subject: "CS603", status: "U" } ] },
      { day: 26, date: "2026-11-26", status: "Upcoming", dayName: "Thu", periods: [ { subject: "CS604", status: "U" }, { subject: "CS605", status: "U" } ] },
      { day: 27, date: "2026-11-27", status: "Upcoming", dayName: "Fri", periods: [ { subject: "CS601", status: "U" }, { subject: "CS602", status: "U" } ] },
      { day: 28, date: "2026-11-28", status: "Holiday", dayName: "Sat", desc: "Weekend" },
      { day: 29, date: "2026-11-29", status: "Holiday", dayName: "Sun", desc: "Weekend" },
      { day: 30, date: "2026-11-30", status: "Upcoming", dayName: "Mon", periods: [ { subject: "CS601", status: "U" }, { subject: "CS603", status: "U" } ] }
    ],
    // Attendance Leave / Regularization requests
    leaveRequests: [
      {
        id: "lvr-1",
        date: "2026-11-10",
        type: "Duty Leave",
        reason: "Represented Apex University in State Level Inter-College Hackathon",
        status: "Approved",
        approvedBy: "Dr. Radhika Iyer",
        days: 1
      },
      {
        id: "lvr-2",
        date: "2026-10-18",
        type: "Medical Leave",
        reason: "Severe viral fever with doctor recommendation certificate",
        status: "Approved",
        approvedBy: "Chief Medical Officer",
        days: 3
      }
    ]
  },

  // Module 8: Fee Management & Payment Benefits
  fees: {
    totalSemesterFee: 75000,
    paidAmount: 60000,
    pendingAmount: 15000,
    paymentDeadline: "2026-12-15",
    feeBreakup: [
      { head: "Tuition & Academic Instruction Fee", amount: 48000 },
      { head: "Computing & Specialized Labs Fee", amount: 12000 },
      { head: "Central Library & Digital Resources", amount: 5000 },
      { head: "Student Sports & Cultural Amenities", amount: 4000 },
      { head: "Campus High-Speed Wi-Fi & IT Portal", amount: 3500 },
      { head: "Medical & Group Insurance Cover", amount: 2500 }
    ],
    paymentHistory: [
      {
        id: "REC-2026-S6-001",
        date: "2026-08-10",
        semester: "Semester 6 (Instalment 1)",
        amount: 35000,
        paymentMode: "Net Banking (HDFC Bank)",
        transactionRef: "TXN_78491028301",
        status: "Success",
        receiptUrl: "#receipt-001"
      },
      {
        id: "REC-2026-S6-002",
        date: "2026-10-05",
        semester: "Semester 6 (Instalment 2)",
        amount: 25000,
        paymentMode: "UPI (Google Pay)",
        transactionRef: "TXN_99201481920",
        status: "Success",
        receiptUrl: "#receipt-002"
      },
      {
        id: "REC-2026-S5-FINAL",
        date: "2026-01-14",
        semester: "Semester 5 (Full Settlement)",
        amount: 72000,
        paymentMode: "Debit Card (ICICI)",
        transactionRef: "TXN_66102934110",
        status: "Success",
        receiptUrl: "#receipt-s5"
      }
    ],
    // Fictional multi-semester & early payment comparison packages
    paymentPlans: [
      {
        id: "plan-regular",
        title: "Regular Semester Plan",
        subtitle: "Pay per semester as standard dues fall",
        semestersCovered: 1,
        totalNominalFee: 75000,
        discountPercentage: 0,
        discountSavings: 0,
        finalPayable: 75000,
        perks: [
          "Standard campus access",
          "Standard payment schedule"
        ],
        badge: "Standard"
      },
      {
        id: "plan-early",
        title: "Early Bird Deposit Benefit",
        subtitle: "Clear full semester fees 15 days before start date",
        semestersCovered: 1,
        totalNominalFee: 75000,
        discountPercentage: 5,
        discountSavings: 3750,
        finalPayable: 71250,
        perks: [
          "Save ₹3,750 instantaneously",
          "Priority course elective allotment",
          "Zero late fee risk guarantee"
        ],
        badge: "5% Savings"
      },
      {
        id: "plan-annual",
        title: "1-Year Advance Package (2 Semesters)",
        subtitle: "Lock in full academic year tuition upfront",
        semestersCovered: 2,
        totalNominalFee: 150000,
        discountPercentage: 8,
        discountSavings: 12000,
        finalPayable: 138000,
        perks: [
          "Save ₹12,000 in tuition fees",
          "Free Central Digital Library Kindle / IEEE Access",
          "Waiver of annual sports & gym club membership charges"
        ],
        badge: "Most Popular - 8% Off"
      },
      {
        id: "plan-degree",
        title: "Multi-Year Degree Package (4 Semesters)",
        subtitle: "Secure entire remaining degree years with maximum rebate",
        semestersCovered: 4,
        totalNominalFee: 300000,
        discountPercentage: 12,
        discountSavings: 36000,
        finalPayable: 264000,
        perks: [
          "Massive savings of ₹36,000",
          "Guaranteed priority single-occupancy hostel allotment",
          "100% waiver on all End-Sem examination registration fees",
          "Free annual campus shuttle bus pass"
        ],
        badge: "Best Value - 12% Off"
      }
    ]
  },

  // Module 9: Assignment Management
  assignments: [
    {
      id: "asg-1",
      title: "Raft Consensus Algorithm Leader Election Simulator",
      subjectCode: "CS601",
      subjectName: "Distributed Systems & Cloud Computing",
      faculty: "Dr. Radhika Iyer",
      deadline: "2026-11-28T23:59:00",
      maxMarks: 20,
      weightage: "15% of Internal Grade",
      status: "Pending",
      instructions: "Implement a Python or Go multi-threaded simulator that models Raft term increments, heartbeat RPC exchanges, leader heartbeat timeouts, and election quorum voting. Include test cases with randomized network latency and node partitioned drops.",
      attachedFile: "CS601_Assignment_Specification.pdf",
      submission: null
    },
    {
      id: "asg-2",
      title: "Customer Churn Prediction with Random Forests & XGBoost",
      subjectCode: "CS602",
      subjectName: "Machine Learning & Data Intelligence",
      faculty: "Prof. Animesh Sen",
      deadline: "2026-12-02T23:59:00",
      maxMarks: 25,
      weightage: "20% of Internal Grade",
      status: "Pending",
      instructions: "Perform Exploratory Data Analysis, missing value imputation, one-hot encoding, and feature importance analysis. Compare ROC-AUC and F1-Scores across Random Forest, XGBoost, and Logistic Regression on the telecom churn dataset.",
      attachedFile: "telecom_churn_train.csv",
      submission: null
    },
    {
      id: "asg-3",
      title: "Responsive Student Portal Prototype with Tailwind CSS & React",
      subjectCode: "CS603",
      subjectName: "Web Technologies & Cloud Applications",
      faculty: "Prof. Sarah Mathew",
      deadline: "2026-11-25T18:00:00",
      maxMarks: 20,
      weightage: "15% of Internal Grade",
      status: "Pending",
      instructions: "Develop a modern responsive student dashboard covering attendance, marks, fees, and assignments. Persist state in browser localStorage and ensure clean accessibility.",
      attachedFile: "Portal_UI_Requirements_Doc.pdf",
      submission: null
    },
    {
      id: "asg-4",
      title: "Cryptographic Key Generation & RSA Modular Exponentiation",
      subjectCode: "CS604",
      subjectName: "Information & Network Security",
      faculty: "Dr. K. V. Raman",
      deadline: "2026-11-15T23:59:00",
      maxMarks: 20,
      weightage: "15% of Internal Grade",
      status: "Submitted",
      score: 19,
      feedback: "Impeccable mathematical formulation of Fermat's Little Theorem and fast modular exponentiation. Clean code documentation.",
      instructions: "Implement RSA key pair generation from scratch without high-level crypto libraries. Show mathematical derivations.",
      attachedFile: "RSA_Assignment_Brief.pdf",
      submission: {
        fileName: "Aarav_Sharma_CS2023_RSA_Crypto.py",
        fileSize: "18.4 KB",
        submittedAt: "2026-11-14T21:10:00",
        notes: "Included benchmark script comparing standard modulo vs Montgomery multiplication."
      }
    },
    {
      id: "asg-5",
      title: "Agile Scrum Sprint Backlog & Burndown Chart Case Study",
      subjectCode: "CS605",
      subjectName: "Software Project Management & Quality",
      faculty: "Prof. T. Khurana",
      deadline: "2026-11-05T23:59:00",
      maxMarks: 15,
      weightage: "10% of Internal Grade",
      status: "Submitted",
      score: 14,
      feedback: "Great user story decomposition and story point poker estimates. Velocity calculations are realistic.",
      instructions: "Construct a 2-week Sprint backlog in Jira/Trello format for an e-commerce checkout flow. Plot a simulated sprint burndown chart with mid-sprint scope adjustments.",
      attachedFile: "Scrum_Case_Study_Template.docx",
      submission: {
        fileName: "Aarav_Sharma_Agile_Sprint_Backlog.pdf",
        fileSize: "1.4 MB",
        submittedAt: "2026-11-04T16:30:00",
        notes: "Detailed Jira user stories mapped to INVEST criteria."
      }
    }
  ],

  // Module 10: Marks and Academic Performance
  marks: {
    currentSemester: 6,
    sgpa: 9.00,
    cgpa: 8.74,
    totalCredits: 22,
    rankInClass: 4,
    classSize: 120,
    subjects: [
      {
        code: "CS601",
        name: "Distributed Systems & Cloud Computing",
        credits: 4,
        ia1: 18, // max 20
        ia2: 19, // max 20
        assignment: 9, // max 10
        endSem: 42, // max 50
        totalMarks: 88, // 18/20 + 19/20 => (37/40 * 30) + 9 + 42
        grade: "A+",
        gradePoint: 9,
        remarks: "Excellent algorithmic grasp"
      },
      {
        code: "CS602",
        name: "Machine Learning & Data Intelligence",
        credits: 4,
        ia1: 20,
        ia2: 19,
        assignment: 10,
        endSem: 46,
        totalMarks: 95,
        grade: "O",
        gradePoint: 10,
        remarks: "Outstanding project implementation"
      },
      {
        code: "CS603",
        name: "Web Technologies & Cloud Applications",
        credits: 4,
        ia1: 17,
        ia2: 18,
        assignment: 9,
        endSem: 44,
        totalMarks: 88,
        grade: "A+",
        gradePoint: 9,
        remarks: "High design sense & clean code"
      },
      {
        code: "CS604",
        name: "Information & Network Security",
        credits: 4,
        ia1: 15,
        ia2: 16,
        assignment: 8,
        endSem: 38,
        totalMarks: 77,
        grade: "A",
        gradePoint: 8,
        remarks: "Solid theoretical foundation"
      },
      {
        code: "CS605",
        name: "Software Project Management & Quality",
        credits: 3,
        ia1: 19,
        ia2: 18,
        assignment: 10,
        endSem: 45,
        totalMarks: 92,
        grade: "O",
        gradePoint: 10,
        remarks: "Exemplary leadership & planning skills"
      },
      {
        code: "CS606",
        name: "Distributed Systems & Cloud Lab",
        credits: 2,
        ia1: 19,
        ia2: 20,
        assignment: 10,
        endSem: 46,
        totalMarks: 95,
        grade: "O",
        gradePoint: 10,
        remarks: "Perfect lab test execution"
      },
      {
        code: "CS607",
        name: "Machine Learning Practical Lab",
        credits: 1,
        ia1: 18,
        ia2: 19,
        assignment: 10,
        endSem: 45,
        totalMarks: 92,
        grade: "O",
        gradePoint: 10,
        remarks: "Clean Jupyter notebooks and reports"
      }
    ],
    // Semester-wise performance historical progression
    semesterHistory: [
      { semester: "Sem 1", sgpa: 8.20, credits: 22, passed: true },
      { semester: "Sem 2", sgpa: 8.45, credits: 22, passed: true },
      { semester: "Sem 3", sgpa: 8.60, credits: 24, passed: true },
      { semester: "Sem 4", sgpa: 8.85, credits: 24, passed: true },
      { semester: "Sem 5", sgpa: 8.65, credits: 22, passed: true },
      { semester: "Sem 6 (Current)", sgpa: 9.00, credits: 20, passed: true }
    ]
  },

  // Notification Drawer
  notifications: [
    {
      id: "notif-1",
      title: "Fee Payment Reminder",
      message: "Semester 6 remaining balance of ₹15,000 is due by Dec 15. Pay early to avoid late surcharges.",
      time: "2 hours ago",
      type: "fee",
      read: false
    },
    {
      id: "notif-2",
      title: "Assignment Due Soon",
      message: "'Responsive Student Portal Prototype' for CS603 is due in 3 days.",
      time: "5 hours ago",
      type: "assignment",
      read: false
    },
    {
      id: "notif-3",
      title: "Hackathon Registration Confirmed",
      message: "You are registered for Apex 36-Hour National Hackathon 2026.",
      time: "1 day ago",
      type: "event",
      read: true
    },
    {
      id: "notif-4",
      title: "Attendance Shortage Alert",
      message: "CS604 Information Security attendance is 70.0% (below 75% threshold).",
      time: "2 days ago",
      type: "attendance",
      read: true
    }
  ]
};
