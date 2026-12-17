const github = 'https://github.com/Ashwin-Iyer1/';

const collection = [
  {
    repo: 'NUSA-Data-Store', title: 'NUSA Data Store', category: 'Mathematics & markets',
    summary: 'Build a Parquet store from FirstRate Data and query stocks, ETFs, futures, crypto, indices, FX, and options with DuckDB, locally or from Vultr Object Storage.',
    tags: ['Python', 'DuckDB', 'Parquet'],
    href: 'https://github.com/NU-Systematic-Alpha/NUSA-Data-Store',
  },
  {
    repo: 'Index-based-Factor-Decomposition', title: 'Equity factor risk model', category: 'Mathematics & markets',
    summary: 'A 15-factor equity model that separates portfolio risk into sector, style, and stock-specific exposures.',
    tags: ['Python', 'TypeScript', 'Risk models'],
    formerSlug: 'factor-risk',
    featured: true,
  },
  {
    repo: 'FourierSeries', title: 'Fourier signal lab', category: 'Mathematics & markets',
    summary: 'An interactive laboratory for Fourier decomposition: draw a waveform, reconstruct it from harmonics, and inspect amplitude, phase, and reconstruction error.',
    tags: ['JavaScript', 'Fourier analysis', 'Numerical methods'],
    formerSlug: 'fourier-lab',
    featured: true,
  },
  {
    repo: 'NUWorks-Co-op-grader', title: 'NUCoop', category: 'Software & systems',
    summary: 'A browser extension that helps students explore co-op roles with transparent skill matching and optional on-device semantic scoring.',
    tags: ['JavaScript', 'ONNX', 'Browser extensions'],
    href: 'https://nucoop.app/',
    formerSlug: 'nucoop',
    featured: true,
  },
  {
    repo: 'Uniden-Firmware-Decompilation-Tool', title: 'Firmware workbench', category: 'Software & systems',
    summary: 'A local browser workbench for inspecting firmware containers, reviewing byte changes, and exporting an auditable result.',
    tags: ['Python', 'JavaScript', 'Binary formats'],
    formerSlug: 'firmware-workbench',
    featured: true,
  },
  {
    repo: 'oura-npm', title: 'Oura visualization library', category: 'Software & systems',
    summary: 'A reusable React library for visualizing Oura data, with a synthetic-data gallery and a loading pipeline that handles independent collections.',
    tags: ['React', 'TypeScript', 'Data visualization'],
    href: 'https://www.npmjs.com/package/oura-stats-visualizer',
    formerSlug: 'oura-visualizer',
  },
  {
    repo: 'FantasyDraft', title: 'Fantasy draft strategy lab', category: 'Mathematics & markets',
    summary: 'A draft board that combines player projections, positional scarcity, roster fit, and a snake-draft schedule to compare picks.',
    tags: ['Python', 'TypeScript', 'Decision models'],
    formerSlug: 'fantasy-draft',
  },
  {
    repo: 'row2reach', title: 'Row2Reach contact studio', category: 'Software & systems',
    summary: 'A desktop tool for cleaning, reviewing, and deduplicating contact lists imported from CSV.',
    tags: ['JavaScript', 'Electron', 'Data validation'],
    formerSlug: 'row2reach',
  },
  {
    repo: 'Equity_Volatility_Strategy', title: 'Event-driven equity volatility', category: 'Mathematics & markets',
    summary: 'NU Systematic Alpha team research on equity option volatility and trading strategies around scheduled events.',
    tags: ['Python', 'Options', 'Backtesting'],
    href: 'https://github.com/ArnMehta11/Equity_Volatility_Strategy',
    formerSlug: 'equity-volatility',
  },
  {
    repo: 'Canvas-Sidebar', title: 'Canvas To-Do Sidebar', category: 'Software & systems',
    summary: 'A Chrome extension that shows Canvas assignments, announcements, course progress, and personal tasks in a sidebar.',
    tags: ['JavaScript', 'Canvas LMS', 'Chrome extensions'],
  },
  {
    repo: 'CS3200-Strava-Project', title: 'Stridez', category: 'Interactive products',
    summary: 'A running app for recording runs and mapping their routes, with posts, comments, groups, friends, and leaderboards.',
    attribution: 'CS 3200 team project · repository by RoboticReaper',
    tags: ['Next.js', 'Flask', 'MySQL'],
    href: 'https://github.com/RoboticReaper/CS3200-Strava-Project',
  },
  {
    repo: 'neuron-explorer', title: 'Neuron explorer', category: 'Machine learning',
    summary: 'An explorer for comparing model rollouts after perturbing individual MLP neurons in Qwen3.5-4B.',
    tags: ['Python', 'Model interpretability', 'Qwen'],
  },
  {
    repo: 'ScottWuCardGame', title: 'Card Target Sprint', category: 'Interactive products',
    summary: 'A timed solo card game where players combine cards with arithmetic to reach a target number.',
    tags: ['Arithmetic', 'Web game'],
  },
  {
    repo: 'MLProjects', title: 'Experiment observatory', category: 'Machine learning',
    summary: 'Inspect the decisions behind a classifier: thresholds, cohorts, errors, and the cost of a false positive.',
    tags: ['Python', 'Evaluation', 'Data leakage'],
  },
  {
    repo: 'TikTok-Video-Creator', title: 'Splitframe video studio', category: 'Software & systems',
    summary: 'Compose two videos, review a frame-exact cut list, and render vertical clips on your own computer.',
    tags: ['Python', 'FFmpeg', 'Media pipelines'],
  },
  {
    repo: 'IVTrading', title: 'Volatility workbench', category: 'Mathematics & markets',
    summary: 'Solve implied volatility, compare it with historical volatility, and inspect covered-call payoffs.',
    tags: ['Numerical methods', 'Options', 'JavaScript'],
  },
  {
    repo: 'studentsdrivesafe', title: 'Road-signal review studio', category: 'Machine learning',
    summary: 'Explore six-channel sensor sequences and run the original saved neural-network weights in a browser worker.',
    tags: ['TensorFlow.js', 'Web Workers', 'Signals'],
  },
  {
    repo: 'PolymarketArbitrage', title: 'Complete-set depth lab', category: 'Mathematics & markets',
    summary: 'Follow both sides of a hypothetical binary market through depth, size, costs, and capital carry.',
    tags: ['Order books', 'Simulation', 'Python'],
  },
  {
    repo: 'GPTvsGeminiTrader', title: 'Model comparison studio', category: 'Mathematics & markets',
    summary: 'Compare frozen stock selections with consistent execution timing, costs, and attribution.',
    tags: ['Experiment design', 'Portfolio math', 'Replay'],
  },
  {
    repo: 'Chess-Bot-using-OpenCV', title: 'Chess vision workbench', category: 'Machine learning',
    summary: 'Turn a board image into a reviewable position, with confidence margins and keyboard correction.',
    tags: ['OpenCV', 'Python', 'Human review'],
  },
  {
    repo: 'Interview-Prep', title: 'Interview rehearsal studio', category: 'Interactive products',
    summary: 'Practice an answer, review it against a rubric, and keep a portable record of your revisions.',
    tags: ['Practice tools', 'State management', 'Accessibility'],
  },
  {
    repo: 'Game-Pigeon-Anagrams', title: 'Anagram atelier', category: 'Interactive products',
    summary: 'Explore a rack of letters, practice hidden solutions, and see which physical tile each answer consumes.',
    tags: ['Tries', 'Web Workers', 'Algorithms'],
  },
  {
    repo: 'Pomodoro-App', title: 'Focus studio', category: 'Interactive products',
    summary: 'Build a focus routine with an inspectable timeline and a companion display for Mentra glasses.',
    tags: ['TypeScript', 'Timers', 'Wearables'],
  },
  {
    repo: 'Email-Writer-with-web-search', title: 'Correspondence research studio', category: 'Interactive products',
    summary: 'Turn saved public page content into source-linked contacts and individually reviewed email drafts.',
    tags: ['Python', 'Parsing', 'Review workflows'],
  },
  {
    repo: 'insta_following_order', title: 'Following atlas', category: 'Interactive products',
    summary: 'Inspect and compare relationship exports while keeping missing dates and partial snapshots visible.',
    tags: ['Data normalization', 'Privacy', 'Comparison'],
  },
  {
    repo: 'insta_confirm_action', title: 'Action guard', category: 'Software & systems',
    summary: 'Explore how a browser extension can pause a request and preserve truthful cancellation behavior.',
    tags: ['Browser extensions', 'HTTP', 'Accessibility'],
  },
  {
    repo: 'Oura-message-bot', title: 'Daily brief explorer', category: 'Interactive products',
    summary: 'Trace a daily wellness summary back to the exact day and source coverage behind each statement.',
    tags: ['API integration', 'Data quality', 'Python'],
  },
  {
    repo: 'openai_merch_bot', title: 'Catalog evidence observatory', category: 'Software & systems',
    summary: 'Compare saved catalog snapshots without confusing missing products, unknown availability, and restocks.',
    tags: ['Parsing', 'Provenance', 'Python'],
  },
  {
    repo: 'ArbitrageFinder', title: 'Settlement lab', category: 'Mathematics & markets',
    summary: 'Allocate one budget across mutually exclusive outcomes and see the net result of each settlement.',
    attribution: 'Fork improvements · upstream daankoning/ArbitrageFinder (GPL-2.0)',
    tags: ['Allocation', 'Numerical parity', 'Fork'],
  },
  {
    repo: 'pm-tradingdesk', title: 'Order-book replay lab', category: 'Mathematics & markets',
    summary: 'Inspect snapshot and delta sequencing, then watch a missing update invalidate an execution preview.',
    attribution: 'Fork improvements · upstream williamhao99/pm-tradingdesk',
    tags: ['Event streams', 'Order books', 'Fork'],
  },
  {
    repo: 'SkyblockSniper', title: 'Auction snapshot review', category: 'Mathematics & markets',
    summary: 'Review comparable auction listings, their identity assumptions, and the effect of fees on a candidate.',
    attribution: 'Fork improvements · upstream csjh/SkyblockSniper',
    tags: ['Data validation', 'Comparables', 'Fork'],
  },
  {
    repo: 'Pothole-detector', title: 'Sensor model inspection toolkit', category: 'Machine learning',
    summary: 'Reproduce saved-weight inference and inspect why overlapping train/test windows can mislead evaluation.',
    tags: ['TensorFlow.js', 'Evaluation', 'CLI'],
  },
  {
    repo: 'ScreenFence', title: 'ScreenFence', category: 'Software & systems',
    summary: 'A Windows tray utility for reserving a focused desktop region, with a reversible setup preview.',
    tags: ['C#', 'Windows', 'Recovery'],
  },
  {
    repo: 'AskGPT', title: 'KOReader reading notebook', category: 'Software & systems',
    summary: 'Ask about a passage and keep selected responses in a searchable, opt-in notebook on the reader.',
    attribution: 'Fork improvements · upstream drewbaumann/AskGPT',
    tags: ['Lua', 'KOReader', 'Fork'],
  },
  {
    repo: 'marketviewr.koreader', title: 'Market view for KOReader', category: 'Software & systems',
    summary: 'A monochrome market chart with real ticker and range controls, designed for a reading device.',
    tags: ['Lua', 'Charts', 'KOReader'],
  },
  {
    repo: 'sushi-showdown', title: 'Sushi showdown', category: 'Interactive products',
    summary: 'A shared score table with an immediately usable practice room and a display view for the whole table.',
    tags: ['React', 'PostgreSQL', 'Cloudflare'],
  },
  {
    repo: 'Northeastern-Co-op-Prestige-Hunt', title: 'Pairwise preference lab', category: 'Interactive products',
    summary: 'Explore how pairwise choices change a ranking, with an offline fictional dataset for experimentation.',
    tags: ['Elo', 'Transactions', 'Next.js'],
  },
  {
    repo: 'homereadypro', title: 'HomeReady scenario planner', category: 'Interactive products',
    summary: 'Compare housing-payment scenarios and inspect the inputs behind the monthly estimate.',
    attribution: 'HackUTD team: Dhyan, Ashwin, Spandan · scenario studio extension',
    tags: ['React', 'Scenario modeling', 'Hackathon'],
  },
  {
    repo: '7110A-Website', title: '7110A robotics archive', category: 'Robotics & archives',
    summary: 'Explore the team’s original CAD models and sketch an educational autonomous route.',
    attribution: '7110A team archive · original team attribution retained',
    tags: ['Three.js', 'Blockly', 'Team robotics'],
  },
  {
    repo: '7110A_Code', title: 'Drivetrain & control lab', category: 'Robotics & archives',
    summary: 'Replay motor commands and examine differential-drive geometry and heading-control assumptions.',
    attribution: 'Archived team code, including KDalela · separate educational companion',
    tags: ['Control systems', 'Kinematics', 'Team robotics'],
  },
  {
    repo: 'tiktodv4', title: 'Retry & scheduling lab', category: 'Software & systems',
    summary: 'A maintained offline successor for studying retry behavior and bounded scheduling on a virtual clock.',
    attribution: 'Fork history · kangoka/tiktodv3; new local educational successor',
    tags: ['Scheduling', 'Retry logic', 'Simulation'],
  },
  {
    repo: 'ReactPortfolio', title: 'Earlier portfolio archive', category: 'Robotics & archives',
    summary: 'An earlier portfolio preserved as a navigable record of projects and design evolution.',
    tags: ['React', 'Archive', 'Information design'],
  },
  {
    repo: 'NextJS-Portfolio', title: 'This portfolio', category: 'Reference & publishing',
    summary: 'A Next.js portfolio covering software, research, and engineering work.',
    tags: ['Next.js', 'React', 'Playwright'],
  },
  {
    repo: 'resume', title: 'Résumé source & publication', category: 'Reference & publishing',
    summary: 'The public résumé source, with a reproducible publication path and a readable companion view.',
    tags: ['LaTeX', 'Publishing', 'Reference'],
    href: 'https://ashwin-iyer1.github.io/resume/docs/',
  },
  {
    repo: 'Ashwin-Iyer1', title: 'GitHub profile', category: 'Reference & publishing',
    summary: 'A concise entry point to the public work, with links to projects and source.',
    tags: ['Documentation', 'Attribution', 'Reference'],
  },
];

export const projects = collection.map(project => ({
  ...project,
  id: project.repo.toLowerCase(),
  href: project.href ?? github + project.repo,
}));

export const featuredProjects = projects.filter(project => project.featured);

export const projectRedirects = projects.filter(project => project.formerSlug).map(project => ({
  source: `/projects/${project.formerSlug}`,
  destination: project.href,
  permanent: true,
}));

export const projectCategories = [
  'All disciplines',
  'Mathematics & markets',
  'Machine learning',
  'Software & systems',
  'Interactive products',
  'Robotics & archives',
  'Reference & publishing',
];
