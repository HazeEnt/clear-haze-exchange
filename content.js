/* ==========================================================================
   CLEAR HAZE EXCHANGE — WEBSITE CONTENT
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to update the website.
   - Change any text between the quotes "like this".
   - To add an item to a list, copy one { ... } block, paste it after the
     last one, put a comma between blocks, and edit the text.
   - Wrap a word in *asterisks* to highlight it in the light-blue accent.
   - Save, then refresh the page. See UPDATING.md for step-by-step help.
   ========================================================================== */

window.SITE = {

  /* ---------- Global links (used in the menu, buttons and footer) -------- */
  links: {
    listen:     "https://clear-haze-exchange.transistor.fm/",
    youtube:    "https://www.youtube.com/@CHEPodcast-10",
    linkedin:   "https://www.linkedin.com/in/marcus-hazelwood-cem-leed-ap-bdc-34862755/",
    guestForm:  "https://forms.gle/Uhw7RqNydYxhN7WF9",
    guestOnboarding: "https://try.podcastbud.com/onboard/clear-haze-exchange-bbc87e?k=OuJr5hc6AI0PmX0Kgn7ey5JpWA-9C5z_oX6uvxmufi8",
    company:    "https://www.hazeenterprises.com/"
  },

  /* ---------- Top of page ------------------------------------------------ */
  hero: {
    kicker:   "Season 3 · Coming December 2026",
    headline: "What if we're asking the *wrong* questions?",
    intro:    "Clear Haze Exchange is an interview-led podcast hosted by energy engineer Marcus Hazelwood. Each episode brings engineers, architects, researchers and decision-makers together to uncover the hidden systems, decisions and long-term impacts shaping our built environment and energy future.",
    primaryButton:   { label: "Watch the Season 3 trailer", href: "#trailer" },
    secondaryButton: { label: "Listen to the podcast",      href: "LINK:listen" },
    // The animated logo shown on the right. Set to "" to show the still logo instead.
    video: "assets/video/logo-sting.mp4",
    stats: [
      { value: "3",   label: "Seasons" },
      { value: "40+", label: "Expert guests" },
      { value: "50+", label: "Countries reached to date" },
      { value: "15+", label: "Years in energy & sustainability" }
    ]
  },

  /* ---------- Season 3 framework (the three questions) ------------------- */
  framework: {
    kicker:   "Season 3 · The framework",
    headline: "Three questions behind *every* decision",
    intro:    "Season 3 follows one idea through every conversation: before we act, we should know what we're acting on, how we're choosing, and why it's worth it.",
    items: [
      { number: "01", title: "Information", question: "What do we need to know?",     text: "Separating evidence from assumption — and spotting the claims everyone repeats but nobody checks." },
      { number: "02", title: "Decisions",   question: "How should we decide?",        text: "How owners, designers and operators weigh cost, risk and performance when the answer isn't obvious." },
      { number: "03", title: "Value",       question: "Why is it worth doing?",       text: "The real return — in savings, in building lifespan, and in the people who use the spaces we create." }
    ],
    campaign: ["Question the *information.*", "Rethink the *decision.*", "Discover the *value.*"]
  },

  /* ---------- Featured trailer ------------------------------------------ */
  trailer: {
    kicker:   "Fig. 01 / Season 3 trailer",
    headline: "Where's the *evidence?*",
    text:     "Four conversations. One question that keeps coming back. Watch the Season 3 trailer, then subscribe so you don't miss the premiere.",
    // When the trailer is on YouTube, paste its video ID here (the part after "watch?v=").
    // Leave "" to show the thumbnail and send visitors to the YouTube channel.
    youtubeId: "fylvNRj0tVI",
    poster:    "assets/img/season3-trailer.jpg"
  },

  /* ---------- Season 3 guests ------------------------------------------- */
  season3Guests: {
    kicker:   "This season on Clear Haze Exchange",
    headline: "Season 3 *guests*",
    guests: [
      { name: "Dr. Chris DeArmitt",  title: "Polymer Scientist · Plastics Research Council",   theme: "Information", tag: "What does the evidence say?",       photo: "assets/img/chris-dearmitt.jpg" },
      { name: "Mark Foley",          title: "Co-Founder, The Folson Group",                    theme: "Value",       tag: "$345,000 in reported building savings", photo: "assets/img/mark-foley.jpg" },
      { name: "Polo Altynski-Ross",  title: "Co-Founder & CEO, KÖSTER",                         theme: "Decisions",   tag: "More daylight. Less heat?",          photo: "assets/img/polo-altynski-ross.jpg" },
      { name: "Isra Banks, AIA",     title: "Architect & Sustainability Professional",         theme: "Value",       tag: "A building's lifespan: 50–70 years", photo: "assets/img/isra-banks.jpg" }
    ]
  },

  /* ---------- Watch: YouTube episodes & trailers ------------------------- */
  // Add a video by copying a line and pasting the YouTube video ID.
  // Newest first — the first video is shown large.
  episodes: {
    kicker:   "Listen & watch",
    headline: "Latest from the *exchange*",
    videos: [
      { youtubeId: "fylvNRj0tVI", title: "Season 3 Trailer",                                                                          label: "Season 3" },
      { youtubeId: "GD-gjotXYhM", title: "Season 2 Trailer | The Hidden Systems Shaping Sustainability, Infrastructure & ROI", label: "Season 2" },
      { youtubeId: "9gLW1jYSqB4", title: "Why Sustainability Strategies Fail | Season 2 Trailer",                            label: "Season 2" },
      { youtubeId: "-fsUBnPJWeE", title: "Clear Haze Exchange Podcast",                                                      label: "About the show" }
    ]
  },

  /* ---------- The journey so far (seasons) ------------------------------ */
  seasons: {
    kicker:   "The story so far",
    headline: "From fundamentals to *systems thinking*",
    items: [
      { label: "Season 1", title: "The fundamentals",        text: "Made energy efficiency, building systems and sustainability concepts accessible and practical." },
      { label: "Season 2", title: "The hidden systems",      text: "Went deeper into how decisions in design, operations, policy and business strategy create long-term outcomes." },
      { label: "Season 3", title: "The three questions",     text: "What do we need to know? How should we decide? Why is it worth doing? Smarter investments, better systems, meaningful progress.", current: true }
    ]
  },

  /* ---------- Past guests ("The voices") -------------------------------- */
  voices: {
    kicker:   "The voices of Clear Haze Exchange",
    headline: "Leaders shaping energy, sustainability & the *built environment*",
    people: [
      { name: "Mohamed El-Sayed",      title: "Energy Engineering Leader" },
      { name: "Mahesh Ramanujam",      title: "Zero-Carbon Strategy Executive" },
      { name: "Chad Edwards",          title: "Sustainable Design Architect" },
      { name: "Stephanie Hazelwood",   title: "Sustainability Strategy Partner" },
      { name: "Alan Scott",            title: "Regenerative Design Expert" },
      { name: "Yolanda Owens",         title: "Community Impact Advocate" },
      { name: "Dave Ray",              title: "Sustainability & ESG Strategist" },
      { name: "Professor Tom Welton",  title: "Sustainable Chemistry Pioneer" },
      { name: "Amanda Muzzarelli",     title: "Workplace Strategy Advisor" },
      { name: "Vaughn Horn",           title: "Mass Timber Architect" },
      { name: "Tom Melton",            title: "Data Center Operations Engineer" },
      { name: "Umesh Atre",            title: "High-Performance Building Leader" },
      { name: "Ila Summitt",           title: "Lab Sustainability Manager" },
      { name: "Bertie Stephens",       title: "Environmental Media Founder" },
      { name: "Matthew Duffy",         title: "Energy Modeling Specialist" },
      { name: "Michael De Luca",       title: "Architectural Design Leader" },
      { name: "Anastasia Mylona",      title: "Building Performance Researcher" },
      { name: "Matt Paneitz",          title: "Corporate Sustainability Executive" },
      { name: "Kalpana Sutaria",       title: "Architect & Advocate" },
      { name: "Jon Lemmond",           title: "Green Leasing Specialist" },
      { name: "Sarah Merricks",        title: "Net Zero Network Co-Founder" },
      { name: "Chris Halpin",          title: "Energy Performance Contracting Leader" },
      { name: "Hélène Carpentier",     title: "Circular Workplaces Founder" },
      { name: "Jeremy Miller",         title: "Healthy Building Founder" },
      { name: "John McNamara",         title: "Renewable Energy COO" },
      { name: "Dominique Hadad",       title: "Sustainability Consulting CEO" },
      { name: "Alison Farmer",         title: "Lab Decarbonization Director" },
      { name: "Dr. Eric Woodroof",     title: "Energy Efficiency Author" },
      { name: "Janelle Ball",          title: "CEO & Podcaster" },
      { name: "Greg Kwak",             title: "Biotech Strategy Executive" },
      { name: "Kristy Walson",         title: "Sustainability Engineering Principal" },
      { name: "Julia Pooler",          title: "Green Building Founder" },
      { name: "Somalia Jones",         title: "Responsible Investment Manager" },
      { name: "Jordan Swartz",         title: "NOMA 2026 Architecture Voice" },
      { name: "Alana Abuchaibe",       title: "NOMA 2026 Architecture Voice" },
      { name: "Sanam Davariar",        title: "NOMA 2026 Architecture Voice" },
      { name: "Cedric Gonzalez",       title: "NOMA 2026 Architecture Voice" },
      { name: "Graeme Miracle",        title: "NOMA 2026 Architecture Voice" },
      { name: "Ines Mouendi",          title: "NOMA 2026 Architecture Voice" }
    ],
    // How many names to show before the "Show all" button.
    showFirst: 12
  },

  /* ---------- Host ------------------------------------------------------ */
  host: {
    kicker:   "Your host",
    name:     "Marcus Hazelwood",
    role:     "Energy engineer · CEM · LEED AP BD+C",
    photo:    "assets/img/marcus-hazelwood.jpg",
    bio:      "Marcus brings 15+ years of energy efficiency and sustainability consulting to every conversation. He asks the practical questions owners, engineers and decision-makers actually face — and turns complex information into clear next steps.",
    highlights: [
      { title: "Climate action",          text: "Leads ambitious climate action initiatives, including work at Harvard University." },
      { title: "Green building education", text: "Developed high-performance green building coursework and teaches at leading universities." },
      { title: "Speaker & convener",      text: "A sought-after speaker who brings decarbonization experts into practical, honest dialogue." }
    ],
    // Talks, articles and announcements. Add as many as you like.
    press: [
      { label: "Conference session", title: "I2SL Conference session",                   href: "https://www.i2sl.org/conference-session-a" },
      { label: "Speaker announcement", title: "Global Network for Zero — new speaker",    href: "https://www.linkedin.com/posts/the-global-network-for-zero_new-speaker-just-announced-we-are-thrilled-activity-7355599143555211264-POGk" },
      { label: "LinkedIn",           title: "Reflections from a recent speaking event",   href: "https://www.linkedin.com/posts/marcus-hazelwood-cem-leed-ap-bdc-34862755_i-thoroughly-enjoyed-the-opportunity-last-activity-7303428193816821760-FXkD" }
    ]
  },

  /* ---------- Practical takeaways --------------------------------------- */
  insights: {
    kicker:   "Practical takeaways",
    headline: "Your path to green building & *decarbonization*",
    items: [
      { icon: "roi",       title: "Boost ROI with energy efficiency",  text: "How green building and energy investments create measurable value for owners and operators." },
      { icon: "funding",   title: "Fund your climate solutions",       text: "Tax deductions, incentives and rebates — and the strategies guests use to secure funding for impactful projects." },
      { icon: "checklist", title: "Build a sustainability checklist",  text: "Assess current practices, track decarbonization goals and turn them into an action plan." }
    ]
  },

  /* ---------- Be a guest ------------------------------------------------ */
  guestCall: {
    kicker:   "Join the conversation",
    headline: "Have expertise worth *exchanging?*",
    text:     "If you work in sustainable energy, green building, energy efficiency, climate solutions or decarbonization, we'd like to hear from you. Share what you know and help organizations around the world make better decisions.",
    button:   { label: "Apply to be a guest", href: "LINK:guestForm" },
    // For guests who are already booked: the PodcastBud onboarding form.
    secondaryButton: { label: "Booked guest? Complete your onboarding", href: "LINK:guestOnboarding" },
    note:     "Already scheduled to record? Share your bio, headshot and details through our onboarding form, powered by PodcastBud."
  },

  /* ---------- Partners & friends (footer strip) ------------------------- */
  partners: [
    { name: "Haze Enterprises",          href: "https://www.hazeenterprises.com/" },
    { name: "EA Energy Solutions",                 href: "https://eaenergy.us/" },
    { name: "Global Network for Zero",   href: "https://www.globalnetworkforzero.com/" },
    { name: "PodcastBud",                href: "https://podcastbud.com/" }
  ],

  /* ---------- Footer ---------------------------------------------------- */
  footer: {
    tagline:   "Making complex information clear.",
    copyright: "© 2026 Clear Haze Exchange · Haze Enterprises"
  }
};
