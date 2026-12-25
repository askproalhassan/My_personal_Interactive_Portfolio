// src/pages/capabilities.tsx
// Capabilities page — dark canvas with warm gradient accents.

import { container, section, heading } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'

export const Capabilities = () => {
  return (
    <div className={`${section} ${container}`}>
      <h2 className={heading('text-amber-400 mb-6')}>Capabilities</h2>
      <ul className="space-y-3 text-gray-300 max-w-xl">
        {siteConfig.capabilities.map((cap, i) => (
          <li key={i} className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            {cap}
          </li>
        ))}
      </ul>
    </div>
  )
}
