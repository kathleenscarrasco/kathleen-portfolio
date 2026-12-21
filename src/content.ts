export const profile = {
  first: 'Kathleen', last: 'Carrasco',
  headline: 'Curious about a little bit of everything.',
  intro: 'I study computer science at the University of Illinois Urbana-Champaign. I’m drawn to software engineering, AI, and product design, especially when I can build something my friends would use.',
  resume: '/Kathleen_Carrasco_Resume.pdf',
  email: 'kathleen.s.carrasco@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kathleen-carrasco/',
  github: 'https://github.com/kathleenscarrasco',
  about: [
    'I grew up in Pasadena, Palo Alto, Princeton, Paris, and Evanston. Every move meant being the new kid again. I got comfortable asking questions, making friends, and seeing familiar things from a different perspective. I speak English and French fluently.',
    'My friends and I were talking about how nice it would be to see each other’s closets and remember who borrowed what. That conversation turned into Amario. I got to spend time thinking about clothes and figuring out what happens when two people ask for the same dress.',
    'That’s what I like about building a product. An idea can start in a conversation with friends, and I get to see how far I can take it. It’s also what draws me to entrepreneurship.',
    'Away from my laptop, I play guitar, make ceramics, travel, and snowboard. I also love a long run. I finished the Champaign Half Marathon!'
  ],
  education: 'B.S. in Computer Science · James Scholar · Expected May 2028',
  school: 'University of Illinois Urbana-Champaign'
}

type Project = {
  art: string; name: string; category: string; year: string; detail: string; problem: string; contribution: string
  impact: string; tech: string[]; url?: string; repo?: string; images?: {src: string; alt: string}[]
}

// Add approved screenshots under public/work and reference them in images.
export const projects: Project[] = [
  {
    art:'/work/amario.svg', name:'Amario', category:'Fashion tech', year:'2026',
    problem:'My friends and I wanted to browse each other’s closets without losing track of who had borrowed what.',
    contribution:'I built a private clothing library for friends. You can browse a closet, request an item, and track it through its return. I added real-time updates and conflict checks for overlapping requests.',
    impact:'Code splitting helped cut the initial JavaScript download by 9%, from 188.6 to 171.7 KB compressed. All 56 automated tests passed in that optimization round.',
    detail:'Sharing a closet meant deciding who could see each item. I used Supabase authentication and PostgreSQL row-level security to enforce access in the database. I also optimized image delivery and loaded images on demand.',
    tech:['React','TypeScript','Supabase','PostgreSQL']
  },
  {
    art:'/work/photo.svg', name:'FotoFairy', category:'AI photo curation', year:'2026',
    problem:'Picking a handful of photos gets harder when a camera roll is full of near-duplicates.',
    contribution:'I built a pipeline that checks blur, exposure, and duplicates locally, then uses Gemini to group and rank the remaining photos.',
    impact:'The result is a downloadable collection with a suggested cover and captions.',
    detail:'I kept the quality checks on the device and ran Gemini requests on the server. To control API traffic, I processed 10–20 photos at a time with up to three batches running concurrently. I also developed shared logic for the Expo mobile app.',
    tech:['React','TypeScript','Gemini API','Supabase','Expo'], url:'https://fotofairy.com',
  },
  {
    art:'/work/permit.svg', name:'Chicago Garage Sale Permit Platform', category:'Civic technology', year:'2026',
    problem:'Chicago’s 39th Ward needed a way for residents to apply online and staff to review permits securely.',
    contribution:'I built a guided application and a staff review portal with role-based access, automated emails, and PDF permits.',
    impact:'Applications and approvals now share one system serving a ward of about 50,000 residents.',
    detail:'Residents enter sale details and check eligibility before submitting. Staff have separate permissions to review a request and approve it. Email updates and PDF generation connect those steps without requiring residents to access staff tools.',
    tech:['React','Supabase','SQL'], url:'https://permit.aldermannugent.com'
  },
  {
    art:'/work/network.svg', name:'Northwestern University', category:'Computational network science', year:'2022–23',
    problem:'How do you spot patterns in a social network when each connection can go in either direction?',
    contribution:'At Northwestern’s Institute on Complex Systems, I wrote Python code to find and classify groups of three people.',
    impact:'Plotting the counts revealed recurring patterns in how three people connect.',
    detail:'I treated a group of three as a triangle. I classified each triangle by the direction and sign of its connections, then used pandas and Matplotlib to compare the frequency of each pattern.',
    tech:['Python','NumPy','pandas','Matplotlib']
  },
  {
    art:'/work/recruitment.svg', name:'Alpha Kappa Psi', category:'Recruitment automation', year:'2026',
    problem:'With more than 1,000 applicants, how do reviewers catch missing evaluations?',
    contribution:'As Recruitment Technology Chair, I linked intake forms to a candidate directory and automated validation and score totals.',
    impact:'Reviewers can see which scores are missing before they record a decision.',
    detail:'I connected Google Sheets, Apps Script, and Firebase. I kept score aggregation and missing-score checks separate so reviewers could see whether an evaluation was complete alongside the total.',
    tech:['Google Apps Script','Firebase','Google Sheets']
  }
]

export const experience = [
  ['Jun – Aug 2026','Fermi Strategies','Product & Technology Strategy Intern','I worked with clients to turn their day-to-day processes into web apps, tested them with users, and refined AI prompts and error handling. In an audit of 81 municipal records, I excluded eight non-permits and flagged 35 records for follow-up.'],
  ['Jan 2025 – May 2026','Product Space, University of Illinois','Project Manager / Fellow','Selected as one of 25 fellows from over 400 applicants, I led product discovery with startups and translated interviews into feature priorities.'],
  ['Jun – Aug 2025','Vouch Vault','Product Management Intern','I compared competing products and researched what people needed from their first session. I proposed a gamified onboarding flow and ways to measure signup completion and early retention.'],
  ['Aug 2023 – Jun 2024','FORA','Volunteer Coordinator & Program Management Intern','I coordinated recruitment, training, and onboarding for over 100 tutors supporting a network of more than 4,000 high school students.'],
  ['Nov 2022 – Dec 2023','Northwestern University','Complex Systems Research Assistant','I built Python data pipelines at the Institute on Complex Systems to study patterns in social relationships.']
]
export const leadership = [
  ['Alpha Kappa Psi','Recruitment Technology Chair and Public Relations Chair'],
  ['Illini Mentor Program','Program Officer'],
  ['City of Evanston','I managed a team of more than 40 lifeguards.']
]

export const toolkit = [
  ['Languages', 'Python, TypeScript, JavaScript, C++, SQL'],
  ['Web & mobile', 'React, React Native, Expo, Node.js, Express'],
  ['Data', 'PostgreSQL, Supabase, Firebase, MySQL'],
  ['AI & analysis', 'Gemini API, multimodal AI, NumPy, pandas, Matplotlib'],
  ['Product', 'Figma, user research, roadmapping, user acceptance testing'],
]

// Preview only. Promote individual approved WebPs to public/photos before publishing.
export type Photo = { id: string; caption: string; alt: string; landscape?: boolean }
declare const __PHOTO_FILES__: string[]
function available(photo: Photo) {
  const base = 'IMG_' + photo.id
  return __PHOTO_FILES__.includes(base+'-400.webp') && __PHOTO_FILES__.includes(base+(photo.id==='7473'?'-1200':'-800')+'.webp')
}
export const photos: Photo[] = (import.meta.env.DEV ? [
  {id:'7473', caption:'Personal style', alt:'Kathleen in a patterned jacket and cream trousers on stone steps'},
  {id:'3510', caption:'Guitar by the window', alt:'Playing acoustic guitar beside a window overlooking the water'},
  {id:'2754', caption:'Glaze and clay', alt:'A hand-built ceramic cactus with a glossy green glaze'},
  {id:'4670', caption:'Long runs', alt:'Running along a winding paved trail through open grassland', landscape:true},
  {id:'5303', caption:'Through my lens', alt:'Photographing a river and the city beyond it from above', landscape:true},
  {id:'1691', caption:'Off the beaten path', alt:'Kathleen on a shaded staircase winding through dense green woods'},
] : []).filter(available)

export const journal: Photo[] = (import.meta.env.DEV ? [
  {id:'0648', caption:'Last light', alt:'An orange horizon beyond a snow-covered path'},
  {id:'5248', caption:'In the studio', alt:'A lidded ceramic vessel with a carved wave pattern', landscape:true},
  {id:'5994', caption:'A little wind', alt:'A kite high above the turquoise sea'},
  {id:'7347', caption:'Waterfall walk', alt:'Water falling over layered rock in a green ravine'},
] : []).filter(available)
