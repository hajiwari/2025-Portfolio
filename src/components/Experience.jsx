import React from 'react'
import { motion } from 'framer-motion'
import ToolChip from './ToolChip'

// Tools listed per role only where the work itself shows them; add the rest.
const experiences = [
  {
    title: 'Implementation Specialist',
    company: 'Social Media Agency · Remote, US',
    year: 'Apr 2025 — Present',
    icon: null,
    description: 'Launch and run the marketing back end for 50+ clients: funnels, lead routing, CRM migration and weekly ROAS reporting.',
    tools: ['GoHighLevel', 'Close CRM', 'Meta Ads', 'Google Sheets', 'Slack', 'Stripe'],
  },
  {
    title: 'Technical Associate',
    companies: [
      {
        company: 'Reed Elsevier Philippines · Quezon City',
        year: 'Jul 2024 — Sep 2025',
        icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAF2Zflk8QSG1GXcNI1hMhXOfkdyfdI2O81Q&s',
      },
      {
        company: 'Concentrix · Makati',
        year: 'Feb 2024 — Jul 2024',
        icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJeJhkP_dt5zB6XcJfi0h9rM4BRwvMHJd6Pg&s',
      },
    ],
    description: 'Primary point of contact for technical requests; streamlined team workflows through process fixes and turned technical findings into reports that tied IT work to business goals.',
    tools: [],
  },
  {
    title: 'Web Developer Intern',
    company: "Employees' Compensation Commission · Makati",
    year: 'Mar 2024 — Jul 2024',
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyF0erjo7-Q2ME1qcMcBaM3m74WCS1sGuEDQ&s',
    description: 'Built and maintained the agency site, shipping features to spec with a senior developer.',
    tools: ['WordPress', 'PHP', 'MySQL', 'Apache'],
  },
  {
    title: 'Graphic Designer',
    company: 'Haji Graphics · Pangasinan',
    year: 'Jan 2019 — Oct 2022',
    icon: null,
    description: 'Designed logos and marketing collateral for local businesses, from brief to print.',
    tools: [],
  },
  {
    title: 'Event Designer',
    company: 'Hotel & Restaurant Company · Pangasinan',
    year: 'Feb 2018 — Sep 2021',
    icon: null,
    description: 'Created event branding and signage, and ran visual setup on site with planners.',
    tools: [],
  },
]

// Two columns around a center gutter: the page's scroll line runs down it.
export default function Experience(){
  return (
    <section id="experience" className="relative py-14">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-heading font-bold tracking-wide text-text-brown dark:text-text-cream md:w-1/2 md:pr-14 md:text-right">WORK EXPERIENCE</h2>

        <ol className="mt-8 space-y-6">
          {experiences.map((job, idx) => (
            <motion.li
              key={`${job.company}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-2 md:grid-cols-2 md:gap-x-24"
            >
              <div className="md:text-right">
                <h3 className="text-lg md:text-xl font-heading font-semibold tracking-wide text-brown-400">{job.title}</h3>
                {(job.companies || [job]).map(c => (
                  <div key={c.company} className="mt-1 first:mt-0">
                    <p className="text-sm text-text-brown dark:text-text-cream/80">{c.company}</p>
                    <div className="mt-0.5 flex items-center gap-2 md:justify-end">
                      {c.icon && <img src={c.icon} alt="" className="h-5 w-5 rounded-full object-cover" loading="lazy" />}
                      <p className="text-xs text-text-gray dark:text-text-cream/60">{c.year}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="md:pt-1">
                <p className="text-sm md:text-[15px] leading-relaxed text-text-brown dark:text-text-cream/90">{job.description}</p>
                {job.tools.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {job.tools.map(t => <ToolChip key={t} name={t} />)}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
