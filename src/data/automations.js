// The five services. Each one is drawn as a GoHighLevel-style workflow by
// GhlWorkflow.jsx; step names say what the step is for, not the GHL action.
//
// trigger: { type, title, sub, filters? }
// steps:   [{ type, title }]               linear actions after the trigger
// branch:  { title, run, branches: [{ name, rule, steps[] }] }
//          `run` is the index of the branch the demo contact takes.
//
// Action types (icon + color in GhlWorkflow): form, contact, tag, notify,
// email, sms, wait, condition, opportunity, webhook, code, sheets, slack,
// goto, calendar, payment, workflow, doc, schedule

export const automations = [
  {
    id: 'funnel',
    title: 'Funnel & lead form launches',
    summary: 'Industry funnels and Meta lead forms launched from tested templates, with follow-up already running on day one.',
    tools: ['GoHighLevel', 'Meta Ads'],
    trigger: { type: 'form', title: 'New lead comes in', sub: 'From a Meta lead form' },
    steps: [
      { type: 'contact', title: 'Save the lead' },
      { type: 'tag', title: 'Mark as new lead' },
      { type: 'notify', title: 'Alert the sales team' },
      { type: 'opportunity', title: 'Add to the pipeline' },
      { type: 'sms', title: 'Text the booking link' },
      { type: 'wait', title: 'Give them time to book' },
    ],
    branch: {
      title: 'Did they book?',
      run: 0,
      branches: [
        { name: 'Booked', rule: 'Call is on the calendar', steps: [{ type: 'tag', title: 'Mark as booked' }, { type: 'opportunity', title: 'Move to booked' }] },
        { name: 'Not yet', rule: 'No call booked', steps: [{ type: 'email', title: 'Follow-up email' }, { type: 'wait', title: 'Wait a day' }, { type: 'sms', title: 'Reminder text' }] },
      ],
    },
    details: {
      trigger: 'A prospect submits the Meta lead form on any of the client’s ads.',
      steps: [
        'The contact is created or updated, tagged as a new lead, and the team gets an internal notification.',
        'The opportunity lands in the “New Lead” stage so sales sees it at once.',
        'An SMS with the booking link goes out while intent is highest.',
        'After five minutes the workflow checks whether they booked.',
        'Booked leads move to “Booked”; everyone else gets an email and a next-day SMS nudge.',
      ],
      outcome: 'Every lead gets a reply in seconds and a follow-up path, without anyone watching the inbox.',
    },
  },
  {
    id: 'routing',
    title: 'Lead routing & alerts',
    summary: 'Every new lead lands in the CRM, the right sheet and the right Slack channel within seconds, with attribution attached.',
    tools: ['GoHighLevel', 'Google Sheets', 'Slack', 'Zapier'],
    trigger: { type: 'form', title: 'New lead comes in', sub: 'From a funnel form' },
    steps: [
      { type: 'code', title: 'Find the ad it came from' },
      { type: 'sheets', title: 'Log it in the lead sheet' },
      { type: 'webhook', title: 'Update the dashboard' },
    ],
    branch: {
      title: 'Route by service',
      run: 1,
      branches: [
        { name: 'Home services', rule: 'Windows, HVAC', steps: [{ type: 'slack', title: 'Alert home team' }, { type: 'tag', title: 'Tag for reports' }] },
        { name: 'Plumbing', rule: 'Water, repipes', steps: [{ type: 'slack', title: 'Alert plumbers' }, { type: 'tag', title: 'Tag for reports' }] },
      ],
    },
    details: {
      trigger: 'A new lead comes in from a funnel form or a Meta lead form.',
      steps: [
        'Custom code reads the UTM source, ad set and ad, so every lead traces back to the creative that won it.',
        'A row is created in the client’s lead tracker with fields mapped per industry.',
        'A webhook pings the ops dashboard the moment the lead lands.',
        'The workflow branches on the service requested and posts a formatted Slack alert to the right channel.',
        'The contact is tagged by service for reporting later.',
      ],
      outcome: 'Sales sees a complete, attributed lead in Slack seconds after it submits, and the sheet stays clean.',
    },
  },
  {
    id: 'crm',
    title: 'CRM setup & migration',
    summary: 'Pipelines, statuses and custom fields set up so reps find anyone fast, then moved cleanly when you switch CRMs.',
    tools: ['Close CRM', 'GoHighLevel', 'HubSpot'],
    trigger: { type: 'opportunity', title: 'Deal is won', sub: 'In the sales pipeline' },
    steps: [
      { type: 'webhook', title: 'Look up the lead in Close' },
    ],
    branch: {
      title: 'Already in Close?',
      run: 1,
      branches: [
        { name: 'Found', rule: 'Lead already exists', steps: [{ type: 'contact', title: 'Link records' }] },
        { name: 'Missing', rule: 'Lead not in Close', steps: [{ type: 'webhook', title: 'Create in Close' }, { type: 'contact', title: 'Link records' }] },
      ],
    },
    tail: [
      { type: 'doc', title: 'Create client doc' },
      { type: 'workflow', title: 'Start onboarding' },
      { type: 'notify', title: 'Tell the team' },
    ],
    details: {
      trigger: 'A deal is marked won, or a team is moving its records into a new CRM.',
      steps: [
        'Lead statuses, pipelines and custom fields are mapped one to one, so no record lands in limbo.',
        'On every won deal, a webhook looks the lead up in Close and creates it if it is missing.',
        'The contact is updated with the Close ID so both systems stay linked.',
        'A central client doc is created and the contact enters the onboarding workflow.',
        'The team gets a notification that a new client has signed.',
      ],
      outcome: 'Reps switch over without losing a contact, and onboarding starts the moment a deal closes.',
    },
  },
  {
    id: 'reporting',
    title: 'Reporting & scoreboards',
    summary: 'Weekly scoreboards from ad spend to closed deals, so decisions come from numbers instead of gut feel.',
    tools: ['Google Sheets', 'Meta Ads', 'Slack'],
    trigger: { type: 'schedule', title: 'Every Monday morning', sub: 'Weekly schedule' },
    steps: [
      { type: 'webhook', title: 'Pull last week’s ad spend' },
      { type: 'code', title: 'Match leads to closed deals' },
      { type: 'sheets', title: 'Update the scoreboard' },
    ],
    branch: {
      title: 'Is ROAS on target?',
      run: 0,
      branches: [
        { name: 'On target', rule: 'ROAS above 3x', steps: [{ type: 'slack', title: 'Post the summary' }] },
        { name: 'Below target', rule: 'ROAS under 3x', steps: [{ type: 'slack', title: 'Flag the account' }, { type: 'notify', title: 'Alert the manager' }] },
      ],
    },
    details: {
      trigger: 'A scheduler fires every Monday morning.',
      steps: [
        'Last week’s ad spend and lead counts are pulled from Meta.',
        'Custom code matches each lead to its booked call and closed deal, by email first and phone second.',
        'The scoreboard row updates cost per lead, show rate, close rate and ROAS.',
        'If ROAS is on target a summary posts to Slack; if not, the account is flagged for review.',
      ],
      outcome: 'Everyone starts the week looking at the same numbers, and problems show up within days instead of months.',
    },
  },
  {
    id: 'payments',
    title: 'Websites & payments',
    summary: 'Fast, responsive sites and the payment links behind them, wired into the same CRM as everything else.',
    tools: ['React', 'Vercel', 'WordPress', 'Stripe'],
    trigger: { type: 'payment', title: 'Client pays', sub: 'Through a Stripe link' },
    steps: [
      { type: 'opportunity', title: 'Mark the deal won' },
      { type: 'tag', title: 'Mark as client' },
      { type: 'email', title: 'Send the welcome email' },
      { type: 'workflow', title: 'Start onboarding' },
      { type: 'slack', title: 'Tell the team' },
    ],
    details: {
      trigger: 'A visitor picks a package and pays through a prefilled payment link.',
      steps: [
        'The payment is received from Stripe with the contact already matched.',
        'The opportunity is moved to “Won” and the contact is tagged as a client.',
        'An onboarding email goes out with next steps and the access checklist.',
        'The contact enters the onboarding workflow and the team is told in Slack.',
      ],
      outcome: 'Payment, CRM and onboarding stay in sync, with no copying between tabs.',
    },
  },
]
