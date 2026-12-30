import { useTranslation } from 'react-i18next'
import { CATEGORIES } from '../../data/startWizard.ts'
import { isPageNew } from '../../lib/newContent.ts'
import { toStart } from '../../lib/router.ts'
import { NewFlag } from '../NewFlag.tsx'
import { Compass, Icon } from './icons.tsx'

/**
 * The home page's way into the Start Here wizard. The whole banner is one link; the
 * delegated click handler (src/lib/analytics.ts) keeps it in the app and counts it.
 *
 * NEW leaves by itself after 30 days. BETA has no end date: it stays until the user asks
 * for it to come off (user, 2026-12-29).
 */
export function StartBanner() {
  const { t } = useTranslation()
  return (
    <a className="wz-entry" href={toStart()}>
      <span className="wz-stripe" aria-hidden="true">
        {CATEGORIES.map((c) => <i key={c} className={`wz-c-${c}`} />)}
      </span>
      <span className="wz-flags">
        {isPageNew('start') && <NewFlag variant="banner" />}
        <span className="nf-tab nf-tab-card nf-tab-banner wz-beta">{t('home.startBeta')}</span>
      </span>
      <span className="wz-entry-icon"><Compass /></span>
      <span className="wz-entry-text">
        <span className="wz-entry-title">{t('home.startTitle')}</span>
        <span className="wz-entry-sub">{t('home.startText')}</span>
      </span>
      <span className="wz-entry-go">{t('home.startCta')}<Icon name="arrow" /></span>
    </a>
  )
}
