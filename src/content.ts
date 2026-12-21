export const profile = {
  first: 'Kathleen', last: 'Carrasco',
  intro: 'I study computer science at the University of Illinois Urbana-Champaign. I’m especially interested in AI, software engineering, and product development.',
  resume: '/Kathleen_Carrasco_Resume.pdf',
  email: 'kathleen.s.carrasco@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kathleen-carrasco/',
  github: 'https://github.com/kathleenscarrasco',
  about: [
    'I grew up in Pasadena, Palo Alto, Princeton, Paris, and Evanston. Each move taught me to find my footing somewhere new and made me curious about how other people see the world. I speak English and French fluently.',
    'What draws me to entrepreneurship is getting to take an idea from a conversation to working software. I combined my love of fashion and technology in Amario, an app that lets friends browse each other’s closets and borrow clothes.',
    'I love long runs and finished the Champaign Half Marathon. I also play guitar, make ceramics, snowboard, and enjoy putting outfits together.'
  ],
  education: 'B.S. in Computer Science · James Scholar · Expected May 2028',
  school: 'University of Illinois Urbana-Champaign'
}

type Project = {
  art: string; name: string; category: string; year: string; problem: string; contribution: string
  impact: string; tech: string[]; url?: string; repo?: string; images?: {src: string; alt: string}[]
}

// Add approved screenshots under public/work and reference them in images.
export const projects: Project[] = [
  {
    art:'/work/amario.svg', name:'Amario', category:'Fashion tech', year:'2026',
    problem:'Friends need a private way to see what they can borrow and keep track of who has each piece.',
    contribution:'I built private digital closets where friends can browse clothes, request a piece, and track returns. I also added real-time updates and checks for conflicting requests.',
    impact:'I split the code into smaller bundles and reduced the initial JavaScript download by 9%, from 188.6 KB to 171.7 KB compressed. All 56 automated tests passed.',
    tech:['React','TypeScript','Supabase','PostgreSQL']
  },
  {
    art:'/work/photo.svg', name:'FotoFairy', category:'AI photo curation', year:'2026',
    problem:'A camera roll full of near-duplicates makes it hard to pick a cohesive set of photos.',
    contribution:'I built local checks for blur, exposure, and duplicates, then used Gemini on the server to rank and group photos. I limited processing to three simultaneous batches of 10–20 photos each.',
    impact:'People can go from a crowded camera roll to a curated ZIP download with a suggested cover photo and captions.',
    tech:['React','TypeScript','Gemini API','Supabase','Expo'], url:'https://fotofairy.com',
  },
  {
    art:'/work/permit.svg', name:'Chicago Garage Sale Permit Platform', category:'Civic technology', year:'2026',
    problem:'Residents of Chicago’s 39th Ward needed a way to apply online while staff needed a secure review process.',
    contribution:'I built a step-by-step application for residents to enter sale details and review eligibility. I added role-based access for staff and automated email updates and PDF generation.',
    impact:'In a ward of about 50,000 residents, people can now apply online and staff can review and approve requests in the same system.',
    tech:['React','Supabase','SQL'], url:'https://permit.aldermannugent.com'
  },
  {
    art:'/work/network.svg', name:'Northwestern University', category:'Computational network science', year:'2022–23',
    problem:'What patterns emerge when we look at social connections in groups of three?',
    contribution:'I wrote Python code to find triangles in social networks and classify them by the direction and sign of each connection.',
    impact:'Counting and plotting each type of triangle let me compare which patterns recurred across the network.',
    tech:['Python','NumPy','pandas','Matplotlib']
  },
  {
    art:'/work/recruitment.svg', name:'Alpha Kappa Psi', category:'Recruitment automation', year:'2026',
    problem:'Recruitment teams needed to track applicants, spot missing evaluations, and coordinate decisions.',
    contribution:'I connected intake forms to a candidate directory, validated entries, and automated score totals and decision tracking.',
    impact:'Reviewers can spot missing scores before making decisions, even with over 1,000 applicants to track.',
    tech:['Google Apps Script','Firebase','Google Sheets']
  }
]

export const experience = [
  ['Jun – Aug 2026','Fermi Strategies','Product & Technology Strategy Intern','I shipped full-stack apps and AI workflows with clients. In an audit of 81 municipal records, I excluded eight non-permits and flagged 35 records for follow-up.'],
  ['Jan 2025 – May 2026','Product Space, University of Illinois','Project Manager / Fellow','Selected as one of 25 fellows from over 400 applicants, I led product discovery with startups and translated interviews into feature priorities.'],
  ['Jun – Aug 2025','Vouch Vault','Product Management Intern','I researched consumer needs and competitors, then proposed onboarding features and ways to measure activation and retention.'],
  ['Aug 2023 – Jun 2024','FORA','Volunteer Coordinator & Program Management Intern','I coordinated recruitment, training, and onboarding for over 100 tutors supporting a network of more than 4,000 high school students.'],
  ['Nov 2022 – Dec 2023','Northwestern University','Complex Systems Research Assistant','I analyzed social networks at the Institute on Complex Systems.']
]
export const leadership = [
  ['Alpha Kappa Psi','Recruitment Technology Chair and Public Relations Chair'],
  ['Illini Mentor Program','Program Officer']
]
