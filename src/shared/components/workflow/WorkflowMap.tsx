import { useEffect, useRef, useState } from 'react'
import { ToolNode } from './ToolNode'
import type { ToolNodeSize } from './ToolNode'

const MAX_TOOLS_PER_ROW = 4

const WORKFLOW_STYLES = {
  lg: {
    nodeWidth: 48,
    arrowWidth: 8,
    gap: 20,
    rowGap: 'gap-8px',
    arrowSize: 'w-2 h-2.5',
    itemGap: 'gap-20px',
  },
  sm: {
    nodeWidth: 24,
    arrowWidth: 4,
    gap: 8,
    rowGap: 'gap-4px',
    arrowSize: 'w-1 h-1.25',
    itemGap: 'gap-8px',
  },
} as const

export interface WorkflowTool {
  id: string | number
  name: string
  logo?: string
  alt?: string
}

export interface WorkflowMapProps {
  tools: WorkflowTool[]
  size?: ToolNodeSize
  className?: string
}

interface WorkflowArrowProps {
  size: ToolNodeSize
  reversed?: boolean
}

const WorkflowArrow = ({ size, reversed = false }: WorkflowArrowProps) => {
  return (
    <svg
      viewBox="0 0 8 10"
      fill="currentColor"
      aria-hidden="true"
      className={[
        'shrink-0 text-neutral-600',
        WORKFLOW_STYLES[size].arrowSize,
        reversed ? 'rotate-180' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <path d="M0 0.4 Q0 0 0.4 0.25 L7.6 4.6 Q8.2 5 7.6 5.4 L0.4 9.75 Q0 10 0 9.6 Z" />
    </svg>
  )
}

export const WorkflowMap = ({ tools, size = 'lg', className = '' }: WorkflowMapProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  const [toolsPerRow, setToolsPerRow] = useState(MAX_TOOLS_PER_ROW)

  const styles = WORKFLOW_STYLES[size]

  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    const updateLayout = () => {
      const availableWidth = container.clientWidth

      const connectorWidth = styles.arrowWidth + styles.gap * 2

      const count = Math.floor(
        (availableWidth + connectorWidth) / (styles.nodeWidth + connectorWidth),
      )

      setToolsPerRow(Math.max(1, Math.min(MAX_TOOLS_PER_ROW, count)))
    }

    updateLayout()

    const observer = new ResizeObserver(updateLayout)

    observer.observe(container)

    return () => observer.disconnect()
  }, [styles])

  const rows = Array.from({ length: Math.ceil(tools.length / toolsPerRow) }, (_, index) =>
    tools.slice(index * toolsPerRow, (index + 1) * toolsPerRow),
  )

  const connectorWidth = styles.arrowWidth + styles.gap * 2

  const visibleColumns = Math.min(tools.length, toolsPerRow)

  const rowWidth =
    visibleColumns * styles.nodeWidth + Math.max(0, visibleColumns - 1) * connectorWidth

  return (
    <div ref={containerRef} className={['w-full min-w-0', className].filter(Boolean).join(' ')}>
      {tools.length > 0 && (
        <div
          role="list"
          aria-label="AI 도구 실행 순서"
          className={['flex max-w-full flex-col', styles.rowGap].join(' ')}
          style={{ width: rowWidth }}
        >
          {rows.map((row, rowIndex) => {
            const reversed = rowIndex % 2 === 1

            return (
              <div
                key={rowIndex}
                role="presentation"
                className={[
                  'flex items-center',
                  styles.itemGap,
                  reversed ? 'flex-row-reverse' : 'flex-row',
                ].join(' ')}
              >
                {row.map((tool, toolIndex) => (
                  <div
                    key={tool.id}
                    role="listitem"
                    className={[
                      'flex shrink-0 items-center',
                      styles.itemGap,
                      reversed ? 'flex-row-reverse' : 'flex-row',
                    ].join(' ')}
                  >
                    <ToolNode name={tool.name} logo={tool.logo} alt={tool.alt} size={size} />

                    {toolIndex < row.length - 1 && (
                      <WorkflowArrow size={size} reversed={reversed} />
                    )}
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
