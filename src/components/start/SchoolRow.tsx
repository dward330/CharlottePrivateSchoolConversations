import { Fragment } from 'react'
import type { Row } from '../../lib/startMatch.ts'
import { toSchool } from '../../lib/router.ts'
import { money } from '../../lib/format.ts'
import { SchoolBadge } from '../SchoolBadge.tsx'
import type { StartWords } from './words.ts'

type Props = {
  words: StartWords
  row: Row
  place: number
  /** The Lowest tuition list is ordered by price, so the price is its headline. */
  priceLeads: boolean
}

/** One school on a result list: what earned its place, and what we could not check. */
export function SchoolRow({ words, row, place, priceLeads }: Props) {
  const { w } = words
  const { school, price, note, fit } = row
  const about = [...words.about(school), ...(price && !priceLeads ? [words.price(price)] : [])]
  const headline = priceLeads && price ? w('price.short', { amount: money(price.amount) }) : row.headline && words.fact(row.headline)
  return (
    <li className="wz-res">
      <span className="wz-res-n">{place}</span>
      <span aria-hidden="true"><SchoolBadge slug={school.slug} name={school.name} /></span>
      <div className="wz-res-main">
        <a className="wz-res-name" href={toSchool(school.slug)}>{school.name}</a>
        <div className="wz-res-meta">
          {about.map((text, i) => (
            <Fragment key={text}>
              {i > 0 && ' · '}
              <span>{text}</span>
            </Fragment>
          ))}
        </div>
        {headline && <div className="wz-res-head">{headline}</div>}
        {note && <p className="wz-res-note">{words.note(note)}</p>}
        {(row.facts.length > 0 || row.gap) && (
          <ul className="wz-facts">
            {row.facts.map((f) => <li key={f.code === 'ncCampus' ? f.name : f.code} className="wz-fact">{words.fact(f)}</li>)}
            {row.gap && <li className="wz-fact is-gap">{words.gap(row.gap)}</li>}
          </ul>
        )}
      </div>
      {fit && (
        <div className="wz-fit">
          <span className="wz-fit-word">{w(`fit.${fit.word}`)}</span>
          <span className="wz-fit-segs" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= fit.bars ? 'is-full' : undefined} />)}
          </span>
        </div>
      )}
    </li>
  )
}
