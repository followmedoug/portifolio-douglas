import { useRef } from 'react'

interface LogoLoopProps {
  items: { name: string; logo: string; invert?: boolean }[]
  speed?: number
  direction?: 'left' | 'right'
  pauseOnHover?: boolean
  className?: string
}

export function LogoLoop({
  items,
  speed = 40,
  direction = 'left',
  pauseOnHover = true,
  className = '',
}: LogoLoopProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  // Duplicar os itens para loop contínuo
  const doubled = [...items, ...items]

  return (
    <div
      className={`relative w-full ${className}`}
      style={
        {
          '--duration': `${speed}s`,
          '--direction': direction === 'left' ? 'normal' : 'reverse',
        } as React.CSSProperties
      }
    >
      {/* overflow-hidden apenas horizontal, deixando espaço vertical para o hover:scale */}
      <div style={{ overflowX: 'hidden', overflowY: 'visible' }}>
        <div
          ref={trackRef}
          className={`flex w-max gap-10 py-3 ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
          style={{
            animation: `logo-loop-scroll var(--duration) linear infinite var(--direction)`,
          }}
        >
          {doubled.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex flex-col items-center gap-3 min-w-20"
            >
              <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center shadow-sm p-2 transition-transform duration-200 hover:scale-110">
                <img
                  src={item.logo}
                  alt={item.name}
                  className="w-8 h-8 object-contain"
                  style={item.invert ? { filter: 'invert(1)' } : undefined}
                  loading="lazy"
                />
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap font-medium">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
