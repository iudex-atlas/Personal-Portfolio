/* =============================================================
   YOUR INFORMATION LIVES HERE. This is the only file you need to edit.

   Rules:
   1. Change only the text between the "quotes".
   2. To add an item, copy a whole { ... }, block, paste it below, edit it.
   3. Keep the commas between items.
   4. Save, then refresh the browser.
   A section with an empty list [ ] is hidden automatically.
   ============================================================= */

const SITE = {

  name: "Dan Pierre O. Pogoy",
  title: "BS Information Technology student",
  intro: "I'm resourceful, diligent and adaptable. I work well on my own or in a team, and I finish tasks efficiently and on time.",
  photo: "",               // optional: put photo.jpg in this folder, then write "photo.jpg"
  resumeFile: "resume.pdf", // to update your resume, replace resume.pdf with the new one

  contact: {
    Email: "danpogoypierre16@gmail.com",
    Facebook: "https://www.facebook.com/dan.pogoy.10",  
    Phone: "09663565640",
    Location: "Lapu-Lapu City, Cebu",
    Github: "https://github.com/iudex-atlas",
    // Add GitHub, LinkedIn, etc. like this:
    // { label: "GitHub", url: "https://github.com/yourname" },
    links: []
  },

  education: [
    {
      school: "University of Cebu - Lapu-Lapu and Mandaue",
      program: "BS in Information Technology",
      dates: "Aug 2025 to Apr 2029 (expected)",
      details: [
        "Dean's Lister, College of Computer Studies",
        "UCLM Academic Scholar's League: CCS Representative (2025-2026), Vice President (2026-2027)"
      ]
    },
    {
      school: "University of Cebu - Lapu-Lapu and Mandaue",
      program: "Senior High School, TVL - ICT",
      dates: "Jul 2023 to May 2025",
      details: [
        "Graduated with High Honors",
        "TVL Governor (2024-2025), UCLM SHS Supreme Student Government"
      ]
    }
  ],

  skills: [
    { group: "Technical",    items: ["Network basics", "Basic maintenance", "Computer literacy", "Basic system navigation"] },
    { group: "Used in projects", items: ["HTML", "CSS", "JavaScript", "Java", "Arduino"] },
    { group: "Professional", items: ["Problem solving", "Time management", "Teamwork", "Working independently"] },
    { group: "Languages",    items: ["Cebuano (mother tongue)", "English", "Filipino"] }
  ],

  experience: [
    {
      role: "Intern",
      place: "University of Cebu Lapu-Lapu and Mandaue, Mandaue City",
      dates: "Feb 2025",
      details: [
        "Maintained the computer laboratories session by session",
        "Tested PCs for the Intramurals e-sports tournaments",
        "Gained experience handling client-to-host PC connections",
        "Used the software needed for laboratory operations",
        "Handled laboratory tasks independently"
      ]
    }
  ],

  // Optional for each project:
  //   image: "asl.png"                 (screenshot placed in this folder)
  //   link: "https://..."              (live site or code)
  projects: [
    {
      name: "ASL Website",
      status: "Web project",
      description: "A student organization showcase site that presents each officer's profile, platform and credentials, with pop-up details and a mobile-friendly layout.",
      tools: "HTML, CSS, JavaScript",
      image: "", link: "https://uclm-academic-scholars-league-webs.vercel.app/"
    },
    {
      name: "POWHERE power outage monitoring system",
      status: "Capstone proposal, prototype stage",
      description: "Led and conceptualized by me. A proposed system for monitoring power outages, documented in a systems analysis and design manuscript with a prototype website.",
      tools: "JavaScript (prototype), MySQL (planned)",
      image: "", link: "https://powhere.vercel.app/"
    },
    {
      name: "OnCue Reminder System",
      status: "Object-oriented programming project",
      description: "A desktop reminder app with custom reminder messages, repeating and multiple alarms, and motivational quotes.",
      tools: "Java, Swing",
      image: "", link: ""
    },
    {
      name: "Automatic snack dispenser",
      status: "In planning",
      description: "A dispenser that releases snacks at a time set by the user, controlled with four buttons and an LCD screen.",
      tools: "Arduino Uno, SG90 servo, DS3231 clock, 16x2 LCD",
      image: "", link: ""
    }
  ],

  // Add trainings and certificates here. The section appears once you add one:
  // { name: "Certificate name", issuer: "Organization", date: "2026", link: "" },
  certifications: []
};
