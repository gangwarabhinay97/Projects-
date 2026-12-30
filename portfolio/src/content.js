/* ------------------------------------------------------------------
   EVERYTHING YOU CAN EDIT LIVES HERE.
   Photos and videos go in /public/media and are written as 'media/name.webp'.

   `todo` notes and empty slots appear as gaffer-tape labels while you work
   (npm run dev) and are hidden automatically on the published site.
------------------------------------------------------------------- */

export const person = {
  name: 'Abhinay Gangwar',
  headline: 'Creating experiences. Managing moments. Making events happen.',
  intro:
    'I plan events, run the floor and host from the stage, then handle the promotion and video that carry them further. Vice President and Events Coordinator at E-Cell ABESEC.',
  positioning:
    'I turn ideas into experiences, manage people into teams, and transform events into memorable moments.',
  location: 'Ghaziabad, Uttar Pradesh',
  email: 'gangwarabhinay97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhinay-gangwar/',
  resume: 'Abhinay-Gangwar-Resume.pdf',
  instagram: 'https://www.instagram.com/im__abhinay/',
  whatsapp: '919935934927', // digits with country code
  photoStage: 'media/abhinay-walk.webp', // portrait screen beside the 3D stage
  photoAbout: 'media/abhinay-seated.webp', // About section
  photoLead: 'media/abhinay-stand.webp', // Leadership section
}

/* Anchoring and stage work: the first section after the opening. */
export const hosting = {
  title: 'Hand me the mic and a full hall.',
  intro:
    'Anchoring is where I am most at home. I open the evening, bring the artist on, read the room, and keep it warm while the next act gets ready behind me.',
  feature: {
    photo: 'media/hosting-duo.webp', alt: 'Two hosts with microphones and scripts in front of a red stage curtain, hosting Andha Yug',
    clip: 'media/hosting-clip.mp4', poster: 'media/hosting-duo-2.webp',
    show: 'Hosting Andha Yug, staged by Treasure Art Association',
    title: 'Two voices, one script.',
    text: 'Hosting as a pair is all timing. One voice lands the line while the other is already on the next cue, and the hall should never notice the handover.',
  },
  shows: [
    { name: 'Rakesh Addlakha', kind: 'Stand-up comedy', times: 'Hosted 2 shows', text: 'Comedy needs an audience that is already awake. My job was to warm the hall, bring the artist on, and get out of the way.', photo: '', link: 'https://www.instagram.com/rakeshaddlakha/', linkText: '@rakeshaddlakha' },
    { name: 'Andha Yug', kind: 'Theatre', times: 'Hosted twice', text: "Dharamvir Bharati's play, staged by Treasure Art Association. A serious evening asks for a different voice: quiet, exact and never longer than it needs to be.", photo: '', link: 'https://www.instagram.com/treasureartassociation/', linkText: 'Treasure Art Association' },
  ],
  craftTitle: 'I know the stage from both sides of the curtain',
  craft: ['Opening and closing a show', 'Introducing artists and guests', 'Filling a gap without it showing', 'Entrances and exits', 'Microphones and sound checks', 'Light and screen cues', 'Stage set-up and changeovers', 'Backstage coordination'],
}

/* Played on the 3D LED wall, one per scroll stop.
   art:    built-in poster design (see src/stage/wallArt.js)
   photo:  optional. If set, the wall shows this photo instead of the poster.
   lights: the two gel colours the stage changes to. */
export const events = [
  {
    id: 'illuminate', name: 'Illuminate 2026', art: 'illuminate', photo: '',
    line: 'Entrepreneurship workshop, with E-Cell IIT Bombay',
    story:
      'A hands-on workshop that took students from a raw idea to a pitch: Business Model Canvas, startup finance, MVP, proof of concept, idea validation and pitching.',
    did: ['Event coordination', 'Promotion', 'Participant engagement', 'On-the-day execution'],
    lights: ['#ffb060', '#ff6a2a'],
  },
  {
    id: 'bizzmantra', name: 'BizzMantra 2.0', art: 'bizzmantra', photo: 'media/bizz-abhinay.webp',
    line: 'Interactive business game by E-Cell ABESEC',
    story:
      'Players negotiated, bought and bid against each other in live auctions. A format like this only works if the floor keeps moving and every rule holds under pressure.',
    did: ['Event planning', 'Floor management', 'Auction and round flow'],
    lights: ['#39d98a', '#d9ffe6'],
  },
  {
    id: 'squid', name: 'Squid Game', art: 'photo', photo: 'media/abhinay-wide.webp',
    line: 'Multi-round competition by E-Cell ABESEC',
    story:
      'Several rounds over multiple days, including a glass bridge challenge, in front of a full college hall. The photo is the view from the events team: back of the room, eyes on the stage.',
    did: ['Events team', 'Round management', 'On-ground coordination'],
    lights: ['#ff3d6e', '#ffd9e2'],
  },
  {
    id: 'spark', name: 'Startup Spark Expo', art: 'spark', photo: '',
    line: 'Startup exhibition',
    story:
      'An exhibition floor of startup stalls, where the job is logistics: who stands where, what they need, and keeping visitors flowing past every table.',
    did: ['Stall management', 'Operations', 'Exhibitor coordination'],
    lights: ['#ff5a36', '#ffc39a'],
  },
  {
    id: 'nec', name: 'National Entrepreneurship Challenge', art: 'nec', photo: '',
    line: 'All India Rank 56 among 4,000+ teams, IIT Bombay, 2025',
    story:
      'A national contest between college E-Cells, run by E-Cell IIT Bombay. I have worked on our entry in consecutive years, keeping the team on task from one deadline to the next.',
    did: ['Team coordination', 'Task ownership', 'Deadline management'],
    lights: ['#ffffff', '#ff4a3d'],
  },
  {
    id: 'esummit', name: "E-Summit '26", art: 'esummit', photo: '',
    line: 'IIT Bombay, representing E-Cell ABESEC',
    story:
      'I represented our E-Cell at E-Summit as part of the National Entrepreneurship Challenge, coordinating the team and meeting founders, organisers and other college cells.',
    did: ['Team coordination', 'Networking', 'Representing the college'],
    lights: ['#6aa8ff', '#e4efff'],
  },
  {
    id: 'trishul', name: 'Trishul', art: 'trishul', photo: '',
    line: "Production Head, The Defense Aspirants' Society, ABESEC",
    story:
      'I lead production and on-ground execution for flagship events, managing logistics and vendors against tight deadlines.',
    did: ['Production', 'Vendor management', 'Logistics', 'On-ground execution'],
    lights: ['#ff8a2a', '#ffe0b8'],
  },
]

/* Real photos from the E-Cell archive. Remove any event you were not part of. */
export const floor = [
  { src: 'media/bizz-paddle.webp', w: 1600, h: 900, title: 'BizzMantra 2.0', note: 'Team 8 places a bid', alt: 'A participant raises a yellow paddle with the number 8 in a full classroom' },
  { src: 'media/tes-crowd.webp', w: 1600, h: 1067, title: 'TES 4.0', note: 'Speaker sessions in the main auditorium', alt: 'A speaker seen from behind, facing a full auditorium' },
  { src: 'media/zonals-stage.webp', w: 1600, h: 1067, title: 'Delhi NCR Zonals', note: "IIT Roorkee E-Summit '26, hosted with E-Cell ABESEC", alt: "Seven people on stage in front of an E-Summit '26 screen" },
  { src: 'media/eureka-jury.webp', w: 1600, h: 1067, title: 'Eureka 2026', note: 'Student pitches in front of a jury', alt: 'A jury table and a hall full of students' },
  { src: 'media/squid-hall.webp', w: 1600, h: 900, title: 'Squid Game', note: 'The hall, seen from the stage', alt: 'A large auditorium with red seats seen from the stage' },
  { src: 'media/bizz-group.webp', w: 1600, h: 900, title: 'BizzMantra 2.0', note: 'Paddles up after the last round', alt: 'A large group holding numbered yellow paddles' },
  { src: 'media/tes-panel.webp', w: 1600, h: 1067, title: 'TES 4.0', note: 'Panel discussion', alt: 'Four panellists standing behind a table on stage' },
  { src: 'media/zonals-crowd.webp', w: 1600, h: 1067, title: 'Delhi NCR Zonals', note: 'Sponsor activation in the courtyard', alt: 'A crowd in front of a sponsor banner outdoors' },
  { src: 'media/eureka-team.webp', w: 1600, h: 1067, title: 'Eureka 2026', note: 'The E-Cell team after the final pitch', alt: 'A large group photo of the E-Cell team' },
]

/* zone = the part of the venue plan that lights up */
export const runSheet = [
  {
    phase: 'Before the doors open',
    jobs: [
      { name: 'Planning and strategy', zone: 'control', text: 'Format, flow, responsibilities and a run of show everyone can follow.' },
      { name: 'Volunteer recruitment', zone: 'crew', text: 'Finding the right people, briefing them and giving each one a clear job.' },
      { name: 'Guests and speakers', zone: 'green', text: 'Invitations, arrivals, stage timings and someone to meet them at the gate.' },
      { name: 'Promotion and marketing', zone: 'foyer', text: 'Posters, reels and outreach that fill the seats before the day.' },
    ],
  },
  {
    phase: 'While it is live',
    jobs: [
      { name: 'Operations and execution', zone: 'control', text: 'Calling the show, watching the clock and fixing what breaks.' },
      { name: 'Stage management', zone: 'stage', text: 'Who walks on, when, with which mic and what is on the screen behind them.' },
      { name: 'Anchoring and hosting', zone: 'stage', text: 'Holding the room between segments and keeping the energy up.' },
      { name: 'Team coordination', zone: 'crew', text: 'Keeping design, media, events and outreach working from one plan.' },
      { name: 'Logistics and on-ground', zone: 'dock', text: 'Vendors, equipment, seating, power and movement on the floor.' },
      { name: 'Audience engagement', zone: 'house', text: 'Turning people who came to watch into people who take part.' },
    ],
  },
  {
    phase: 'After the last guest leaves',
    jobs: [
      { name: 'Post-event management', zone: 'foyer', text: 'Pack-down, thank-yous, feedback, photos and the recap that goes online.' },
    ],
  },
]

export const roles = [
  {
    title: 'Vice President and Events Coordinator', org: 'E-Cell, ABES Engineering College', when: '2025 to present',
    points: [
      'Promoted to Vice President. I lead outreach and represent the college at startup, business and college visits.',
      'I pitch E-Cell events to startups and businesses, turning those relationships into sponsorships and collaborations.',
      'I coordinate cross-functional student teams to plan and run events, workshops and competitions.',
    ],
  },
  {
    title: 'Production Head', org: 'Trishul, ABES Engineering College', when: '2025 to present',
    points: ['I lead production and on-ground execution for flagship events, managing logistics and vendors under tight deadlines.'],
  },
  {
    title: 'Social Media Coordinator', org: 'National Service Scheme, ABESEC', when: '2025 to present',
    points: ['I own social media strategy and content planning to grow visibility and engagement for NSS campaigns and drives.'],
  },
]

export const channels = [
  { ch: 'Departments', text: 'Design, media, events and outreach each see their own piece. I keep the whole picture, so nobody is waiting on an answer that somebody else already has.' },
  { ch: 'Volunteers', text: 'I brief people on the outcome, not only the task. When something changes on the day, they can decide without coming to find me.' },
  { ch: 'Faculty', text: 'Permissions, venues and expectations settled early, in writing, so event day holds no surprises for the college.' },
  { ch: 'Guests', text: 'Speakers get a schedule, a point of contact and a stage that is ready before they are.' },
  { ch: 'Participants', text: 'Clear rules, a visible help desk and quick answers. People remember how they were treated in the queue.' },
  { ch: 'Partners', text: 'I pitch our events to startups and businesses, and bring them back as sponsors and collaborators.' },
]

/* Add your edits here.
   src:    'media/my-reel.mp4'  OR  youtube: 'VIDEO_ID'  OR  link: 'https://www.instagram.com/reel/...'
   poster: 'media/my-reel.webp'   shape: 'tall' (9:16) or 'wide' (16:9)
   An item without src, youtube or link is an empty slot, hidden on the published site. */
export const videos = [
  { title: 'Good food, good vibe', kind: 'Cafe', shape: 'tall', role: 'Edit', src: 'media/edit-dakshiini-vibe.mp4', poster: 'media/edit-dakshiini-vibe.webp', text: 'The Dakshiini Cafe. Cut to a voiceover, with captions.' },
  { title: 'The Status, Jaipur', kind: 'Real estate', shape: 'tall', role: 'Edit', src: 'media/edit-the-status.mp4', poster: 'media/edit-the-status.webp', text: 'Speed ramps and 3D text placed inside the room.' },
  { title: 'House by the sea', kind: 'Real estate', shape: 'wide', role: 'Edit', src: 'media/edit-property-film.mp4', poster: 'media/edit-property-film.webp', text: 'A property walk-through, paced with speed ramps.' },
  { title: 'Filter Coffee', kind: 'Cafe', shape: 'tall', role: 'Edit', src: 'media/edit-filter-coffee.mp4', poster: 'media/edit-filter-coffee.webp', text: 'The Dakshiini Cafe. A colour-graded product reel.' },
  { title: 'The Dakshiini opener', kind: 'Cafe', shape: 'tall', role: 'Edit', src: 'media/edit-dakshiini-opener.mp4', poster: 'media/edit-dakshiini-opener.webp', text: 'The cafe front assembles itself with masking.' },
  { title: 'Lemon Rice', kind: 'Cafe', shape: 'tall', role: 'Edit', src: 'media/edit-lemon-rice.mp4', poster: 'media/edit-lemon-rice.webp', text: 'The Dakshiini Cafe. From empty pan to plate.' },
]
export const editTools = 'Past work includes edits for Drunks. I cut in CapCut and DaVinci Resolve, with Claude in the workflow.'

export const editing = [
  { name: 'Reels', text: 'Fast, vertical, and cut for the first two seconds.' },
  { name: 'Aftermovies', text: 'The whole event, retold so people wish they had been there.' },
  { name: 'Promos', text: 'Teasers and announcements that sell the date.' },
  { name: 'Cinematic', text: 'Slower edits led by mood, music and light.' },
  { name: 'Motion', text: 'Transitions and effects that serve the story.' },
]

/* url: the Instagram profile link. shots: up to 9 screenshots or post images. */
export const accounts = [
  { name: 'E-Cell ABESEC', what: 'Official page of the Entrepreneurship Cell', url: 'https://www.instagram.com/ecell_abesec/', shots: [], text: 'Launches, reels and countdowns for workshops, competitions and speaker sessions.' },
  { name: 'Trishul', what: "Official page of The Defense Aspirants' Society", url: 'https://www.instagram.com/abes__trishul/', shots: [], text: 'Event promotion and coverage, run alongside my work as Production Head.' },
  { name: 'Aesthetic ABES Life', what: 'Campus life page', url: 'https://www.instagram.com/abesaesthetics_life/', shots: [], text: 'Campus updates, reels and fest coverage, made for students who live it every day.' },
  { name: 'NSS ABESEC', what: 'Official page of the National Service Scheme', url: '', shots: [], text: 'Strategy and content planning that brings visibility to campaigns and drives.' },
]
export const socialWork = ['Account management', 'Planning and scheduling', 'Reels', 'Posts', 'Creative direction', 'Captions', 'Event promotion', 'Audience engagement', 'Digital campaigns']

export const about = {
  title: 'An empty hall is only a room.',
  paras: [
    'What changes it is a few hundred small decisions: who stands at the door, when the lights drop, which slide is up when the speaker walks on. I like being the person who holds all of them.',
    'I am studying B.Tech in Computer Science and Engineering (Data Science) at ABES Engineering College. At E-Cell I was promoted to Vice President, where my work runs from pitching sponsors and briefing volunteers to coordinating the teams that put each event on its feet.',
    'The technical side helps more than people expect. I intern in data science and AI, so I plan in systems, track what is happening and look at the numbers afterwards. Then I open the edit, because an event nobody hears about is only half finished.',
  ],
  facts: [
    ['Studying', 'B.Tech CSE (Data Science), ABES Engineering College, 2024 to 2028'],
    ['Leading', 'Vice President, E-Cell ABESEC'],
    ['Hosting', 'Stand-up comedy, theatre and college events'],
    ['Ranked', 'All India Rank 56 among 4,000+ teams, National Entrepreneurship Challenge, IIT Bombay, 2025'],
    ['Interning', 'Soft Nexis Technologies, Thiranex and CodeAlpha, in data science and AI'],
  ],
}

export const skills = [
  { group: 'Events', items: ['Anchoring and hosting', 'Stage management', 'Event planning', 'Operations', 'Team coordination', 'Volunteer management'] },
  { group: 'Creative', items: ['Video editing', 'Reel editing', 'Storytelling', 'Content creation'] },
  { group: 'Digital', items: ['Social media management', 'Instagram marketing', 'Content strategy', 'Digital promotion'] },
  { group: 'People', items: ['Leadership', 'Communication', 'Public speaking', 'Networking', 'Problem solving'] },
]
export const tools = { list: ['CapCut', 'DaVinci Resolve', 'Claude', 'Canva', 'Google Workspace', 'MS Excel'] }

/* Only real quotes, with permission. Empty = the section is hidden when published. */
export const testimonials = [
  // { quote: '', name: '', role: '' },
]

export const hire = [
  { id: 'event', label: 'Event management', line: 'Hire me to plan it, staff it and run it on the day.' },
  { id: 'host', label: 'Anchoring', line: 'Hire me to host the stage and hold the room.' },
  { id: 'coordination', label: 'Event coordination', line: 'Hire me to run the floor alongside your team.' },
  { id: 'social', label: 'Social media', line: 'Hire me to plan, make and post the content.' },
  { id: 'video', label: 'Video editing', line: 'Hire me to cut the reel, promo or aftermovie.' },
  { id: 'collab', label: 'Collaboration', line: 'Bring an idea. We will work out the rest.' },
]
