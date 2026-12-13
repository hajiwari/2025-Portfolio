import React from 'react'
import { toolsByName } from '../data/tools'

// Tool logo. size="md" is the labelled pill used in the stack marquee; the
// default small size is an icon-only badge with the name as a tooltip.
// Falls back to a letter badge when the tool has no logo or it fails to load.
export default function ToolChip({ name, size = 'sm' }){
  const tool = toolsByName[name]
  const [failed, setFailed] = React.useState(!tool?.icon)
  const mark = failed
    ? <span className="h-4 w-4 rounded bg-brown-900 dark:bg-brown-400 text-[9px] font-bold text-text-cream dark:text-darker-bg flex items-center justify-center">{name[0]}</span>
    : <img src={tool.icon} alt="" className={`h-4 w-4 object-contain ${tool?.invert ? 'dark:invert' : ''}`} loading="lazy" decoding="async" onError={() => setFailed(true)} />

  if (size !== 'md') {
    return (
      <span
        title={name}
        aria-label={name}
        role="img"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-text-brown/15 dark:border-text-cream/15 surface"
      >
        {mark}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-text-brown/15 dark:border-text-cream/15 surface font-medium text-text-brown dark:text-text-cream px-4 py-2 text-sm gap-2">
      {mark}
      {name}
    </span>
  )
}
