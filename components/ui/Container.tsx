import type { ReactNode } from 'react'
import { cx } from './cx'

type ContainerProps = {
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav' | 'dl' | 'ul' | 'ol'
  className?: string
  id?: string
  children?: ReactNode
}

/** The one page width (max 1200px, 20px/32px gutters; 16px at <=768px) shared by nav, sections and footer. */
export default function Container({ as: Tag = 'div', className, id, children }: ContainerProps) {
  return (
    <Tag id={id} className={cx('section-container', className)}>
      {children}
    </Tag>
  )
}
