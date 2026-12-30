import { useTranslation } from 'react-i18next'

type Props = {
  /** chip: header chip tab · card: note card / school card tab · cell: Compare cell tab · banner: Start Here banner tab · tag: side contents tag */
  variant: 'chip' | 'card' | 'cell' | 'banner' | 'tag'
  /** The home page's school card says "New school", so it reads to a first-time visitor. */
  school?: boolean
}

const CLASS: Record<Props['variant'], string> = {
  chip: 'nf-tab',
  card: 'nf-tab nf-tab-card',
  cell: 'nf-tab nf-tab-cell',
  banner: 'nf-tab nf-tab-card nf-tab-banner',
  tag: 'nf-tag',
}

/**
 * The NEW flag (plan `newflags`, design page "New Research Area Flag Options").
 * Real text, never a pseudo-element, and not aria-hidden, so a screen reader
 * reads "New, School at a Glance". It does no date logic: the caller decides
 * with the lookups in src/lib/newContent.ts.
 */
export function NewFlag({ variant, school }: Props) {
  const { t } = useTranslation()
  return <span className={CLASS[variant]}>{t(school ? 'newFlag.newSchool' : 'newFlag.new')}</span>
}
