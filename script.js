const courses = [
  {
    id: "python-everybody",
    title: "Python for Everybody",
    provider: "University of Michigan",
    platform: "Coursera",
    category: "Python",
    price: "Certificate",
    level: "Beginner",
    duration: 40,
    rating: 4.8,
    icon: "fa-brands fa-python",
    url: "https://www.coursera.org/specializations/python",
    summary: "A friendly Python path covering variables, data structures, web access, databases, and real programming practice.",
    skills: ["Python basics", "Data structures", "APIs", "Databases"]
  },
  {
    id: "automate-python",
    title: "Automate the Boring Stuff with Python",
    provider: "Al Sweigart",
    platform: "Official book",
    category: "Python",
    price: "Free",
    level: "Beginner",
    duration: 25,
    rating: 4.7,
    icon: "fa-brands fa-python",
    url: "https://automatetheboringstuff.com/",
    summary: "Practical Python for files, spreadsheets, scraping, emails, and everyday automation tasks.",
    skills: ["Automation", "Files", "Web scraping", "Scripting"]
  },
  {
    id: "python-bootcamp",
    title: "Complete Python Bootcamp",
    provider: "Jose Portilla",
    platform: "Udemy",
    category: "Python",
    price: "Paid",
    level: "Intermediate",
    duration: 65,
    rating: 4.6,
    icon: "fa-brands fa-python",
    url: "https://www.udemy.com/course/complete-python-bootcamp/",
    summary: "A large Python course with exercises, object-oriented programming, modules, and projects.",
    skills: ["OOP", "Modules", "Projects", "Testing"]
  },
  {
    id: "fcc-web",
    title: "Responsive Web Design",
    provider: "freeCodeCamp",
    platform: "freeCodeCamp",
    category: "Web Development",
    price: "Free",
    level: "Beginner",
    duration: 35,
    rating: 4.8,
    icon: "fa-solid fa-code",
    url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
    summary: "Hands-on HTML and CSS curriculum with accessibility, forms, responsive layout, and certification projects.",
    skills: ["HTML", "CSS", "Accessibility", "Responsive design"]
  },
  {
    id: "odin-project",
    title: "The Odin Project",
    provider: "The Odin Project",
    platform: "Official curriculum",
    category: "Web Development",
    price: "Free",
    level: "Intermediate",
    duration: 160,
    rating: 4.8,
    icon: "fa-solid fa-laptop-code",
    url: "https://www.theodinproject.com/",
    summary: "Full-stack web development curriculum with Git, JavaScript, Node, React, databases, and projects.",
    skills: ["Git", "JavaScript", "Node.js", "React"]
  },
  {
    id: "web-bootcamp",
    title: "The Web Developer Bootcamp",
    provider: "Colt Steele",
    platform: "Udemy",
    category: "Web Development",
    price: "Paid",
    level: "Intermediate",
    duration: 75,
    rating: 4.7,
    icon: "fa-solid fa-code",
    url: "https://www.udemy.com/course/the-web-developer-bootcamp/",
    summary: "Project-heavy full-stack course covering front-end, back-end, databases, auth, and deployment.",
    skills: ["JavaScript", "Express", "MongoDB", "Deployment"]
  },
  {
    id: "cs50-ai",
    title: "CS50's Introduction to AI with Python",
    provider: "Harvard University",
    platform: "edX",
    category: "AI and ML",
    price: "Free",
    level: "Intermediate",
    duration: 70,
    rating: 4.8,
    icon: "fa-solid fa-robot",
    url: "https://cs50.harvard.edu/ai/",
    summary: "Search, knowledge, uncertainty, optimization, machine learning, neural networks, and language processing.",
    skills: ["Search", "Machine learning", "Neural networks", "NLP"]
  },
  {
    id: "google-ml",
    title: "Machine Learning Crash Course",
    provider: "Google",
    platform: "Google Developers",
    category: "AI and ML",
    price: "Free",
    level: "Intermediate",
    duration: 15,
    rating: 4.6,
    icon: "fa-solid fa-brain",
    url: "https://developers.google.com/machine-learning/crash-course",
    summary: "Fast practical introduction to ML concepts, TensorFlow, data handling, and model evaluation.",
    skills: ["ML concepts", "TensorFlow", "Evaluation", "Data"]
  },
  {
    id: "deep-learning-specialization",
    title: "Deep Learning Specialization",
    provider: "DeepLearning.AI",
    platform: "Coursera",
    category: "AI and ML",
    price: "Certificate",
    level: "Advanced",
    duration: 90,
    rating: 4.9,
    icon: "fa-solid fa-robot",
    url: "https://www.coursera.org/specializations/deep-learning",
    summary: "Neural networks, optimization, CNNs, sequence models, and practical deep learning workflows.",
    skills: ["Neural networks", "CNNs", "RNNs", "Optimization"]
  },
  {
    id: "ibm-data-science",
    title: "IBM Data Science Professional Certificate",
    provider: "IBM",
    platform: "Coursera",
    category: "Data Science",
    price: "Certificate",
    level: "Beginner",
    duration: 110,
    rating: 4.6,
    icon: "fa-solid fa-chart-line",
    url: "https://www.coursera.org/professional-certificates/ibm-data-science",
    summary: "Full beginner path covering Python, SQL, Jupyter, data analysis, visualization, and capstone work.",
    skills: ["Python", "SQL", "Pandas", "Visualization"]
  },
  {
    id: "kaggle-learn",
    title: "Kaggle Learn",
    provider: "Kaggle",
    platform: "Kaggle",
    category: "Data Science",
    price: "Free",
    level: "Beginner",
    duration: 20,
    rating: 4.7,
    icon: "fa-solid fa-database",
    url: "https://www.kaggle.com/learn",
    summary: "Short hands-on lessons for Python, SQL, pandas, machine learning, feature engineering, and more.",
    skills: ["Pandas", "SQL", "ML", "Notebooks"]
  },
  {
    id: "data-camp-track",
    title: "Data Scientist with Python",
    provider: "DataCamp",
    platform: "DataCamp",
    category: "Data Science",
    price: "Paid",
    level: "Intermediate",
    duration: 90,
    rating: 4.5,
    icon: "fa-solid fa-chart-pie",
    url: "https://www.datacamp.com/tracks/data-scientist-with-python",
    summary: "Subscription learning path for analytics, statistics, Python, visualization, and machine learning.",
    skills: ["Statistics", "Python", "Visualization", "ML"]
  },
  {
    id: "aws-skill-builder",
    title: "AWS Skill Builder Cloud Practitioner Essentials",
    provider: "Amazon Web Services",
    platform: "AWS Skill Builder",
    category: "Cloud Computing",
    price: "Free",
    level: "Beginner",
    duration: 6,
    rating: 4.6,
    icon: "fa-solid fa-cloud",
    url: "https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials",
    summary: "Official AWS introduction to cloud concepts, services, pricing, support, security, and architecture.",
    skills: ["AWS", "Cloud concepts", "Security", "Pricing"]
  },
  {
    id: "google-cloud-cert",
    title: "Preparing for Google Cloud Certification",
    provider: "Google Cloud",
    platform: "Coursera",
    category: "Cloud Computing",
    price: "Certificate",
    level: "Intermediate",
    duration: 60,
    rating: 4.7,
    icon: "fa-solid fa-cloud",
    url: "https://www.coursera.org/specializations/google-cloud",
    summary: "Google Cloud learning path for architecture, compute, storage, networking, IAM, and operations.",
    skills: ["GCP", "IAM", "Compute", "Networking"]
  },
  {
    id: "acloudguru-aws",
    title: "AWS Certified Solutions Architect Associate",
    provider: "A Cloud Guru",
    platform: "Pluralsight",
    category: "Cloud Computing",
    price: "Paid",
    level: "Intermediate",
    duration: 45,
    rating: 4.5,
    icon: "fa-solid fa-server",
    url: "https://www.pluralsight.com/cloud-guru/courses/aws-certified-solutions-architect-associate-saa-c03",
    summary: "Exam-focused AWS architecture course with labs and cloud design practice.",
    skills: ["AWS architecture", "EC2", "S3", "VPC"]
  },
  {
    id: "tryhackme-presecurity",
    title: "Pre Security Path",
    provider: "TryHackMe",
    platform: "TryHackMe",
    category: "Cybersecurity",
    price: "Free",
    level: "Beginner",
    duration: 25,
    rating: 4.7,
    icon: "fa-solid fa-shield-halved",
    url: "https://tryhackme.com/path/outline/presecurity",
    summary: "Beginner security path for networking, web basics, Linux, Windows, and cyber fundamentals.",
    skills: ["Networking", "Linux", "Web basics", "Security"]
  },
  {
    id: "google-cyber-cert",
    title: "Google Cybersecurity Professional Certificate",
    provider: "Google",
    platform: "Coursera",
    category: "Cybersecurity",
    price: "Certificate",
    level: "Beginner",
    duration: 120,
    rating: 4.8,
    icon: "fa-solid fa-lock",
    url: "https://www.coursera.org/professional-certificates/google-cybersecurity",
    summary: "Entry-level cybersecurity path with Linux, SQL, SIEM, Python, threat detection, and incident response.",
    skills: ["SIEM", "Linux", "SQL", "Incident response"]
  },
  {
    id: "htb-academy",
    title: "Hack The Box Academy",
    provider: "Hack The Box",
    platform: "HTB Academy",
    category: "Cybersecurity",
    price: "Paid",
    level: "Advanced",
    duration: 80,
    rating: 4.7,
    icon: "fa-solid fa-user-secret",
    url: "https://academy.hackthebox.com/",
    summary: "Hands-on modules for offensive security, web exploitation, systems, privilege escalation, and labs.",
    skills: ["Pentesting", "Web security", "Linux", "Labs"]
  },
  {
    id: "java-mooc",
    title: "Java Programming MOOC",
    provider: "University of Helsinki",
    platform: "MOOC.fi",
    category: "Java",
    price: "Free",
    level: "Beginner",
    duration: 80,
    rating: 4.8,
    icon: "fa-brands fa-java",
    url: "https://java-programming.mooc.fi/",
    summary: "Excellent text-and-exercise Java course for fundamentals, object-oriented programming, and problem solving.",
    skills: ["Java", "OOP", "Testing", "Problem solving"]
  },
  {
    id: "duke-java",
    title: "Java Programming and Software Engineering",
    provider: "Duke University",
    platform: "Coursera",
    category: "Java",
    price: "Certificate",
    level: "Intermediate",
    duration: 80,
    rating: 4.6,
    icon: "fa-brands fa-java",
    url: "https://www.coursera.org/specializations/java-programming",
    summary: "Java, software design, data structures, web services, and object-oriented problem solving.",
    skills: ["Java", "Software design", "Data structures", "Web services"]
  },
  {
    id: "java-masterclass",
    title: "Java Programming Masterclass",
    provider: "Tim Buchalka",
    platform: "Udemy",
    category: "Java",
    price: "Paid",
    level: "Intermediate",
    duration: 130,
    rating: 4.6,
    icon: "fa-brands fa-java",
    url: "https://www.udemy.com/course/java-the-complete-java-developer-course/",
    summary: "Deep Java training from basics to advanced features, collections, concurrency, and applications.",
    skills: ["Java", "Collections", "Concurrency", "Applications"]
  },
  {
    id: "leetcode-dsa",
    title: "LeetCode Explore",
    provider: "LeetCode",
    platform: "LeetCode",
    category: "DSA",
    price: "Free",
    level: "Intermediate",
    duration: 70,
    rating: 4.7,
    icon: "fa-solid fa-diagram-project",
    url: "https://leetcode.com/explore/",
    summary: "Structured practice cards for arrays, strings, linked lists, trees, graphs, DP, and interview prep.",
    skills: ["Arrays", "Trees", "Graphs", "Dynamic programming"]
  },
  {
    id: "ucsd-dsa",
    title: "Data Structures and Algorithms",
    provider: "UC San Diego",
    platform: "Coursera",
    category: "DSA",
    price: "Certificate",
    level: "Intermediate",
    duration: 120,
    rating: 4.6,
    icon: "fa-solid fa-diagram-project",
    url: "https://www.coursera.org/specializations/data-structures-algorithms",
    summary: "University-level specialization covering algorithms, data structures, graphs, strings, and optimization.",
    skills: ["Algorithms", "Graphs", "Strings", "Optimization"]
  },
  {
    id: "neetcode",
    title: "NeetCode Roadmap",
    provider: "NeetCode",
    platform: "NeetCode",
    category: "DSA",
    price: "Free",
    level: "Intermediate",
    duration: 75,
    rating: 4.8,
    icon: "fa-solid fa-code-branch",
    url: "https://neetcode.io/roadmap",
    summary: "Interview-focused DSA roadmap with grouped patterns, video explanations, and coding problems.",
    skills: ["Interview prep", "Patterns", "Problem solving", "LeetCode"]
  }
];

const roadmaps = [
  {
    title: "Web Developer",
    summary: "Best for building websites, dashboards, and full-stack apps.",
    steps: ["HTML, CSS, accessibility", "JavaScript and DOM", "React or another UI framework", "Node, APIs, auth, and deployment"]
  },
  {
    title: "Data Scientist",
    summary: "Best for analytics, notebooks, dashboards, and predictive models.",
    steps: ["Python foundations", "SQL, pandas, and visualization", "Statistics and machine learning", "Portfolio notebooks and capstone"]
  },
  {
    title: "Cloud Engineer",
    summary: "Best for infrastructure, deployment, security, and scalable systems.",
    steps: ["Cloud basics and Linux", "AWS or Google Cloud fundamentals", "Networking, IAM, storage, compute", "Labs, certification prep, and projects"]
  },
  {
    title: "Cybersecurity Analyst",
    summary: "Best for security operations, threat detection, and incident response.",
    steps: ["Networking and Linux", "Web security basics", "SIEM, logs, and incident response", "Labs, reports, and entry-level certification prep"]
  }
];

const projects = [
  {
    title: "Course Progress Dashboard",
    category: "Web Development",
    ideas: ["Build login-free progress tracking", "Add charts for hours studied", "Store data in localStorage"]
  },
  {
    title: "Python Automation Toolkit",
    category: "Python",
    ideas: ["Rename files in bulk", "Convert CSV reports", "Send email summaries"]
  },
  {
    title: "Customer Churn Notebook",
    category: "Data Science",
    ideas: ["Clean a public dataset", "Train a baseline model", "Explain findings with charts"]
  },
  {
    title: "Cloud Resume Challenge",
    category: "Cloud Computing",
    ideas: ["Host a static resume", "Add serverless visitor counter", "Document architecture"]
  },
  {
    title: "Security Lab Report",
    category: "Cybersecurity",
    ideas: ["Complete TryHackMe rooms", "Write findings", "Map fixes to risks"]
  },
  {
    title: "DSA Pattern Tracker",
    category: "DSA",
    ideas: ["Group solved problems by pattern", "Track difficulty", "Add weak-topic reminders"]
  }
];

const grid = document.querySelector("#courseGrid");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const priceFilter = document.querySelector("#priceFilter");
const levelFilter = document.querySelector("#levelFilter");
const sortFilter = document.querySelector("#sortFilter");
const resultCount = document.querySelector("#resultCount");
const courseCount = document.querySelector("#courseCount");
const clearFilters = document.querySelector("#clearFilters");
const emptyState = document.querySelector("#emptyState");
const savedList = document.querySelector("#savedList");
const compareTray = document.querySelector("#compareTray");
const compareCount = document.querySelector("#compareCount");
const openCompare = document.querySelector("#openCompare");
const dialog = document.querySelector("#courseDialog");
const dialogContent = document.querySelector("#dialogContent");
const closeDialog = document.querySelector("#closeDialog");

let savedCourses = JSON.parse(localStorage.getItem("savedCourses") || "[]");
let compareCourses = [];

function saveState() {
  localStorage.setItem("savedCourses", JSON.stringify(savedCourses));
}

function populateFilters() {
  const categories = [...new Set(courses.map((course) => course.category))].sort();
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
  courseCount.textContent = courses.length;
}

function getFilteredCourses() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const price = priceFilter.value;
  const level = levelFilter.value;

  const filtered = courses.filter((course) => {
    const searchableText = `${course.title} ${course.provider} ${course.platform} ${course.category} ${course.summary} ${course.skills.join(" ")}`.toLowerCase();
    return (
      searchableText.includes(query) &&
      (category === "all" || course.category === category) &&
      (price === "all" || course.price === price) &&
      (level === "all" || course.level === level)
    );
  });

  if (sortFilter.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  if (sortFilter.value === "duration") {
    filtered.sort((a, b) => a.duration - b.duration);
  }

  return filtered;
}

function renderCourses() {
  const filtered = getFilteredCourses();
  resultCount.textContent = filtered.length;
  emptyState.hidden = filtered.length > 0;

  grid.innerHTML = filtered.map((course) => {
    const isSaved = savedCourses.includes(course.id);
    const isCompared = compareCourses.includes(course.id);
    return `
      <article class="course-card">
        <div>
          <div class="card-top">
            <span class="course-icon"><i class="${course.icon}"></i></span>
            <button class="icon-button ${isSaved ? "is-active" : ""}" type="button" data-save="${course.id}" aria-label="${isSaved ? "Remove saved course" : "Save course"}">
              <i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>
          </div>
          <h3>${course.title}</h3>
          <p>${course.summary}</p>
          <div class="meta-row">
            <span class="pill ${course.price.toLowerCase()}">${course.price}</span>
            <span class="pill">${course.level}</span>
            <span class="pill"><i class="fa-solid fa-star"></i> ${course.rating}</span>
            <span class="pill">${course.duration}h</span>
          </div>
          <div class="tag-row">
            <span class="tag">${course.provider}</span>
            <span class="tag">/ ${course.platform}</span>
          </div>
        </div>
        <div class="card-actions">
          <a class="card-button" href="${course.url}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open course</a>
          <button class="card-button outline-button" type="button" data-details="${course.id}"><i class="fa-solid fa-circle-info"></i> Details</button>
          <button class="card-button outline-button" type="button" data-compare="${course.id}"><i class="fa-solid fa-scale-balanced"></i> ${isCompared ? "Remove" : "Compare"}</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderSaved() {
  const saved = courses.filter((course) => savedCourses.includes(course.id));

  if (!saved.length) {
    savedList.innerHTML = `<p class="empty-state">No saved courses yet. Tap the heart icon on any course to build your shortlist.</p>`;
    return;
  }

  savedList.innerHTML = saved.map((course) => `
    <article class="saved-card">
      <div>
        <h3>${course.title}</h3>
        <p>${course.category} / ${course.platform} / ${course.price}</p>
      </div>
      <a class="secondary-action small" href="${course.url}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open</a>
    </article>
  `).join("");
}

function renderRoadmaps() {
  document.querySelector("#roadmapGrid").innerHTML = roadmaps.map((roadmap) => `
    <article class="roadmap-card">
      <h3>${roadmap.title}</h3>
      <p>${roadmap.summary}</p>
      <ol>
        ${roadmap.steps.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    </article>
  `).join("");
}

function renderProjects() {
  document.querySelector("#projectGrid").innerHTML = projects.map((project) => `
    <article class="project-card">
      <span class="pill certificate">${project.category}</span>
      <h3>${project.title}</h3>
      <ul>
        ${project.ideas.map((idea) => `<li>${idea}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function toggleSaved(id) {
  savedCourses = savedCourses.includes(id)
    ? savedCourses.filter((courseId) => courseId !== id)
    : [...savedCourses, id];
  saveState();
  renderCourses();
  renderSaved();
}

function toggleCompare(id) {
  if (compareCourses.includes(id)) {
    compareCourses = compareCourses.filter((courseId) => courseId !== id);
  } else if (compareCourses.length < 3) {
    compareCourses = [...compareCourses, id];
  } else {
    alert("You can compare up to 3 courses at a time.");
  }

  compareTray.hidden = compareCourses.length === 0;
  compareCount.textContent = `${compareCourses.length} selected`;
  renderCourses();
}

function showDetails(id) {
  const course = courses.find((item) => item.id === id);
  dialogContent.innerHTML = `
    <div class="dialog-body">
      <span class="pill ${course.price.toLowerCase()}">${course.price}</span>
      <h2>${course.title}</h2>
      <p>${course.summary}</p>
      <div class="dialog-grid">
        <div class="dialog-stat"><strong>Provider</strong><span>${course.provider}</span></div>
        <div class="dialog-stat"><strong>Platform</strong><span>${course.platform}</span></div>
        <div class="dialog-stat"><strong>Level</strong><span>${course.level}</span></div>
        <div class="dialog-stat"><strong>Estimated time</strong><span>${course.duration} hours</span></div>
      </div>
      <div class="tag-row">
        ${course.skills.map((skill) => `<span class="pill">${skill}</span>`).join("")}
      </div>
      <div class="hero-actions">
        <a class="primary-action" href="${course.url}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open real course link</a>
        <button class="secondary-action" type="button" data-save="${course.id}"><i class="fa-regular fa-heart"></i> Save course</button>
      </div>
    </div>
  `;
  dialog.showModal();
}

function showCompare() {
  const selected = courses.filter((course) => compareCourses.includes(course.id));
  dialogContent.innerHTML = `
    <div class="dialog-body">
      <h2>Course comparison</h2>
      <p>Compare level, price, platform, duration, and main skills before choosing where to start.</p>
      <div class="dialog-grid">
        ${selected.map((course) => `
          <div class="dialog-stat">
            <strong>${course.title}</strong>
            <span>${course.price} / ${course.level} / ${course.duration}h</span>
            <p>${course.skills.join(", ")}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  dialog.showModal();
}

function resetFilters() {
  searchInput.value = "";
  categoryFilter.value = "all";
  priceFilter.value = "all";
  levelFilter.value = "all";
  sortFilter.value = "recommended";
  renderCourses();
}

grid.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  const detailsButton = event.target.closest("[data-details]");
  const compareButton = event.target.closest("[data-compare]");

  if (saveButton) toggleSaved(saveButton.dataset.save);
  if (detailsButton) showDetails(detailsButton.dataset.details);
  if (compareButton) toggleCompare(compareButton.dataset.compare);
});

dialogContent.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) toggleSaved(saveButton.dataset.save);
});

[searchInput, categoryFilter, priceFilter, levelFilter, sortFilter].forEach((control) => {
  control.addEventListener("input", renderCourses);
});

clearFilters.addEventListener("click", resetFilters);
openCompare.addEventListener("click", showCompare);
closeDialog.addEventListener("click", () => dialog.close());

populateFilters();
renderCourses();
renderSaved();
renderRoadmaps();
renderProjects();
