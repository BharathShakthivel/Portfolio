import type { ReactNode } from 'react'
import { cv } from '@/content/site'

type CvDownloadLinkProps = {
  className?: string
  children?: ReactNode
  onClick?: () => void
}

export function CvDownloadLink({
  className,
  children = 'Download CV',
  onClick,
}: CvDownloadLinkProps) {
  if (!cv.fileName) return null

  return (
    <a
      href={`/cv/${cv.fileName}`}
      download={cv.downloadFileName}
      className={className}
      onClick={onClick}
    >
      {children}
    </a>
  )
}
