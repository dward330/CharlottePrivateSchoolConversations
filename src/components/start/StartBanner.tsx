import { useTranslation } from 'react-i18next'
import { CATEGORIES } from '../../data/startWizard.ts'
import { isPageNew } from '../../lib/newContent.ts'
import { toStart } from '../../lib/router.ts'
import { NewFlag } from '../NewFlag.tsx'
import { Compass, Icon } from './icons.tsx'

/**
 * The home page's way into the Start Here wizard. The whole banner is one link; the
 * delegated click handler (src/lib/analytics.ts) keeps it in the app and counts it.
 */
export function StartBanner() {
  const { t } = useTranslation()
  return (
    <a className="wz-entry" href={toStart()}>
      <span className="wz-stripe" aria-hidden="true">
        {CATEGORIES.map((c) => <i key={c} className={`wz-c-${c}`} />)}
      </span>
      {isPageNew('start') && <NewFlag variant="banner" />}
      <span className="wz-entry-icon"><Compass /></span>
      <span className="wz-entry-text">
        <span className="wz-entry-title">{t('home.startTitle')}</span>
        <span className="wz-entry-sub">{t('home.startText')}</span>
      </span>
      <span className="wz-entry-go">{t('home.startCta')}<Icon name="arrow" /></span>
    </a>
  )
}
