// Sirf yahi file edit karein. Jo cheez nahi chahiye usay "" ya [] kar dein.
const portfolioData = {
  name: "Usman Khan",
  roles: ["Freelancing Expert", "Fiverr & Upwork Specialist", "Digital Services Provider"],
  tagline: "I help freelancers and small businesses grow through online marketplaces.",
  profileImage: "images/profile.jpg",
  about: "I’m a freelancing expert based in Sheikhupura, Pakistan. I work with freelancers and small businesses on platforms like Fiverr and Upwork, from setting up a strong profile to writing proposals and managing client projects. I focus on clear communication, honest advice and timely delivery.",

  info: {
    City: "Sheikhupura, Pakistan",
    Email: "yourname@example.com",
    Phone: "+92 300 0000000",
    Experience: "3 years",
    Languages: "Urdu, English"
  },

  services: [
    { title: "Profile and gig setup", text: "Fiverr and Upwork profiles with clear titles, descriptions, pricing and gig images." },
    { title: "Proposals and client communication", text: "Proposals and messages that answer what the client needs and are easy to reply to." },
    { title: "Freelance project management", text: "Requirements, deadlines, revisions and delivery handled in an organised way from start to finish." }
  ],

  skills: ["Fiverr", "Upwork", "Gig SEO", "Proposal Writing", "Client Communication", "Project Management", "Canva"],

  // category se filter buttons khud bante hain
  projects: [
    { title: "Fiverr gig setup", category: "Fiverr", image: "images/project1.jpg", text: "Gig title, description, tags and packages.", link: "" },
    { title: "Upwork profile makeover", category: "Upwork", image: "images/project2.jpg", text: "New headline, overview and portfolio section.", link: "" },
    { title: "Client project delivery", category: "Projects", image: "images/project3.jpg", text: "Planning, updates and final handover.", link: "" }
  ],

  education: [
    { title: "Your Degree", place: "Your University", year: "2020 – 2024" },
    { title: "Intermediate", place: "Your College", year: "2018 – 2020" }
  ],

  // link mein certificate ki image ya PDF ka path dein
  certificates: [
    { title: "Freelancing Course", place: "Institute name", year: "2023", link: "" },
    { title: "Digital Marketing Course", place: "Institute name", year: "2024", link: "" }
  ],

  links: {
    Facebook: "https://facebook.com/yourname",
    Instagram: "https://instagram.com/yourname",
    Fiverr: "https://fiverr.com/yourname",
    Upwork: "",
    YouTube: "",
    WhatsApp: "https://wa.me/923000000000"
  }
};
