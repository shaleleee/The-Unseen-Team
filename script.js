
/* ==========================================
   EXPLORER PASSPORT — THE UNSEEN TEAM
   ========================================== */


/* ---------- LANGUAGE SYSTEM ---------- */

let currentLanguage = localStorage.getItem("yen-language") || "id";

const translations = {
  id: {
    workspace: "RUANG EKSPLORASI",
    home: "Beranda",
    aboutYEN: "Tentang YEN",
    missionList: "Daftar Misi",
    missionDetail: "Detail Misi",
    sidebarQuote: "Setiap orang punya potensi. Tugas kita adalah menemukan cara terbaik untuk mengembangkannya.",
    welcomeTag: "SELAMAT DATANG, EXPLORER!",
    heroTitle: "Temukan potensi dalam setiap kolaborasi.",
    heroDesc: "Belajar memahami dinamika tim, mengambil keputusan, dan menemukan bahwa setiap peran memiliki arti.",
    exploreMissions: "Jelajahi Misi",
    yourProgress: "PERKEMBANGANMU",
    keepGrowing: "Terus berkembang, satu langkah setiap waktu.",
    totalXP: "Total XP",
    experiencePoints: "Poin pengalaman",
    completedMissions: "Misi Selesai",
    allTime: "Sepanjang perjalanan",
    currentRank: "Peringkat Saat Ini",
    yourJourney: "Perjalananmu",
    dailyChallenge: "TANTANGAN HARIAN",
    readyForToday: "Siap untuk tantangan hari ini?",
    dailyChallengeDesc: "Selesaikan tiga misi dan latih kemampuan mengambil keputusan.",
    todaysProgress: "Progres Hari Ini",
    viewMissions: "Lihat Misi",
    homeQuote: "Kolaborasi bukan tentang menjadi yang paling hebat, melainkan tentang membuat setiap orang berarti.",
    aboutMovement: "TENTANG GERAKAN INI",
    meetYEN: "Meet YEN",
    yenDesc: "YEN adalah ruang eksplorasi untuk memahami cara orang bekerja sama, menyelesaikan tantangan, dan berkembang melalui pengalaman.",
    yenMeaningLabel: "THE IDEA BEHIND YEN",
    yenMeaningTitle: "Bukan sekadar membagi tugas. Ini tentang memahami manusia.",
    yenValue1Title: "Understand",
    yenValue1Desc: "Memahami karakter, kekuatan, dan kebutuhan setiap anggota tim.",
    yenValue2Title: "Connect",
    yenValue2Desc: "Membangun komunikasi dan hubungan yang membuat kolaborasi berjalan.",
    yenValue3Title: "Grow",
    yenValue3Desc: "Belajar dari keputusan, tantangan, dan pengalaman bersama.",
    yenQuote: "Tim yang baik bukan tim yang anggotanya sama, tetapi tim yang tahu bagaimana perbedaan dapat saling melengkapi.",
    yourDailyAdventure: "PETUALANGAN HARIANMU",
    dailyMissions: "Daftar Misi",
    missionIntro: "Selesaikan tantangan hari ini untuk mengembangkan kemampuanmu.",
    todaysExpedition: "EKSPEDISI HARI INI",
    allCompleted: "Semua misi selesai!",
    doneTitle: "Petualangan hari ini berhasil diselesaikan.",
    seeTomorrow: "Sampai jumpa besok untuk misi berikutnya!",
    doneDesc: "Kamu sudah menyelesaikan seluruh tantangan hari ini. Beristirahatlah dan bersiap untuk pengalaman baru.",
    dailyProgress: "Progres Harian",
    tomorrowNote: "Misi berikutnya akan tersedia besok.",
    missionWorkspace: "RUANG SIMULASI",
    missionDetailTitle: "Detail Misi",
    missionDetailIntro: "Uji kemampuanmu dalam menghadapi situasi yang membutuhkan pertimbangan.",
    chooseMission: "Pilih Tantangan",
    selectMission: "Pilih salah satu misi",
    selectMissionDesc: "Setiap keputusan memiliki konsekuensi. Temukan pilihan yang paling efektif.",
    teamLabEyebrow: "TEAMWORK SIMULATION",
    teamExercise: "Latihan Kolaborasi",
    teamLabIntro: "Tidak ada satu anggota yang bisa mengerjakan semuanya.",
    buildYourTeam: "Bangun Tim Terbaikmu",
    teamLabDesc: "Tempatkan setiap anggota pada peran yang paling sesuai dengan kemampuan dan situasinya.",
    teamMembersTitle: "Kenali Anggota Tim",
    teamRolesTitle: "Bagikan Peran",
    teamRoleHint: "Setiap anggota hanya dapat menempati satu peran. Pertimbangkan kemampuan dan ketersediaan mereka.",
    newScenario: "Skenario Baru",
    evaluateTeam: "Evaluasi Tim",
    optimalStructure: "Optimal Structure",
    personalRecord: "CATATAN PERJALANAN",
    passportIntro: "Semua pencapaian dan pengalamanmu tersimpan di sini.",
    yourHistory: "RIWAYATMU",
    missionJournal: "Jurnal Perjalanan",
    growthJourney: "Setiap pengalaman adalah bagian dari perkembanganmu.",
    rankIntro: "Terus berkembang dan buka peringkat berikutnya.",
    currentStanding: "PERINGKAT SAAT INI",
    rankMilestones: "TAHAPAN PERINGKAT",
    yourPath: "Perjalanan Peringkat",
    footerText: "Made for curious minds. © Explorer Passport — YEN",
    available: "Tersedia",
    limited: "Waktu terbatas",
    chooseMember: "Pilih anggota",
    submitAnswer: "Kirim Jawaban",
    back: "Kembali",
    selectFirst: "Pilih jawaban terlebih dahulu.",
    correctTitle: "✓ Keputusan paling efektif!",
    incorrectTitle: "Belum menjadi pilihan paling efektif.",
    alreadyDone: "Misi ini sudah kamu selesaikan.",
    completed: "✓ Selesai",
    startMission: "Mulai Misi",
    completeFirst: "Selesaikan tiga evaluasi terlebih dahulu.",
    allRoles: "Pastikan semua peran sudah memiliki anggota.",
    oneRole: "Setiap anggota hanya dapat mengisi satu peran.",
    newRoundToast: "Skenario baru berhasil dibuat!",
    optimalToast: "Rekomendasi sudah diisi. Tekan Evaluasi Tim untuk melihat hasilnya.",
    evaluateAgain: "Kamu dapat mengubah pembagian peran dan mengevaluasi kembali.",
    noHistory: "Belum ada riwayat. Selesaikan misi pertamamu!",
    nextRank: "lagi menuju",
    highestRank: "Kamu telah mencapai peringkat tertinggi!",
    noXP: "Misi ini tidak memberikan XP karena jawaban belum tepat.",
    retryHint: "Pelajari penjelasan di atas untuk memahami konsekuensinya.",
    matched: "Sesuai",
    mismatch: "Kurang sesuai",
    scoreTitle: "Analisis Tim",
    scoreHigh: "Pembagian peranmu sudah sangat sesuai. Kamu mempertimbangkan kemampuan anggota dan kebutuhan tim.",
    scoreMedium: "Tim sudah memiliki dasar yang cukup baik, tetapi masih ada penempatan yang dapat diperbaiki.",
    scoreLow: "Tim masih memiliki beberapa ketidaksesuaian. Perhatikan kemampuan dan ketersediaan setiap anggota.",
    availabilityNote: "Perhatikan juga ketersediaan anggota. Kemampuan yang tepat belum tentu berarti anggota tersebut dapat mengerjakan tugas saat ini.",
    optimalNote: "Rekomendasi sudah diisi. Periksa kembali apakah pembagian tersebut sesuai dengan situasi tim.",
    roleAnalysis: "Rincian Penempatan Peran",
    evaluationCount: "Jumlah evaluasi",
    noTeamHistory: "Evaluasi Team Lab belum menjadi bagian dari riwayat XP."
  },

  en: {
    workspace: "YOUR LEARNING SPACE",
    home: "Home",
    aboutYEN: "About YEN",
    missionList: "Mission List",
    missionDetail: "Mission Details",
    sidebarQuote: "Everyone has potential. Our task is to discover the best way to develop it.",
    welcomeTag: "WELCOME, EXPLORER!",
    heroTitle: "Discover the potential in every collaboration.",
    heroDesc: "Learn to understand team dynamics, make decisions, and discover why every role matters.",
    exploreMissions: "Explore Missions",
    yourProgress: "YOUR PROGRESS",
    keepGrowing: "Keep growing, one step at a time.",
    totalXP: "Total XP",
    experiencePoints: "Experience points",
    completedMissions: "Missions Completed",
    allTime: "Throughout your journey",
    currentRank: "Current Rank",
    yourJourney: "Your journey",
    dailyChallenge: "DAILY CHALLENGE",
    readyForToday: "Ready for today's challenge?",
    dailyChallengeDesc: "Complete three missions and practice making effective decisions.",
    todaysProgress: "Today's Progress",
    viewMissions: "View Missions",
    homeQuote: "Collaboration is not about being the greatest. It is about making everyone matter.",
    aboutMovement: "ABOUT THE MOVEMENT",
    meetYEN: "Meet YEN",
    yenDesc: "YEN is a space to explore how people work together, solve challenges, and grow through experience.",
    yenMeaningLabel: "THE IDEA BEHIND YEN",
    yenMeaningTitle: "It is not just about assigning tasks. It is about understanding people.",
    yenValue1Title: "Understand",
    yenValue1Desc: "Understand the character, strengths, and needs of every team member.",
    yenValue2Title: "Connect",
    yenValue2Desc: "Build communication and relationships that make collaboration work.",
    yenValue3Title: "Grow",
    yenValue3Desc: "Learn from decisions, challenges, and shared experiences.",
    yenQuote: "A great team is not one where everyone is the same, but one where differences complement each other.",
    yourDailyAdventure: "YOUR DAILY ADVENTURE",
    dailyMissions: "Mission List",
    missionIntro: "Complete today's challenges to develop your skills.",
    todaysExpedition: "TODAY'S EXPEDITION",
    allCompleted: "All missions completed!",
    doneTitle: "Today's adventure is complete.",
    seeTomorrow: "See you tomorrow for another mission!",
    doneDesc: "You have completed all of today's challenges. Take a break and get ready for a new experience.",
    dailyProgress: "Daily Progress",
    tomorrowNote: "Your next missions will be available tomorrow.",
    missionWorkspace: "SIMULATION SPACE",
    missionDetailTitle: "Mission Details",
    missionDetailIntro: "Test your ability to handle situations that require careful consideration.",
    chooseMission: "Choose a Challenge",
    selectMission: "Select a mission",
    selectMissionDesc: "Every decision has consequences. Find the most effective choice.",
    teamLabEyebrow: "TEAMWORK SIMULATION",
    teamExercise: "Collaboration Exercise",
    teamLabIntro: "No single member can do everything.",
    buildYourTeam: "Build Your Best Team",
    teamLabDesc: "Assign each member to the role that best matches their skills and situation.",
    teamMembersTitle: "Meet the Team Members",
    teamRolesTitle: "Assign the Roles",
    teamRoleHint: "Each member can only take one role. Consider their skills and availability.",
    newScenario: "New Scenario",
    evaluateTeam: "Evaluate Team",
    optimalStructure: "Optimal Structure",
    personalRecord: "PERSONAL RECORD",
    passportIntro: "All your achievements and experiences are saved here.",
    yourHistory: "YOUR HISTORY",
    missionJournal: "Journey Journal",
    growthJourney: "Every experience is part of your growth.",
    rankIntro: "Keep growing and unlock your next rank.",
    currentStanding: "CURRENT RANK",
    rankMilestones: "RANK MILESTONES",
    yourPath: "Your Rank Journey",
    footerText: "Made for curious minds. © Explorer Passport — YEN",
    available: "Available",
    limited: "Limited availability",
    chooseMember: "Choose a member",
    submitAnswer: "Submit Answer",
    back: "Back",
    selectFirst: "Please select an answer first.",
    correctTitle: "✓ Most effective decision!",
    incorrectTitle: "This was not the most effective choice.",
    alreadyDone: "You have already completed this mission.",
    completed: "✓ Completed",
    startMission: "Start Mission",
    completeFirst: "Complete three evaluations first.",
    allRoles: "Make sure every role has an assigned member.",
    oneRole: "Each member can only fill one role.",
    newRoundToast: "A new scenario has been generated!",
    optimalToast: "Suggestions filled in. Press Evaluate Team to see the result.",
    evaluateAgain: "You can adjust the assignments and evaluate again.",
    noHistory: "No history yet. Complete your first mission!",
    nextRank: "more XP until",
    highestRank: "You have reached the highest rank!",
    noXP: "This mission does not award XP because the answer was incorrect.",
    retryHint: "Review the explanation above to understand the consequences.",
    matched: "Matched",
    mismatch: "Mismatch",
    scoreTitle: "Team Analysis",
    scoreHigh: "Your role allocation is highly suitable. You considered both member abilities and team needs.",
    scoreMedium: "Your team has a reasonable foundation, but some assignments could be improved.",
    scoreLow: "There are still several mismatches. Consider each member's skills and availability.",
    availabilityNote: "Also consider availability. Having the right skills does not necessarily mean a member can take on the task right now.",
    optimalNote: "Suggestions have been filled in. Check whether the assignments fit the team's situation.",
    roleAnalysis: "Role Assignment Details",
    evaluationCount: "Evaluations",
    noTeamHistory: "Team Lab evaluations do not currently award XP."
  }
};

function t(key) {
  return translations[currentLanguage][key] || key;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) {
      element.textContent = t(key);
    }
  });

  const languageButton = document.getElementById("languageToggle");
  if (languageButton) {
    languageButton.textContent = currentLanguage === "id" ? "EN" : "ID";
  }

  renderMissions();
  renderDetailOptions();
  renderSelectedMission();
  renderTeamLab();
  updateDashboard();
  updatePassport();
  updateRank();
  updateDate();
}

document.getElementById("languageToggle").addEventListener("click", () => {
  currentLanguage = currentLanguage === "id" ? "en" : "id";
  localStorage.setItem("yen-language", currentLanguage);
  applyLanguage();
});


/* ---------- THEME SYSTEM ---------- */

const themeButton = document.getElementById("themeToggle");

if (localStorage.getItem("yen-theme") === "dark") {
  document.body.classList.add("dark-mode");
}

function updateThemeButton() {
  themeButton.textContent = document.body.classList.contains("dark-mode")
    ? (currentLanguage === "id" ? "☀️ Terang" : "☀️ Light")
    : (currentLanguage === "id" ? "🌙 Gelap" : "🌙 Dark");
}

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  localStorage.setItem(
    "yen-theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );

  updateThemeButton();
});


/* ---------- NAVIGATION ---------- */

const pageHeadings = {
  home: { id: "Beranda", en: "Home" },
  yen: { id: "Tentang YEN", en: "About YEN" },
  missions: { id: "Daftar Misi", en: "Mission List" },
  details: { id: "Detail Misi", en: "Mission Details" },
  teamlab: { id: "Team Lab", en: "Team Lab" },
  passport: { id: "My Passport", en: "My Passport" },
  rank: { id: "My Rank", en: "My Rank" }
};

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.remove("active");
  });

  const target = document.getElementById("page-" + pageName);
  const navButton = document.querySelector(
    `.nav-item[data-page="${pageName}"]`
  );

  if (target) target.classList.add("active");
  if (navButton) navButton.classList.add("active");

  const heading = document.getElementById("pageHeading");
  if (heading && pageHeadings[pageName]) {
    heading.textContent = pageHeadings[pageName][currentLanguage];
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-goto]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.goto);
  });
});


/* ---------- DATE ---------- */

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function updateDate() {
  const today = new Date();

  const dateText = today.toLocaleDateString(
    currentLanguage === "id" ? "id-ID" : "en-US",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  );

  document.getElementById("todayDate")?.replaceChildren(
    document.createTextNode(dateText)
  );

  document.getElementById("missionDate").textContent = dateText;
}


/* ---------- STORAGE ---------- */

let savedData;

try {
  savedData = JSON.parse(localStorage.getItem("yen-progress") || "{}");
} catch {
  savedData = {};
}

savedData.xp = Number(savedData.xp) || 0;
savedData.completed = Number(savedData.completed) || 0;
savedData.history = Array.isArray(savedData.history) ? savedData.history : [];
savedData.daily = savedData.daily || {};

const todayKey = getTodayKey();

if (savedData.daily.date !== todayKey) {
  savedData.daily = {
    date: todayKey,
    completed: [],
    missions: []
  };
}

if (!Array.isArray(savedData.daily.completed)) {
  savedData.daily.completed = [];
}

function saveData() {
  localStorage.setItem("yen-progress", JSON.stringify(savedData));
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimeout);

  window.toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}


/* ---------- RANK SYSTEM ---------- */

const ranks = [
  { name: "New Explorer", min: 0, max: 500 },
  { name: "Curious Explorer", min: 501, max: 1000 },
  { name: "Active Contributor", min: 1001, max: 1500 },
  { name: "Team Builder", min: 1501, max: 2500 },
  { name: "Strategic Thinker", min: 2501, max: 4000 },
  { name: "Impact Maker", min: 4001, max: 6000 },
  { name: "Legendary Explorer", min: 6001, max: Infinity }
];

const translatedRanks = {
  "New Explorer": "Penjelajah Baru",
  "Curious Explorer": "Penjelajah Penasaran",
  "Active Contributor": "Kontributor Aktif",
  "Team Builder": "Pembangun Tim",
  "Strategic Thinker": "Pemikir Strategis",
  "Impact Maker": "Pembawa Dampak",
  "Legendary Explorer": "Penjelajah Legendaris"
};

function getCurrentRank() {
  return [...ranks].reverse().find(rank => savedData.xp >= rank.min);
}

function getNextRank() {
  return ranks.find(rank => savedData.xp < rank.min);
}

function getRankName() {
  const rank = getCurrentRank();

  return currentLanguage === "id"
    ? translatedRanks[rank.name]
    : rank.name;
}

function updateRank() {
  const rank = getCurrentRank();
  const next = getNextRank();

  document.getElementById("rankCurrent").textContent = getRankName();
  document.getElementById("rankXP").textContent = savedData.xp + " XP";

  if (next) {
    const progress =
      ((savedData.xp - rank.min) / (next.min - rank.min)) * 100;

    document.getElementById("rankProgress").style.width =
      Math.max(0, Math.min(progress, 100)) + "%";

    document.getElementById("rankNextText").textContent =
      currentLanguage === "id"
        ? `${next.min - savedData.xp} XP lagi menuju ${next.name}`
        : `${next.min - savedData.xp} ${t("nextRank")} ${next.name}`;
  } else {
    document.getElementById("rankProgress").style.width = "100%";
    document.getElementById("rankNextText").textContent = t("highestRank");
  }

  document.getElementById("rankList").innerHTML = ranks.map(item => {
    const active = item.name === rank.name;
    const label = currentLanguage === "id"
      ? translatedRanks[item.name]
      : item.name;

    const range = item.max === Infinity
      ? "6,001+ XP"
      : `${item.min.toLocaleString()} – ${item.max.toLocaleString()} XP`;

    return `
      <div class="rank-item ${active ? "current" : ""}">
        <strong>${label}</strong>
        <small>${range}</small>
      </div>
    `;
  }).join("");
}


/* ---------- DASHBOARD ---------- */

function updateDashboard() {
  document.getElementById("homeXP").textContent = savedData.xp + " XP";
  document.getElementById("homeCompleted").textContent = savedData.completed;
  document.getElementById("homeRank").textContent = getRankName();

  const completedToday = savedData.daily.completed.length;
  const percentage = Math.min((completedToday / 3) * 100, 100);

  document.getElementById("homeMissionProgress").textContent =
    `${completedToday}/3`;

  document.getElementById("homeProgressBar").style.width =
    percentage + "%";

  document.getElementById("passportRank").textContent = getRankName();
  document.getElementById("passportXP").textContent = savedData.xp + " XP";

  updateRank();
  updatePassport();
}


/* ==========================================
   DAILY MISSION BANK
   ========================================== */

const missionBank = [
  {
    id: "m1",
    icon: "🧩",
    title: {
      id: "Prioritas yang Bertabrakan",
      en: "Conflicting Priorities"
    },
    description: {
      id: "Dua pekerjaan penting harus diselesaikan dalam waktu yang sama.",
      en: "Two important tasks must be completed at the same time."
    },
    question: {
      id: "Tim kamu harus mengumpulkan laporan besok pagi. Namun, data dari satu anggota belum lengkap, sementara anggota lain sudah siap menyusun desain akhir. Apa langkah paling efektif?",
      en: "Your team must submit a report tomorrow morning. One member's data is incomplete, while another is ready to create the final design. What is the most effective move?"
    },
    options: [
      {
        id: "a",
        text: {
          id: "Meminta semua anggota menunggu sampai seluruh data terkumpul agar hasil akhir dibuat sekaligus.",
          en: "Ask everyone to wait until all data is collected so the final work can be made at once."
        },
        feedback: {
          id: "Menunggu memang menjaga konsistensi, tetapi waktu yang tersedia menjadi tidak dimanfaatkan. Anggota yang siap sebenarnya bisa mulai mengerjakan bagian yang tidak bergantung pada data tersebut.",
          en: "Waiting maintains consistency, but it wastes available time. The ready member could already work on parts that do not depend on the missing data."
        }
      },
      {
        id: "b",
        text: {
          id: "Meminta anggota yang datanya belum lengkap menyelesaikannya, sementara anggota lain mulai mengerjakan bagian desain yang sudah pasti.",
          en: "Ask the member with incomplete data to finish it while another member starts the design sections that are already certain."
        },
        feedback: {
          id: "Pilihan paling efektif. Pekerjaan dibagi berdasarkan ketergantungan tugas sehingga tidak ada waktu yang terbuang dan risiko revisi tetap terkendali.",
          en: "The most effective choice. Work is divided according to task dependencies, reducing wasted time while keeping revision risks under control."
        }
      },
      {
        id: "c",
        text: {
          id: "Meminta anggota yang siap mengambil alih pengumpulan data agar semuanya selesai lebih cepat.",
          en: "Ask the ready member to take over data collection so everything gets finished faster."
        },
        feedback: {
          id: "Terlihat cepat, tetapi memindahkan tugas tanpa mengetahui konteksnya dapat menimbulkan kesalahan. Pembagian kerja sebaiknya mempertimbangkan keahlian dan informasi yang sudah dimiliki.",
          en: "It seems faster, but transferring a task without context may create mistakes. Task allocation should consider each member's knowledge and expertise."
        }
      },
      {
        id: "d",
        text: {
          id: "Menyelesaikan desain terlebih dahulu menggunakan perkiraan, lalu mengganti datanya ketika sudah tersedia.",
          en: "Finish the design using estimates first, then replace the data when it becomes available."
        },
        feedback: {
          id: "Cara ini dapat menimbulkan pekerjaan ulang, terutama jika data yang datang mengubah struktur desain. Lebih baik mulai dari bagian yang tidak bergantung pada data tersebut.",
          en: "This may create rework, especially if the incoming data changes the design structure. It is better to begin with sections that do not depend on it."
        }
      }
    ],
    answer: "b",
    xp: 50
  },

  {
    id: "m2",
    icon: "💬",
    title: {
      id: "Ketika Pendapat Berbeda",
      en: "When Opinions Differ"
    },
    description: {
      id: "Menghadapi perbedaan pendapat tanpa menghambat kerja tim.",
      en: "Handle disagreements without slowing the team down."
    },
    question: {
      id: "Dalam rapat, dua anggota memiliki ide yang sama-sama menarik. Waktu diskusi tinggal sedikit dan tim harus segera menentukan arah. Apa yang sebaiknya dilakukan?",
      en: "During a meeting, two members have equally interesting ideas. Discussion time is limited, and the team needs a direction. What should you do?"
    },
    options: [
      {
        id: "a",
        text: {
          id: "Menggabungkan kedua ide agar tidak ada anggota yang merasa pendapatnya diabaikan.",
          en: "Combine both ideas so neither member feels ignored."
        },
        feedback: {
          id: "Menggabungkan ide terdengar inklusif, tetapi belum tentu keduanya cocok. Hasilnya bisa menjadi terlalu kompleks dan sulit dilaksanakan.",
          en: "Combining ideas sounds inclusive, but they may not be compatible. The result could become too complex to execute."
        }
      },
      {
        id: "b",
        text: {
          id: "Memilih ide anggota yang paling berpengalaman karena kemungkinan besar lebih aman.",
          en: "Choose the more experienced member's idea because it is likely safer."
        },
        feedback: {
          id: "Pengalaman penting, tetapi bukan satu-satunya ukuran. Keputusan seharusnya mempertimbangkan tujuan dan kebutuhan proyek, bukan hanya senioritas.",
          en: "Experience matters, but it is not the only measure. Decisions should consider project goals and needs, not just seniority."
        }
      },
      {
        id: "c",
        text: {
          id: "Membandingkan kedua ide berdasarkan tujuan, waktu, dan sumber daya, lalu memilih yang paling sesuai.",
          en: "Compare both ideas based on goals, time, and resources, then choose the most suitable one."
        },
        feedback: {
          id: "Tepat. Keputusan didasarkan pada kriteria yang relevan, bukan siapa yang mengusulkan ide. Tim juga memiliki alasan yang jelas untuk menjalankan keputusan tersebut.",
          en: "Correct. The decision is based on relevant criteria, not on who proposed the idea. The team also has a clear reason for moving forward."
        }
      },
      {
        id: "d",
        text: {
          id: "Mengadakan pemungutan suara agar keputusan dapat ditentukan oleh mayoritas anggota.",
          en: "Hold a vote so the majority can decide."
        },
        feedback: {
          id: "Voting efisien untuk beberapa keputusan, tetapi mayoritas belum tentu memahami konsekuensi setiap ide. Kriteria yang jelas lebih penting sebelum menentukan pilihan.",
          en: "Voting is efficient for some decisions, but the majority may not understand each idea's consequences. Clear criteria matter first."
        }
      }
    ],
    answer: "c",
    xp: 50
  },

  {
    id: "m3",
    icon: "🧭",
    title: {
      id: "Perubahan di Tengah Jalan",
      en: "A Midway Change"
    },
    description: {
      id: "Menyesuaikan strategi ketika kondisi tim berubah.",
      en: "Adjust your strategy when team conditions change."
    },
    question: {
      id: "Seorang anggota yang bertanggung jawab atas presentasi mendadak tidak dapat hadir. Presentasi harus tetap berjalan dan anggota lain memiliki tugas masing-masing. Apa keputusan terbaik?",
      en: "A member responsible for the presentation suddenly becomes unavailable. The presentation must still happen, and everyone else already has their own tasks. What is the best decision?"
    },
    options: [
      {
        id: "a",
        text: {
          id: "Membagi seluruh materi presentasi kepada semua anggota agar tanggung jawab terasa adil.",
          en: "Divide the entire presentation among all members so responsibility feels fair."
        },
        feedback: {
          id: "Pembagian merata belum tentu efisien. Semua anggota perlu mempelajari bagian baru, padahal waktu persiapan terbatas.",
          en: "Equal division is not always efficient. Everyone would need to learn new material despite limited preparation time."
        }
      },
      {
        id: "b",
        text: {
          id: "Meminta anggota yang paling memahami materi mengambil alih presentasi, lalu menyesuaikan tugas anggota lain seperlunya.",
          en: "Ask the member who understands the material best to take over, then adjust other tasks only as needed."
        },
        feedback: {
          id: "Tepat. Pengetahuan yang sudah dimiliki anggota dimanfaatkan, sementara perubahan tugas dibuat seminimal mungkin agar pekerjaan lain tetap berjalan.",
          en: "Correct. Existing knowledge is used, while task changes are kept minimal so other work can continue."
        }
      },
      {
        id: "c",
        text: {
          id: "Mengurangi jumlah materi presentasi supaya anggota yang tersedia dapat mempersiapkannya tanpa mengubah pembagian tugas.",
          en: "Reduce the presentation content so available members can prepare without changing task assignments."
        },
        feedback: {
          id: "Mengurangi materi mungkin membantu, tetapi dapat menghilangkan informasi penting. Pertimbangkan dahulu siapa yang paling siap mengambil alih.",
          en: "Reducing content may help, but it could remove important information. First consider who is best prepared to take over."
        }
      },
      {
        id: "d",
        text: {
          id: "Meminta anggota yang paling santai mengambil alih agar anggota lain tidak perlu mengubah pekerjaannya.",
          en: "Ask the member with the lightest workload to take over so others do not need to change their tasks."
        },
        feedback: {
          id: "Beban kerja memang perlu dipertimbangkan, tetapi kemampuan memahami materi juga penting. Waktu luang saja tidak menjamin seseorang siap mengambil alih.",
          en: "Workload matters, but understanding the material is also important. Having free time does not guarantee readiness."
        }
      }
    ],
    answer: "b",
    xp: 50
  },

  {
    id: "m4",
    icon: "🔍",
    title: {
      id: "Informasi yang Belum Pasti",
      en: "Uncertain Information"
    },
    description: {
      id: "Menentukan langkah saat informasi belum lengkap.",
      en: "Decide what to do when information is incomplete."
    },
    question: {
      id: "Tim harus mengirimkan hasil survei. Sebagian besar data sudah terkumpul, tetapi ada beberapa jawaban yang belum diverifikasi. Apa langkah paling tepat?",
      en: "Your team must submit survey results. Most data has been collected, but some responses have not been verified. What is the most appropriate step?"
    },
    options: [
      {
        id: "a",
        text: {
          id: "Mengirimkan hasil yang ada dengan catatan bahwa beberapa data masih bersifat sementara.",
          en: "Submit the available results with a note that some data is still preliminary."
        },
        feedback: {
          id: "Transparansi itu penting, tetapi mengirimkan data yang belum diverifikasi tanpa memisahkan statusnya dapat membuat pembaca salah menafsirkan hasil.",
          en: "Transparency matters, but submitting unverified data without clearly separating its status may mislead readers."
        }
      },
      {
        id: "b",
        text: {
          id: "Menghapus seluruh jawaban yang belum pasti dan langsung menyimpulkan hasil dari data lainnya.",
          en: "Remove all uncertain responses and immediately conclude from the remaining data."
        },
        feedback: {
          id: "Menghapus data dapat mengurangi bias, tetapi keputusan itu perlu didasarkan pada kriteria verifikasi yang jelas.",
          en: "Removing data may reduce bias, but that decision should follow clear verification criteria."
        }
      },
      {
        id: "c",
        text: {
          id: "Menunda seluruh laporan sampai setiap jawaban selesai diverifikasi.",
          en: "Delay the entire report until every response has been verified."
        },
        feedback: {
          id: "Menunggu semuanya dapat menjaga kelengkapan, tetapi belum tentu diperlukan. Data yang sudah valid dapat mulai dianalisis sambil verifikasi berlanjut.",
          en: "Waiting may preserve completeness, but it may not be necessary. Valid data can be analyzed while verification continues."
        }
      },
      {
        id: "d",
        text: {
          id: "Memisahkan data terverifikasi dan belum terverifikasi, lalu melanjutkan analisis hanya pada data yang valid.",
          en: "Separate verified and unverified data, then continue analysis using only valid data."
        },
        feedback: {
          id: "Tepat. Tim tetap produktif tanpa mengorbankan keakuratan. Data yang belum terverifikasi tidak diperlakukan seolah-olah sudah pasti.",
          en: "Correct. The team stays productive without sacrificing accuracy. Unverified data is not treated as confirmed."
        }
      }
    ],
    answer: "d",
    xp: 50
  },

  {
    id: "m5",
    icon: "🤝",
    title: {
      id: "Anggota yang Terabaikan",
      en: "The Overlooked Member"
    },
    description: {
      id: "Membangun kolaborasi yang melibatkan seluruh anggota.",
      en: "Build collaboration that involves every member."
    },
    question: {
      id: "Satu anggota jarang berbicara dalam diskusi. Namun, hasil pekerjaannya konsisten dan ia memiliki ide yang belum pernah disampaikan. Apa tindakan paling efektif?",
      en: "One member rarely speaks during discussions. However, their work is consistent and they have ideas they have never shared. What is the most effective action?"
    },
    options: [
      {
        id: "a",
        text: {
          id: "Memberinya waktu khusus untuk menyampaikan ide melalui cara komunikasi yang lebih nyaman baginya.",
          en: "Give them dedicated time to share ideas through a communication method they feel comfortable with."
        },
        feedback: {
          id: "Tepat. Tim tidak memaksakan satu gaya komunikasi. Kesempatan berkontribusi tetap terbuka dengan cara yang sesuai bagi anggota tersebut.",
          en: "Correct. The team does not impose a single communication style. Contribution remains accessible in a way that suits the member."
        }
      },
      {
        id: "b",
        text: {
          id: "Memintanya berbicara lebih sering agar terbiasa menyampaikan pendapat di depan tim.",
          en: "Ask them to speak more often so they get used to sharing opinions in front of the team."
        },
        feedback: {
          id: "Latihan berbicara bisa bermanfaat, tetapi memaksa perubahan tanpa memahami hambatannya dapat membuat anggota semakin tidak nyaman.",
          en: "Speaking practice can be useful, but pushing change without understanding the barrier may make the member less comfortable."
        }
      },
      {
        id: "c",
        text: {
          id: "Membiarkannya fokus pada tugas individu karena hasil pekerjaannya sudah konsisten.",
          en: "Let them focus on individual tasks because their work is already consistent."
        },
        feedback: {
          id: "Hasil kerja yang konsisten memang berharga, tetapi ide anggota tersebut mungkin berguna bagi seluruh tim. Membiarkannya terus terpisah membuat potensi itu tidak dimanfaatkan.",
          en: "Consistent work is valuable, but their ideas may benefit the whole team. Keeping them separate leaves that potential unused."
        }
      },
      {
        id: "d",
        text: {
          id: "Meminta anggota lain menyampaikan ide atas namanya agar diskusi tetap berjalan cepat.",
          en: "Ask another member to speak on their behalf so the discussion moves faster."
        },
        feedback: {
          id: "Cara ini cepat, tetapi berisiko mengubah maksud ide dan menghilangkan kesempatan anggota untuk menyampaikan pemikirannya sendiri.",
          en: "This is quick, but it risks changing the idea and removes the member's chance to express their own thinking."
        }
      }
    ],
    answer: "a",
    xp: 50
  },

  {
    id: "m6",
    icon: "📌",
    title: {
      id: "Target yang Tidak Realistis",
      en: "An Unrealistic Target"
    },
    description: {
      id: "Menentukan prioritas ketika waktu dan sumber daya terbatas.",
      en: "Set priorities when time and resources are limited."
    },
    question: {
      id: "Tim memiliki tiga hari untuk menyelesaikan proyek. Ada lima fitur yang diinginkan, tetapi hanya tiga yang benar-benar dibutuhkan agar proyek dapat digunakan. Apa keputusan terbaik?",
      en: "Your team has three days to finish a project. Five features are desired, but only three are essential for the project to work. What is the best decision?"
    },
    options: [
      {
        id: "a",
        text: {
          id: "Mencoba menyelesaikan kelima fitur dengan membagi waktu pengerjaan secara merata.",
          en: "Try to complete all five features by dividing the available time equally."
        },
        feedback: {
          id: "Pembagian merata terlihat adil, tetapi semua fitur bisa berakhir setengah jadi. Kebutuhan utama perlu dipastikan terlebih dahulu.",
          en: "Equal division seems fair, but every feature could end up unfinished. Essential needs should come first."
        }
      },
      {
        id: "b",
        text: {
          id: "Mengerjakan tiga fitur utama terlebih dahulu, kemudian menilai sisa waktu sebelum menambahkan fitur lain.",
          en: "Complete the three essential features first, then assess the remaining time before adding others."
        },
        feedback: {
          id: "Tepat. Tim mengamankan fungsi utama proyek terlebih dahulu dan tetap membuka kemungkinan penambahan fitur jika sumber daya mencukupi.",
          en: "Correct. The team secures the project's core functions first while leaving room for extra features if resources allow."
        }
      },
      {
        id: "c",
        text: {
          id: "Menghapus dua fitur yang dianggap paling sulit tanpa mendiskusikannya dengan anggota lain.",
          en: "Remove the two most difficult features without discussing it with the other members."
        },
        feedback: {
          id: "Mengurangi cakupan proyek dapat tepat, tetapi keputusan sepihak berisiko menghilangkan fitur yang ternyata penting bagi pengguna.",
          en: "Reducing scope can be appropriate, but a unilateral decision may remove a feature that users actually need."
        }
      },
      {
        id: "d",
        text: {
          id: "Meminta anggota bekerja lebih lama agar seluruh fitur tetap dapat diselesaikan.",
          en: "Ask members to work longer so every feature can still be completed."
        },
        feedback: {
          id: "Menambah jam kerja tidak selalu meningkatkan kualitas. Risiko kelelahan dan kesalahan justru dapat meningkat.",
          en: "Longer working hours do not always improve quality. Fatigue and mistakes may increase."
        }
      }
    ],
    answer: "b",
    xp: 50
  }
];


/* ---------- DAILY MISSION GENERATION ---------- */

let activeMissions = [];

function shuffleArray(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function generateDailyMissions() {
  if (
    savedData.daily.missions &&
    savedData.daily.missions.length === 3
  ) {
    activeMissions = savedData.daily.missions
      .map(id => missionBank.find(mission => mission.id === id))
      .filter(Boolean);
  }

  if (activeMissions.length !== 3) {
    activeMissions = shuffleArray(missionBank).slice(0, 3);

    savedData.daily.missions = activeMissions.map(mission => mission.id);
    savedData.daily.completed = [];
    saveData();
  }
}


/* ---------- MISSION RENDERING ---------- */

function renderMissions() {
  const missionList = document.getElementById("missionList");
  if (!missionList) return;

  const completedIds = savedData.daily.completed;

  missionList.innerHTML = activeMissions.map(mission => {
    const completed = completedIds.includes(mission.id);

    return `
      <article class="mission-card ${completed ? "completed" : ""}">
        <div class="mission-info">
          <div class="mission-icon">${mission.icon}</div>
          <div>
            <h3>${mission.title[currentLanguage]}</h3>
            <p>${mission.description[currentLanguage]}</p>
            <div class="mission-meta">
              ${completed ? t("completed") : `+${mission.xp} XP`}
            </div>
          </div>
        </div>

        <button
          class="${completed ? "secondary-button" : "primary-button"}"
          data-open-mission="${mission.id}"
          ${completed ? "disabled" : ""}
        >
          ${completed ? t("completed") : t("startMission")}
        </button>
      </article>
    `;
  }).join("");

  updateMissionProgress();
}

function updateMissionProgress() {
  const completed = savedData.daily.completed.length;
  const percentage = (completed / 3) * 100;

  document.getElementById("missionProgressText").textContent =
    `${completed}/3`;

  document.getElementById("missionProgressBar").style.width =
    percentage + "%";

  document.getElementById("allDonePanel").classList.toggle(
    "show",
    completed === 3
  );

  updateDashboard();
}

document.getElementById("missionList").addEventListener("click", event => {
  const button = event.target.closest("[data-open-mission]");
  if (!button) return;

  openMission(button.dataset.openMission);
});


/* ---------- OPEN MISSION ---------- */

let selectedMission = null;
let selectedAnswer = null;
let missionSubmitted = false;

function openMission(id) {
  selectedMission = activeMissions.find(mission => mission.id === id);

  if (!selectedMission) return;

  selectedAnswer = null;
  missionSubmitted = false;

  renderDetailOptions();

  document.getElementById("detailPicker").value = id;

  renderSelectedMission();
  showPage("details");
}

function renderDetailOptions() {
  const picker = document.getElementById("detailPicker");
  if (!picker) return;

  picker.innerHTML = `
    <option value="">${t("selectMission")}</option>
    ${activeMissions.map(mission => `
      <option value="${mission.id}">
        ${mission.title[currentLanguage]}
      </option>
    `).join("")}
  `;

  if (selectedMission) {
    picker.value = selectedMission.id;
  }
}

document.getElementById("detailPicker").addEventListener("change", event => {
  const mission = activeMissions.find(
    item => item.id === event.target.value
  );

  selectedMission = mission || null;
  selectedAnswer = null;
  missionSubmitted = false;

  renderSelectedMission();
});


/* ---------- MISSION DETAIL RENDERING ---------- */

function renderSelectedMission() {
  const panel = document.getElementById("scenarioPanel");
  if (!panel) return;

  if (!selectedMission) {
    panel.innerHTML = `
      <div class="empty-state">
        <div>✧</div>
        <h3>${t("selectMission")}</h3>
        <p>${t("selectMissionDesc")}</p>
      </div>
    `;
    return;
  }

  const completed = savedData.daily.completed.includes(selectedMission.id);

  panel.innerHTML = `
    <div class="scenario-box">
      <div class="eyebrow">
        ${currentLanguage === "id" ? "TANTANGAN KEPUTUSAN" : "DECISION CHALLENGE"}
      </div>

      <h3>${selectedMission.title[currentLanguage]}</h3>
      <p class="scenario-text">${selectedMission.question[currentLanguage]}</p>

      <div class="choice-list">
        ${selectedMission.options.map((option, index) => `
          <button
            class="choice-option"
            data-answer="${option.id}"
            ${completed ? "disabled" : ""}
          >
            <span class="choice-letter">${String.fromCharCode(65 + index)}</span>
            <span>${option.text[currentLanguage]}</span>
          </button>
        `).join("")}
      </div>

      <div class="team-actions">
        <button
          class="primary-button"
          id="submitMissionAnswer"
          ${completed ? "disabled" : ""}
        >
          ${t("submitAnswer")}
        </button>

        <button class="secondary-button" id="backToMissions">
          ${t("back")}
        </button>
      </div>

      <div class="feedback-box" id="missionFeedback"></div>
    </div>
  `;

  if (completed) {
    const feedback = document.getElementById("missionFeedback");
    feedback.classList.add("show", "success");
    feedback.textContent = t("alreadyDone");
  }
}

document.getElementById("scenarioPanel").addEventListener("click", event => {
  const option = event.target.closest("[data-answer]");

  if (option) {
    selectMissionAnswer(option.dataset.answer);
    return;
  }

  if (event.target.id === "submitMissionAnswer") {
    submitMissionAnswer();
  }

  if (event.target.id === "backToMissions") {
    showPage("missions");
  }
});


/* ---------- ANSWER SELECTION ---------- */

function selectMissionAnswer(answer) {
  if (missionSubmitted || !selectedMission) return;

  selectedAnswer = answer;

  document.querySelectorAll(".choice-option").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.answer === answer
    );
  });
}


/* ---------- SUBMIT ANSWER ---------- */

function submitMissionAnswer() {
  if (!selectedMission || !selectedAnswer || missionSubmitted) {
    showToast(t("selectFirst"));
    return;
  }

  missionSubmitted = true;

  const correct = selectedAnswer === selectedMission.answer;

  const chosenOption = selectedMission.options.find(
    option => option.id === selectedAnswer
  );

  const feedback = document.getElementById("missionFeedback");

  document.querySelectorAll(".choice-option").forEach(button => {
    button.disabled = true;

    if (button.dataset.answer === selectedMission.answer) {
      button.classList.add("correct");
    }

    if (button.dataset.answer === selectedAnswer && !correct) {
      button.classList.add("incorrect");
    }
  });

  if (correct) {
    savedData.xp += selectedMission.xp;
    savedData.completed += 1;
    savedData.daily.completed.push(selectedMission.id);

    savedData.history.unshift({
      title: selectedMission.title[currentLanguage],
      date: new Date().toLocaleDateString(
        currentLanguage === "id" ? "id-ID" : "en-US"
      ),
      xp: selectedMission.xp,
      type: "mission"
    });

    feedback.classList.add("success");

    showToast(
      currentLanguage === "id"
        ? `Bagus! +${selectedMission.xp} XP`
        : `Well done! +${selectedMission.xp} XP`
    );
  } else {
    feedback.classList.add("warning");

    showToast(
      currentLanguage === "id"
        ? "Belum tepat. Pelajari konsekuensi pilihanmu!"
        : "Not quite. Review the consequences of your choice!"
    );
  }

  feedback.innerHTML = `
    <strong>${correct ? t("correctTitle") : t("incorrectTitle")}</strong>
    <p>${chosenOption.feedback[currentLanguage]}</p>
    ${
      correct
        ? `<p><strong>+${selectedMission.xp} XP</strong></p>`
        : `<p>${t("retryHint")} ${t("noXP")}</p>`
    }
  `;

  feedback.classList.add("show");

  saveData();
  renderMissions();
  updateDashboard();
}


/* ==========================================
   TEAM LAB
   ========================================== */

const namePool = [
  "Alya", "Nathan", "Clara", "Ethan", "Sofia",
  "Daniel", "Michelle", "Kevin", "Jasmine", "Lucas",
  "Naomi", "Felix", "Celine", "Adrian", "Hannah",
  "Leon", "Amelia", "Ryan", "Isabelle", "Theo",
  "Nadia", "Caleb", "Elena", "Jonathan", "Grace",
  "Darren", "Maya", "Oliver", "Lydia", "Samuel"
];

const roleBank = [
  {
    id: "leader",
    name: { id: "Koordinator", en: "Coordinator" },
    description: {
      id: "Mengatur alur kerja, menjaga fokus, dan memastikan semua anggota memahami tujuan.",
      en: "Organizes workflow, maintains focus, and ensures everyone understands the goal."
    },
    skills: ["planning", "organization"]
  },
  {
    id: "researcher",
    name: { id: "Peneliti", en: "Researcher" },
    description: {
      id: "Mengumpulkan informasi, memeriksa fakta, dan menyusun dasar keputusan.",
      en: "Collects information, checks facts, and provides a basis for decisions."
    },
    skills: ["research", "analysis"]
  },
  {
    id: "designer",
    name: { id: "Desainer", en: "Designer" },
    description: {
      id: "Mengembangkan tampilan visual dan memastikan informasi mudah dipahami.",
      en: "Develops visuals and ensures information is easy to understand."
    },
    skills: ["visual", "creativity"]
  },
  {
    id: "writer",
    name: { id: "Penulis", en: "Writer" },
    description: {
      id: "Menyusun pesan, narasi, dan informasi agar tersampaikan dengan jelas.",
      en: "Creates messages, narratives, and clear written information."
    },
    skills: ["writing", "communication"]
  },
  {
    id: "presenter",
    name: { id: "Presenter", en: "Presenter" },
    description: {
      id: "Menyampaikan hasil kerja dan menjawab pertanyaan audiens.",
      en: "Presents the work and answers audience questions."
    },
    skills: ["speaking", "confidence"]
  },
  {
    id: "technical",
    name: { id: "Teknis", en: "Technical Specialist" },
    description: {
      id: "Menangani kebutuhan teknis dan memastikan hasil dapat dijalankan.",
      en: "Handles technical needs and ensures the final work functions properly."
    },
    skills: ["technology", "problem-solving"]
  }
];

const teamScenarios = [
  {
    title: {
      id: "Pameran Inovasi Sekolah",
      en: "School Innovation Exhibition"
    },
    description: {
      id: "Tim harus membuat stan interaktif untuk pameran sekolah. Stan harus menarik, memiliki informasi yang akurat, dan dapat dijelaskan kepada pengunjung. Waktu persiapan hanya empat hari.",
      en: "The team must create an interactive booth for a school exhibition. It needs to be engaging, accurate, and easy to explain to visitors. Preparation time is only four days."
    }
  },
  {
    title: {
      id: "Kampanye Kesadaran Digital",
      en: "Digital Awareness Campaign"
    },
    description: {
      id: "Tim diminta membuat kampanye digital mengenai keamanan informasi. Hasilnya harus menarik perhatian siswa, berbasis fakta, dan dapat dipublikasikan melalui media sosial sekolah.",
      en: "The team must create a digital campaign about information safety. It should attract students, be fact-based, and be suitable for the school's social media."
    }
  },
  {
    title: {
      id: "Proyek Solusi Lingkungan",
      en: "Environmental Solution Project"
    },
    description: {
      id: "Tim harus merancang solusi sederhana untuk mengurangi sampah di lingkungan sekolah. Ide harus realistis, didukung data, dan dapat dipresentasikan kepada pihak sekolah.",
      en: "The team must design a simple solution to reduce waste around school. The idea must be realistic, supported by data, and presentable to school representatives."
    }
  },
  {
    title: {
      id: "Festival Kreativitas",
      en: "Creativity Festival"
    },
    description: {
      id: "Tim harus merancang konsep kegiatan untuk festival kreativitas. Ada beberapa ide menarik, tetapi anggaran dan waktu terbatas. Tim harus menyusun rencana yang dapat dilaksanakan.",
      en: "The team must design an activity concept for a creativity festival. There are several interesting ideas, but the budget and time are limited. The team must create a realistic plan."
    }
  },
  {
    title: {
      id: "Majalah Digital Sekolah",
      en: "School Digital Magazine"
    },
    description: {
      id: "Tim harus menerbitkan majalah digital yang berisi artikel, ilustrasi, dan informasi kegiatan sekolah. Setiap bagian harus saling terhubung dan selesai dalam waktu singkat.",
      en: "The team must publish a digital magazine containing articles, illustrations, and school activity information. Every section must connect and be completed quickly."
    }
  },
  {
    title: {
      id: "Acara Edukasi Interaktif",
      en: "Interactive Educational Event"
    },
    description: {
      id: "Tim harus menyelenggarakan acara edukasi interaktif. Acara membutuhkan materi yang tepat, aktivitas menarik, serta koordinasi teknis dan komunikasi yang baik.",
      en: "The team must organize an interactive educational event. It needs accurate materials, engaging activities, and good technical and communication coordination."
    }
  }
];

const memberProfiles = [
  {
    skills: ["planning", "organization"],
    description: {
      id: "Sangat terstruktur dan mampu menjaga alur kerja. Namun, kurang nyaman berbicara di depan banyak orang.",
      en: "Highly organized and good at managing workflow. However, not comfortable speaking in front of large groups."
    },
    available: true
  },
  {
    skills: ["research", "analysis"],
    description: {
      id: "Teliti dalam mencari informasi dan memeriksa fakta. Membutuhkan waktu lebih lama untuk membuat keputusan.",
      en: "Careful when researching and checking facts. Needs more time to make decisions."
    },
    available: true
  },
  {
    skills: ["visual", "creativity"],
    description: {
      id: "Memiliki kreativitas visual yang kuat. Sedang menangani beberapa tugas lain sehingga waktunya terbatas.",
      en: "Has strong visual creativity. Currently handling other tasks, so availability is limited."
    },
    available: false
  },
  {
    skills: ["writing", "communication"],
    description: {
      id: "Mampu menyusun informasi dengan jelas. Lebih produktif ketika mendapatkan arahan yang spesifik.",
      en: "Can communicate information clearly. More productive with specific instructions."
    },
    available: true
  },
  {
    skills: ["speaking", "confidence"],
    description: {
      id: "Percaya diri saat berbicara dan mudah beradaptasi. Tidak terlalu menyukai pekerjaan yang membutuhkan detail teknis.",
      en: "Confident speaker and adaptable. Does not particularly enjoy detailed technical work."
    },
    available: true
  },
  {
    skills: ["technology", "problem-solving"],
    description: {
      id: "Memiliki kemampuan teknis dan cepat menyelesaikan masalah. Sedang memiliki jadwal yang cukup padat.",
      en: "Technically skilled and quick at solving problems. Has a fairly busy schedule."
    },
    available: false
  },
  {
    skills: ["research", "writing"],
    description: {
      id: "Mampu mengolah informasi dan menyusun laporan. Kurang berpengalaman dalam desain visual.",
      en: "Good at processing information and writing reports. Has limited visual design experience."
    },
    available: true
  },
  {
    skills: ["visual", "technology"],
    description: {
      id: "Kuat dalam visual dan penggunaan teknologi. Membutuhkan bantuan saat menyampaikan presentasi.",
      en: "Strong in visuals and technology. Needs support when presenting."
    },
    available: true
  },
  {
    skills: ["organization", "communication"],
    description: {
      id: "Mampu menghubungkan anggota dan menjaga komunikasi. Belum terbiasa mengambil keputusan besar.",
      en: "Good at connecting members and maintaining communication. Not used to making major decisions."
    },
    available: true
  },
  {
    skills: ["speaking", "writing"],
    description: {
      id: "Mampu menyampaikan ide secara menarik. Kurang teliti saat memeriksa data.",
      en: "Can communicate ideas engagingly. Less careful when checking data."
    },
    available: true
  },
  {
    skills: ["technology", "analysis"],
    description: {
      id: "Cepat memahami sistem dan menemukan solusi. Kurang nyaman mengerjakan tugas kreatif.",
      en: "Quick to understand systems and find solutions. Less comfortable with creative tasks."
    },
    available: true
  },
  {
    skills: ["creativity", "planning"],
    description: {
      id: "Punya banyak ide dan mampu menyusun konsep. Kadang kesulitan menjaga fokus pada detail.",
      en: "Has many ideas and can develop concepts. Sometimes struggles to focus on details."
    },
    available: true
  }
];

let currentTeamMembers = [];
let currentTeamScenario = null;
let teamEvaluationCount = 0;
let optimalStructureShown = false;

function generateTeamRound() {
  currentTeamScenario = shuffleArray(teamScenarios)[0];

  const names = shuffleArray(namePool).slice(0, 6);
  const profiles = shuffleArray(memberProfiles).slice(0, 6);

  currentTeamMembers = names.map((name, index) => ({
    id: "member" + index,
    name,
    ...profiles[index]
  }));

  teamEvaluationCount = 0;
  optimalStructureShown = false;

  const result = document.getElementById("teamResult");
  result.classList.remove("show");
  result.innerHTML = "";

  document.getElementById("optimalStructure").style.display = "none";

  renderTeamLab();
}

function renderTeamLab() {
  const scenario = document.getElementById("teamScenario");
  const members = document.getElementById("teamMembers");
  const roles = document.getElementById("teamRoles");

  if (!scenario || !members || !roles || !currentTeamScenario) return;

  scenario.innerHTML = `
    <div class="eyebrow">
      ${currentLanguage === "id" ? "SKENARIO TIM" : "TEAM SCENARIO"}
    </div>
    <h3>${currentTeamScenario.title[currentLanguage]}</h3>
    <p>${currentTeamScenario.description[currentLanguage]}</p>
  `;

  members.innerHTML = currentTeamMembers.map(member => `
    <article class="member-card">
      <h4>${member.name}</h4>
      <p>${member.description[currentLanguage]}</p>
      <div class="mission-meta">
        ${member.available ? "● " + t("available") : "● " + t("limited")}
      </div>
    </article>
  `).join("");

  roles.innerHTML = roleBank.map(role => `
    <article class="role-card">
      <h4>${role.name[currentLanguage]}</h4>
      <p>${role.description[currentLanguage]}</p>
      <select data-role="${role.id}">
        <option value="">${t("chooseMember")}</option>
        ${currentTeamMembers.map(member => `
          <option value="${member.id}">${member.name}</option>
        `).join("")}
      </select>
    </article>
  `).join("");
}


/* ---------- TEAM ASSIGNMENTS ---------- */

function getTeamAssignments() {
  const assignments = {};

  document.querySelectorAll("#teamRoles select").forEach(select => {
    assignments[select.dataset.role] = select.value;
  });

  return assignments;
}

function validateTeamAssignments(assignments) {
  const values = Object.values(assignments);

  if (values.some(value => !value)) {
    return { valid: false, message: t("allRoles") };
  }

  if (new Set(values).size !== 6) {
    return { valid: false, message: t("oneRole") };
  }

  return { valid: true };
}


/* ---------- TEAM SCORING ---------- */

function calculateTeamScore(assignments) {
  let score = 0;
  const details = [];

  Object.entries(assignments).forEach(([roleId, memberId]) => {
    const role = roleBank.find(item => item.id === roleId);
    const member = currentTeamMembers.find(item => item.id === memberId);

    const skillMatch = member.skills.some(skill =>
      role.skills.includes(skill)
    );

    let points = skillMatch ? 15 : 3;

    if (!member.available) {
      points -= 4;
    }

    points = Math.max(points, 0);
    score += points;

    details.push({
      role,
      member,
      skillMatch,
      points
    });
  });

  return { score, details };
}

function evaluateTeam() {
  const assignments = getTeamAssignments();
  const validation = validateTeamAssignments(assignments);

  if (!validation.valid) {
    showToast(validation.message);
    return;
  }

  teamEvaluationCount++;

  const { score, details } = calculateTeamScore(assignments);

  const result = document.getElementById("teamResult");
  const sortedDetails = [...details].sort((a, b) => b.points - a.points);

  let feedbackText;

  if (score >= 80) {
    feedbackText = t("scoreHigh");
  } else if (score >= 55) {
    feedbackText = t("scoreMedium");
  } else {
    feedbackText = t("scoreLow");
  }

  result.innerHTML = `
    <div class="panel">
      <div class="eyebrow">
        ${currentLanguage === "id" ? "HASIL EVALUASI" : "EVALUATION RESULT"}
      </div>

      <div class="result-score">${score}/90</div>

      <h3>${t("scoreTitle")}</h3>
      <p class="helper-text">${feedbackText}</p>

      <div class="section-heading compact-heading">
        <div>
          <h2>${t("roleAnalysis")}</h2>
        </div>
      </div>

      <div style="display:grid;gap:10px;">
        ${sortedDetails.map(item => `
          <div class="history-item">
            <div>
              <strong>${item.member.name}</strong>
              <p>${item.role.name[currentLanguage]}</p>
            </div>
            <span class="history-xp">
              ${item.skillMatch ? t("matched") : t("mismatch")}
            </span>
          </div>
        `).join("")}
      </div>

      <p class="helper-text" style="margin-top:17px;">
        ${t("availabilityNote")}
      </p>

      <p class="helper-text">
        ${t("evaluationCount")}: ${teamEvaluationCount}
      </p>
    </div>
  `;

  result.classList.add("show");

  if (teamEvaluationCount >= 3 && !optimalStructureShown) {
    document.getElementById("optimalStructure").style.display =
      "inline-flex";
  }
}

document.getElementById("evaluateTeam").addEventListener(
  "click",
  evaluateTeam
);

document.getElementById("newTeamRound").addEventListener("click", () => {
  generateTeamRound();
  showToast(t("newRoundToast"));
});


/* ---------- OPTIMAL STRUCTURE ---------- */

function showOptimalStructure() {
  if (teamEvaluationCount < 3) {
    showToast(t("completeFirst"));
    return;
  }

  const remaining = [...currentTeamMembers];
  const assignments = {};

  // Cari anggota yang tersedia dan paling sesuai terlebih dahulu.
  roleBank.forEach(role => {
    const candidates = remaining
      .map((member, index) => ({
        member,
        index,
        match: member.skills.some(skill => role.skills.includes(skill)),
        available: member.available
      }))
      .sort((a, b) => {
        if (a.available !== b.available) {
          return Number(b.available) - Number(a.available);
        }

        return Number(b.match) - Number(a.match);
      });

    const chosen = candidates[0];

    if (chosen) {
      assignments[role.id] = chosen.member.id;
      remaining.splice(chosen.index, 1);
    }
  });

  Object.entries(assignments).forEach(([role, memberId]) => {
    const select = document.querySelector(
      `#teamRoles select[data-role="${role}"]`
    );

    if (select) {
      select.value = memberId;
    }
  });

  optimalStructureShown = true;

  showToast(t("optimalToast"));
}

document.getElementById("optimalStructure").addEventListener(
  "click",
  showOptimalStructure
);


/* ==========================================
   PASSPORT
   ========================================== */

function updatePassport() {
  const history = document.getElementById("passportHistory");

  if (!history) return;

  if (savedData.history.length === 0) {
    history.innerHTML = `
      <div class="panel">
        <p class="helper-text">${t("noHistory")}</p>
      </div>
    `;
    return;
  }

  history.innerHTML = savedData.history.map(item => `
    <div class="history-item">
      <div>
        <strong>${item.title}</strong>
        <p>${item.date}</p>
      </div>
      <span class="history-xp">+${item.xp} XP</span>
    </div>
  `).join("");
}


/* ==========================================
   INITIALIZATION
   ========================================== */

function initializeWebsite() {
  generateDailyMissions();
  updateDate();
  renderDetailOptions();
  renderMissions();
  generateTeamRound();
  updateDashboard();
  updatePassport();
  updateRank();
  updateThemeButton();
  applyLanguage();
  showPage("home");
}

initializeWebsite();
