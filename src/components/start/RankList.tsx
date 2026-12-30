import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import type { TopicId } from '../../data/startWizard.ts'
import type { RatedTopic } from '../../lib/startMatch.ts'
import { Grip, Icon } from './icons.tsx'
import type { StartWords } from './words.ts'

type Props = {
  words: StartWords
  rated: readonly RatedTopic[]
  /** The parent's own words for each rating: "Very important", "Yes, we need it". */
  answerText: (topic: RatedTopic) => string
  onOrder: (order: TopicId[]) => void
}

/**
 * The ordering step. A row moves by drag (one set of pointer events for mouse, pen
 * and touch) or by its two arrows, which are also the keyboard and screen-reader way.
 * On touch only the grip drags, so a finger anywhere else still scrolls the page.
 */
export function RankList({ words: { w }, rated, answerText, onOrder }: Props) {
  const listRef = useRef<HTMLOListElement>(null)
  const [drag, setDrag] = useState<{ from: number; over: number } | null>(null)
  const [moved, setMoved] = useState('')
  const refocus = useRef<{ id: TopicId; dir: 'up' | 'down' } | null>(null)

  const topicName = (id: TopicId) => w(`topic.${id}.short`)

  const move = (from: number, to: number) => {
    if (to < 0 || to >= rated.length || from === to) return
    const ids = rated.map((t) => t.id)
    const [id] = ids.splice(from, 1)
    ids.splice(to, 0, id)
    onOrder(ids)
    setMoved(w('rank.moved', { topic: topicName(id), n: to + 1, total: rated.length }))
  }

  // An arrow keeps the focus on the row it moved. At either end that arrow is
  // switched off, so the focus goes to the row's other one.
  useLayoutEffect(() => {
    const want = refocus.current
    if (!want) return
    refocus.current = null
    const row = listRef.current?.querySelector(`[data-rank-id="${want.id}"]`)
    const same = row?.querySelector<HTMLButtonElement>(`[data-dir="${want.dir}"]`)
    const target = same?.disabled ? row?.querySelector<HTMLButtonElement>('[data-dir]:not(:disabled)') : same
    target?.focus()
  })

  /** The row under the pointer, or the nearest end when it is past the list. */
  const rowAt = (y: number): number => {
    const rows = [...(listRef.current?.children ?? [])].map((el) => el.getBoundingClientRect())
    const hit = rows.findIndex((r) => y < r.bottom)
    return hit === -1 ? rows.length - 1 : hit
  }
  const onPointerDown = (e: PointerEvent<HTMLLIElement>, i: number) => {
    const on = e.target as Element
    if (e.button !== 0 || on.closest('button')) return
    if (e.pointerType !== 'mouse' && !on.closest('.wz-grip')) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({ from: i, over: i })
  }
  const onPointerMove = (e: PointerEvent<HTMLLIElement>) => {
    if (!drag) return
    const over = rowAt(e.clientY)
    if (over !== drag.over) setDrag({ ...drag, over })
  }
  const onPointerUp = () => {
    if (!drag) return
    setDrag(null)
    move(drag.from, drag.over)
  }

  return (
    <>
      <p className="wz-rank-ends">{w('rank.most')}</p>
      <ol className="wz-rank" ref={listRef}>
        {rated.map((topic, i) => {
          const over = drag && drag.over === i && drag.from !== i
          const cls = [
            'wz-rank-row',
            `wz-c-${topic.cat}`,
            drag?.from === i ? 'is-drag' : '',
            over ? (drag.from < i ? 'is-over-b' : 'is-over') : '',
          ]
          const name = topicName(topic.id)
          const arrow = (dir: 'up' | 'down', to: number) => (
            <button
              type="button"
              className="wz-ib"
              data-dir={dir}
              aria-label={w(`rank.${dir}`, { topic: name })}
              disabled={to < 0 || to >= rated.length}
              onClick={() => {
                refocus.current = { id: topic.id, dir }
                move(i, to)
              }}
            >
              <Icon name={dir} size={20} />
            </button>
          )
          return (
            <li
              key={topic.id}
              className={cls.filter(Boolean).join(' ')}
              data-rank-id={topic.id}
              onPointerDown={(e) => onPointerDown(e, i)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={() => setDrag(null)}
            >
              <span className="wz-grip"><Grip /></span>
              <span className="wz-rank-n">{i + 1}</span>
              <span className="wz-rank-text">
                <span className="wz-rank-label">{name}</span>
                <span className="wz-rank-said">{w('rank.youSaid', { answer: answerText(topic) })}</span>
              </span>
              {arrow('up', i - 1)}
              {arrow('down', i + 1)}
            </li>
          )
        })}
      </ol>
      <p className="wz-rank-ends wz-rank-ends-b">{w('rank.least')}</p>
      <p className="sr-only" role="status">{moved}</p>
    </>
  )
}
