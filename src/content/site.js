/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT + LINKS LIVE HERE.
 *  To add a project / certificate / friend / price, edit this file only.
 *
 *  Anything with `todo: true` (or an empty href) renders a "TBD" tag on the
 *  page — fill in the real link and delete `todo` when you have it.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const GH = 'https://github.com/yyzhangggg/yyzhangggg/tree/main'
const REDNOTE_PROFILE = 'https://xhslink.com/m/88ViesB2Tzd'

/* ── Social accounts (shared) ─────────────────────────────────────────────── */
export const social = {
  linkedin:   { icon: 'fab fa-linkedin-in', label: 'LinkedIn',  handle: 'yanying-zhang',   href: 'https://www.linkedin.com/in/yanying-zhang/' },
  github:     { icon: 'fab fa-github',      label: 'GitHub',    handle: 'yyzhangggg',      href: 'https://github.com/yyzhangggg' },
  email:      { icon: 'fas fa-envelope',    label: 'Email',     handle: 'product_sup_wYY@hotmail.com', href: 'mailto:product_sup_wYY@hotmail.com' },
  youtube:    { icon: 'fab fa-youtube',     label: 'YouTube',   handle: 'ML management',   href: 'https://www.youtube.com/playlist?list=PLYagk9yzUzrhY7xTVLS5Tm5vgrJXKyDO5' },

  // The PDF lives in public/; overwrite that file to update it
  resume:     { icon: 'fas fa-file-lines',  label: 'Resume', href: '/Yanying_Zhang_Resume.pdf' },

  // photography
  photoIg:    { icon: 'fab fa-instagram',   label: 'Instagram', handle: '@dumpmylibrary',  href: 'https://www.instagram.com/dumpmylibrary/' },
  photoXhs:   { icon: 'fas fa-camera-retro', label: 'RedNote', href: REDNOTE_PROFILE },

  // art
  rednote:    { icon: 'fas fa-pen-nib',     label: '小红书 RedNote', handle: 'yanying',     href: REDNOTE_PROFILE },
  artIg:      { icon: 'fab fa-instagram',   label: '@7grandma.made7', href: 'https://www.instagram.com/7grandma.made7/' },

  // market
  sweaterIg:  { icon: 'fab fa-instagram',   label: '@7grandma.made7', href: 'https://www.instagram.com/7grandma.made7/' },
  wechat:     { icon: 'fab fa-weixin',      label: 'WeChat',    handle: 'ID TBD',          href: '', todo: true },
}

/** Which accounts show on which page */
export const pageSocials = {
  home:        ['linkedin', 'resume', 'github', 'email'],
  art:         ['artIg', 'email'],
  photography: ['photoIg', 'photoXhs'],
  network:     ['linkedin', 'github', 'rednote', 'email'],
  market:      ['sweaterIg', 'rednote', 'email'],
}

/* ── I. Built — websites & demos ──────────────────────────────────────────── */
export const built = [
  {
    name: 'ValleyRain — Mobile Massage Booking',
    tech: 'React 19 · TypeScript · Django 5 · PostgreSQL · Stripe',
    desc: 'Bilingual (EN/FR) booking platform for in-home massage in Greater Montréal — online booking, Stripe payments, gift cards, guest checkout & customer accounts, admin dashboard.',
    live: 'https://in-home-massage.vercel.app/#/',
    code: '', codePrivate: true,
    short: 'ValleyRain',
    bugDiary: [
      { q: 'Why won\'t refunds refund?', a: 'Taking payments in Stripe\'s sandbox was easy. Getting money back out cleanly was not, so I had to dig into how refunds actually flow through Stripe.' },
      { q: 'Who\'s free at 4 pm?', a: 'Book a therapist 1–3 pm and they\'re blocked until 6 pm: packing up, travelling and recovering add another 3 hours. Booking goes service → location → therapist, so availability is recomputed live from the database — who\'s free, who isn\'t, and from when. The hardest logic in the project.' },
      { q: 'Guest or account?', a: 'Guests can book without signing up; registered customers get an account and their booking history. Two paths that have to land in the same place.' },
      { q: 'Plain-text passwords?!', a: 'Never. Building accounts taught me passwords must be hashed, not stored as-is — one leak and everything is exposed.' },
      { q: 'Forgot "forgot password"', a: 'Password reset and recovery weren\'t in my original design at all. I added them later — my first time building that flow.' },
      { q: 'Who can see what?', a: 'Guest, customer, therapist, admin, developer: five roles, each with different permissions in the app and in GCP. Getting the access layers right took a long time to research.' },
      { q: 'Where did my $200 go?', a: 'The trial phase burned through the entire $200 GCP free credit before launch. Cloud costs are real, even in testing.' },
      { q: 'Whose gift card is it?', a: 'A gift card can go to someone with no account. Where does the balance live, and how does each purchase draw it down correctly? I had to design ownership and redemption from scratch.' },
      { q: 'When do we need the house number?', a: 'My stakeholder works in real estate, so I explained progress the way you\'d build a house. The domain name? That\'s the house number: you only put it up once the building is ready to receive visitors.', story: true },
      { q: 'Why start with the skeleton?', a: 'Why the database and backend before anything you can see? Because first you decide what you\'re building: a skyscraper, a family home or a small villa. Each needs a different frame. You can\'t start with the furnishings and paint.', story: true },
      { q: 'Rainforest or chalet?', a: 'The client wanted to model the brand on an Australian one with a tropical-rainforest look, which makes sense in a hot climate. But this is a local business in Montréal: cold, and culturally French. I proposed the warmth of a chalet and a winter snow cabin, with a French aesthetic, to fit the people actually booking. The client loved a green base, so I kept it, and added warm gold tones to balance it and make the site feel more cozy and relaxing.', story: true },
    ],
  },
  {
    name: 'Ref-Free Health Test Finder',
    tech: 'Next.js · React · Vercel',
    desc: 'Pour les francophones du Québec — self-pay medical tests in Canada & the US that need no referral letter. Keyword search, filters, clinic policies.',
    live: 'https://ref-free-health.vercel.app/',
    code: '', codePrivate: true,
    short: 'Ref-Free',
    bugDiary: [
      { q: 'Can you trust this clinic?', a: 'The goal is the fastest, cheapest path to a self-pay test when you have no referral letter: a US clinic for some people, a drive to Calgary or Ottawa for others. But there\'s no way to automatically verify each source, so every listing needs manual review, and trust is still the hardest part.' },
      { q: 'Cheaper, or faster?', a: 'Illness doesn\'t wait. Mailing a sample and getting results back can take two weeks, but you might need an answer within seven days. Paying more buys speed, and that cost-versus-time trade-off is one I haven\'t been able to solve.' },
      { q: 'A map, but no tickets?', a: 'I added a map to help plan the trip to a clinic, but I can\'t pull in flights or trains, so the most important part of the route is still left to the user.' },
    ],
  },
  {
    name: 'Pet DIY Products & In-Home Pet Shower',
    tech: 'Full-stack · in production',
    desc: 'Pet product DIY service and in-home pet shower booking platform.',
    live: '', code: '', todo: true,
    short: 'Pet DIY',
    bugDiary: [
      { q: 'Where did the last product go?', a: 'The shop grid showed four products per row, but the bottom row before the next page only ever showed three. The last product kept vanishing. It turned out the layout wasn\'t responsive: the page didn\'t reflow its grid to fit the screen size, so the fourth item got cut off.' },
    ],
  },
  {
    name: 'Architecture Art Portfolio',
    tech: 'Web · portfolio',
    desc: 'Portfolio site for architecture artwork.',
    live: '', code: '', todo: true,
    short: 'Architecture Portfolio',
    bugDiary: [
      { q: 'Who\'s allowed to edit this?', a: 'The admin has their own account to upload text and edit images directly on the site. That means every edit has to verify who\'s making it, otherwise anyone could rewrite the page.' },
      { q: 'One template, how many tenants?', a: 'One portfolio template has to serve many tenants, each on their own subdomain. For that, Vercel has to take over the wildcard, but I only wanted to give it that, and keep everything else safely behind Cloudflare\'s proxy. The catch: the wildcard certificate needs an _acme-challenge key that Vercel keeps to itself, so I can\'t copy it into Cloudflare. The way out: NS records in Cloudflare delegate just one subdomain to Vercel, and every tenant lives under *.sub.domain.' },
      { q: 'Why not just use subdomain/filename as the image path?', a: 'That would cause four problems: files with the same name overwrite each other; rename the subdomain and the images break; spaces, Chinese characters and ../ in filenames cause errors; and a path sent by the frontend could write into someone else\'s folder (unauthorized write). So now the server generates the path, in the format t/<tenant id>/photos/<random id>/medium.webp. The path is unique, and renaming doesn\'t break it; when an upload is confirmed, it also checks that the path belongs to the current tenant.' },
      { q: 'Can the original photos go straight on a public CDN?', a: 'No. The originals are full size and still carry EXIF and GPS data (where the photo was taken), and anyone with the link could download them. What I do now: originals stay in a private bucket, and the only public files are WebP versions that have been shrunk and stripped of metadata, at addresses like https://cdn.domain/.... Adding a new user needs no extra setup either.' },
      { q: 'Can I just copy a subdomain middleware?', a: '• A subdomain named admin or api collides with the platform\'s own pages;\n• No support for custom domains;\n• Local development and Vercel preview deployments break;\n• Multi-level subdomains are parsed wrong;\n• /admin on tenant sites isn\'t blocked;\n• The root domain is hard-coded.\n\nThe current proxy.ts handles these: it rewrites to /s/<subdomain>, has a list of reserved slugs, and redirects admin paths back to the main domain.' },
      { q: 'Fixing Render\'s cold start', a: 'Browser → admin (Vercel) → /api forwarding → backend (Render) → Neon / R2\n\nMerge admin and backend into one and switch Django to Next.js, and it can all run on Vercel. Render is no longer needed, and neither is the forwarding.' },
    ],
  },
  {
    name: 'Hiking Club — International Events',
    tech: 'Web · events',
    desc: 'Website for a hiking club running international events.',
    live: '', code: '', todo: true,
    short: 'Hiking Club',
    bugDiary: [
      { q: 'Why won\'t it load in China?', a: 'I build everything from Canada, where Vercel and the usual tools just work. But this hiking club\'s site serves users in China, and none of that stack was reachable there. I had to move development to Tencent Cloud and host it on a new cloud server instead.' },
    ],
  },
  {
    name: 'TicBridge — Autofill Chrome Extension',
    tech: 'Chrome Extension · JavaScript · Google Drive API',
    desc: 'Pulls the latest uploads from Google Drive, merges video chunks and autofills creator portals (TikTok, Rednote, Bilibili) — the final "Post" stays manual.',
    live: '',
    code: 'https://github.com/yyzhangggg/TicBridge',
    short: 'TicBridge',
    bugDiary: [
      { q: 'Why can\'t my popup have round corners?', a: 'Many sites only allow an extension to show a plain square box, and I found it really ugly. To get four rounded corners I had to wrap it in a mask, which turned it into a small window you can close instead of a simple extension popup.' },
      { q: 'Two Google accounts, one key?', a: 'TicBridge keeps listening to a Google Drive and auto-downloads new images as soon as they appear. But it can only watch one Drive at a time: with two Google accounts, it can\'t monitor both. I haven\'t figured out why yet.' },
    ],
  },
]

/* ── II. Code — computer science projects ─────────────────────────────────── */
export const code = [
  { group: 'ML / AI', name: 'CNN Image Classifier', tech: 'PyTorch · TensorFlow', href: `${GH}/ml-ai-projects/PyTorch_Tensorflow_CNN` },
  { group: 'ML / AI', name: 'NLP: Naive Bayes vs BERT', tech: 'Python · BERT', href: `${GH}/ml-ai-projects/Native_Bayes_BERT` },
  { group: 'ML / AI', name: 'Power Plant Output Prediction', tech: 'scikit-learn · RF vs LR', href: `${GH}/ml-ai-projects/ML_modeling_predict_electrical_energy` },
  { group: 'ML / AI', name: 'Qualitative Bankruptcy Regression', tech: 'Python · regression', href: `${GH}/ml-ai-projects/QualitativeBankruptcy_RregressionAnalysis` },
  { group: 'ML / AI', name: 'ML Planning Project', tech: 'planning · search', href: `${GH}/ml-ai-projects/ML%20planning%20project` },
  { group: 'Data', name: 'Insurance Data Analytics', tech: 'R · SQL · Python · 70k rows', href: `${GH}/data-analysis/insurance%20textual%20data%20analytics` },
  { group: 'Data', name: 'Numerical Methods Labs', tech: 'Python · Jupyter', href: `${GH}/data-analysis/numerical-method` },
  { group: 'Systems', name: 'OS Process Scheduler', tech: 'C · pthreads · FCFS/SJF/RR/Aging', href: `${GH}/os-projects-c/P1-Multi_Process_Scheduling` },
  { group: 'Systems', name: 'Shell Memory Management', tech: 'C · paging · shell', href: `${GH}/os-projects-c/P2-Shell_Memory_Management` },
  { group: 'Java', name: 'Chess Sudoku Solver', tech: 'Java · constraints · GUI', href: `${GH}/java-projects/chess-sudoku-solver` },
  { group: 'Java', name: 'Decision Tree Classifier', tech: 'Java', href: `${GH}/java-projects/decision-tree-classifier` },
  { group: 'Java', name: 'Solitaire Cipher', tech: 'Java · cryptography', href: `${GH}/java-projects/solitaire-cipher` },
]

/* ── III. Academic ────────────────────────────────────────────────────────── */
export const academic = {
  education: [
    { name: 'McGill University', meta: 'B.Sc. Computer Science, Minor in Mathematics', year: '2020 – 2025' },
    { name: 'Marianopolis College', meta: 'Health Science & Pure and Applied Mathematics', year: '2018 – 2020' },
  ],
  research: [
    { name: 'Music Therapy · Lab Research Volunteer', meta: 'Supervised by Prof. Joseph Vybihal, McGill CS · 3-person team · CNN facial emotion classification → AI-generated MIDI music to help regulate mood', year: '' },
  ],
  competitions: [
    { name: 'U&AI Camp 12', meta: 'SeeMap: reduce marine pollution & build a sustainable city · open-source mapping', year: '2022 – 2023', href: 'https://www.linkedin.com/in/yanying-zhang/details/projects/' },
    { name: 'Data Science Competition · Personal Creative Approach Award', meta: 'Hosted by UQAM · with McGill Data Squad · insurance company data · R · SQL · Python', year: '', href: 'https://github.com/yyzhangggg/yyzhangggg/tree/main/data-analysis/insurance%20textual%20data%20analytics' },
    { name: 'ICPC Contest', meta: 'Probability modelling · problem solving · Linux', year: '2019', href: 'https://www.linkedin.com/in/yanying-zhang/details/projects/' },
  ],
  certificates: [
    { name: 'Human Factors in AI', meta: 'Duke University · Medical Ethics & AI Ethics', year: 'Jun 2026', href: 'https://www.linkedin.com/in/yanying-zhang/details/certifications/' },
    { name: 'Managing Machine Learning Projects', meta: 'Duke University · Business Impact & Project Management', year: 'Jun 2026', href: 'https://www.linkedin.com/in/yanying-zhang/details/certifications/' },
    { name: 'Machine Learning Foundations for Product Managers', meta: 'Duke University', year: 'May 2026', href: 'https://www.linkedin.com/in/yanying-zhang/details/certifications/' },
    { name: 'Pain Management: The Role of Pain Psychology', meta: 'Stanford Medicine · 1.0 AMA PRA Category 1 Credit', year: 'Jan 2026', href: 'https://www.linkedin.com/in/yanying-zhang/recent-activity/all/' },
    { name: 'Foundations: Data, Data, Everywhere', meta: 'Google · Coursera · Excel & SQL', year: 'Jan 2026', href: 'https://coursera.org/verify/64C2GUP15O3O' },
  ],
  videos: [
    { name: 'ML management walkthrough', meta: 'YouTube playlist', year: '', href: 'https://www.youtube.com/playlist?list=PLYagk9yzUzrhY7xTVLS5Tm5vgrJXKyDO5' },
  ],
}

/* ── Photography ──────────────────────────────────────────────────────────── */
export const photoSeries = [
  { folder: 'backlight', title: 'Back Light', cover: 'images/backlight/0.jpg',
    note: 'Everything reflects some special colour when the sunlight is on its back.' },
  { folder: 'arch', title: 'Architecture', cover: 'images/arch/0.jpg',
    note: 'Lines, rhythm and shadow in built space.' },
  { folder: 'flowers', title: 'Colours', cover: 'images/flowers/0.jpg',
    note: 'The flowers are pretty, but the leaves are prettier.' },
  { folder: 'nature', title: 'Nature', cover: 'images/nature/0.jpg',
    note: '“Changing scenery with each step” — walking through national parks.' },
  { folder: 'city', title: 'City Walk', cover: 'images/city/0.jpg',
    note: 'Streets, strangers, afternoons.' },
  { folder: 'forest', title: 'Forest', cover: 'images/forest/4.jpg',
    note: 'A cathedral where light filters through canopies.' },
]

/* ── Network — friends ────────────────────────────────────────────────────── */
export const friends = [
  { name: 'Luxi', tag: 'Friend', img: 'images/friendships/LUXI.JPG', note: 'A line about Luxi.', href: '', todo: true },
  { name: 'Eno', tag: 'Friend', img: 'images/friendships/eno.jpeg', note: 'A line about Eno.', href: '', todo: true },
]

export const photographyPackages = [
  { id: 'solo', item: 'Solo / Portraits', detail: '1–2 hour session with 9 edited photos. Choose an indoor or outdoor location.', price: '$79.99' },
  { id: 'duo', item: 'Duo / Couple', detail: '2–3 hour session with 9 edited photos for couples, friends, or siblings.', price: '$99.99' },
  { id: 'documentary', item: 'Documentary Coverage', detail: 'Candid photography as you go about your activity or event.', price: '$25/hour' },
]

export const photographyAddOns = [
  { item: 'Additional Retouching', detail: 'Extra photo editing, including detailed retouching.', price: '$5/photo' },
]

/* ── Market — price chart ─────────────────────────────────────────────────── */
export const priceChart = [
  {
    category: 'Hand-knit Sweaters',
    rows: [
      { item: 'Classic pullover', detail: 'Hand-knit, made to order', price: 'TBD', todo: true },
      { item: 'Cardigan', detail: 'Hand-knit, made to order', price: 'TBD', todo: true },
      { item: 'Custom colour / size', detail: 'Message on Instagram', price: 'Quote' },
    ],
  },
  {
    category: 'Photography Sessions',
    rows: [...photographyPackages, ...photographyAddOns],
  },
  {
    category: 'Original Paintings',
    rows: [
      { item: 'Original works', detail: 'Oil · acrylic · pastel · watercolour — see Art', price: 'Inquire' },
    ],
  },
]

export const marketNote =
  'All items are handmade by families — not industrially produced — and may carry small imperfections from manual craftsmanship. Returns are not accepted for perceived imperfections.'
