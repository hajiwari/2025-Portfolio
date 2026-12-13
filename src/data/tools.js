// Every tool shown on the site, with its logo URL (null = letter badge).
const devicon = (name, file = `${name}-original`) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${file}.svg`
const simple = (slug) => `https://cdn.simpleicons.org/${slug}`

export const categories = [
  {
    title: 'DEV',
    description: 'Building fast, responsive web apps and the integrations behind them',
    skills: ['Responsive UI', 'React SPAs', 'API integrations', 'WordPress / PHP sites'],
    tools: [
      { name: 'HTML', icon: devicon('html5') },
      { name: 'CSS', icon: devicon('css3') },
      { name: 'JavaScript', icon: devicon('javascript') },
      { name: 'React', icon: devicon('react') },
      { name: 'Vite', icon: simple('vite') },
      { name: 'Framer Motion', icon: simple('framer') },
      { name: 'Tailwind', icon: devicon('tailwindcss') },
      { name: 'Node.js', icon: devicon('nodejs') },
      { name: 'PHP', icon: devicon('php') },
      { name: 'Vue.js', icon: devicon('vuejs') },
      { name: 'Angular', icon: devicon('angularjs') },
      { name: 'Firebase', icon: devicon('firebase') },
      { name: 'Bootstrap', icon: devicon('bootstrap') },
      { name: 'MySQL', icon: devicon('mysql') },
      { name: 'Python', icon: devicon('python') },
      { name: 'Java', icon: devicon('java') },
      { name: 'WordPress', icon: devicon('wordpress'), invert: true },
      { name: 'Apache', icon: devicon('apache') },
      { name: 'Oracle', icon: devicon('oracle') },
      { name: 'GitHub', icon: devicon('github'), invert: true },
      { name: 'Vercel', icon: devicon('vercel'), invert: true },
      { name: 'VS Code', icon: devicon('vscode') },
      { name: 'Claude Code', icon: simple('claude') },
    ],
  },
  {
    title: 'AUTOMATE',
    description: 'Lead pipelines, CRM systems and reporting that run on their own',
    skills: ['Funnels & lead forms', 'Lead routing', 'CRM migration', 'Ad performance reporting'],
    tools: [
      { name: 'GoHighLevel', icon: 'https://play-lh.googleusercontent.com/MAbanjWwLE2Ps3c6ZxUgLE6SMSzwy8PQ5mYvc_Txhn_1zv9gLEEKSsLYqW89y1wGdww' },
      { name: 'Close CRM', icon: '/logos/close.png' },
      { name: 'Meta Ads', icon: simple('meta') },
      { name: 'Google Workspace', icon: devicon('google') },
      { name: 'Google Sheets', icon: '/logos/sheets.png' },
      { name: 'Slack', icon: devicon('slack') },
      { name: 'Stripe', icon: simple('stripe') },
      { name: 'Zapier', icon: '/logos/zapier.svg' },
      { name: 'HubSpot', icon: simple('hubspot') },
      { name: 'Apollo', icon: 'https://cdn.prod.website-files.com/630533bb38a04b2d7788387f/64b93cd388a9fb7db0b08fce_64b157c1d4f47d5d53098ea2_apolli.io%2520logo.jpeg' },
      { name: 'SmartLead AI', icon: 'https://app.smartlead.ai/favicon.ico' },
      { name: 'RB2B', icon: null },
      { name: 'Zendesk', icon: simple('zendesk') },
      { name: 'Tableau', icon: 'https://cdn.worldvectorlogo.com/logos/tableau-software.svg' },
      { name: 'MS Office', icon: 'https://images.icon-icons.com/1156/PNG/512/1486565573-microsoft-office_81557.png' },
    ],
  },
  {
    title: 'DESIGN',
    description: 'Interfaces, ad creatives and visuals that carry one clear message',
    skills: ['Ad creatives', 'Brand identity', 'Illustration', 'Short-form video'],
    tools: [
      { name: 'Figma', icon: devicon('figma') },
      { name: 'Photoshop', icon: devicon('photoshop') },
      { name: 'Lightroom', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Adobe_Photoshop_Lightroom_CC_logo.svg' },
      { name: 'Canva', icon: 'https://img.utdstc.com/icon/431/c6b/431c6be8e8dbb358738980c75c35c56ee8e8c3238089ed9b6f04d295d4008970:200' },
      { name: 'CapCut', icon: 'https://static.vecteezy.com/system/resources/previews/013/948/546/non_2x/capcut-logo-on-transparent-white-background-free-vector.jpg' },
    ],
  },
]

// Lookup by tool name, used wherever a tool chip or logo is shown.
export const toolsByName = Object.fromEntries(categories.flatMap(c => c.tools).map(t => [t.name, t]))
