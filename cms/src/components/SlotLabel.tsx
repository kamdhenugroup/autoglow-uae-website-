'use client'
import { useRowLabel } from '@payloadcms/ui'

type Slot = { label?: string; kind?: string; value?: string; icon?: string }
type Item = { slots?: Slot[] }

const clip = (s?: string, n = 70) => (s && s.length > n ? `${s.slice(0, n)}…` : s || '')

export function SlotLabel() {
  const { data, rowNumber } = useRowLabel<Slot>()
  const name = data?.label || `Text ${(rowNumber ?? 0) + 1}`
  const preview = data?.kind === 'icon' ? data?.icon : data?.kind === 'image' ? '' : data?.value
  return (
    <span>
      <strong>{name}</strong>
      {preview ? <span style={{ opacity: 0.6 }}> · {clip(preview)}</span> : null}
    </span>
  )
}

export function ListLabel() {
  const { data } = useRowLabel<{ label?: string; items?: unknown[] }>()
  return (
    <span>
      <strong>{data?.label || 'List'}</strong>
      <span style={{ opacity: 0.6 }}> · {data?.items?.length ?? 0} items</span>
    </span>
  )
}

export function ItemLabel() {
  const { data, rowNumber } = useRowLabel<Item>()
  const first = data?.slots?.find((s) => s.kind !== 'icon' && s.kind !== 'link' && s.kind !== 'image' && s.value)
  return <span>{clip(first?.value, 80) || `Item ${(rowNumber ?? 0) + 1}`}</span>
}

export function SectionLabel() {
  const { data, rowNumber } = useRowLabel<{ label?: string; slots?: Slot[] }>()
  const heading = data?.slots?.find((s) => s.label === 'Heading' || s.label === 'Page title')?.value
  return (
    <span>
      <strong>{data?.label || `Section ${(rowNumber ?? 0) + 1}`}</strong>
      {heading ? <span style={{ opacity: 0.6 }}> · {clip(heading, 60)}</span> : null}
    </span>
  )
}

export function TranslationLabel() {
  const { data } = useRowLabel<{ key?: string; en?: string }>()
  return (
    <span>
      <strong>{clip(data?.en, 70) || data?.key}</strong>
      <span style={{ opacity: 0.5 }}> · {data?.key}</span>
    </span>
  )
}

export function PageTextLabel() {
  const { data } = useRowLabel<{ label?: string; en?: string }>()
  return (
    <span>
      <strong>{data?.label || 'Text'}</strong>
      <span style={{ opacity: 0.6 }}> · {clip(data?.en)}</span>
    </span>
  )
}

export function TitleLabel() {
  const { data, rowNumber } = useRowLabel<{ title?: string; name?: string; kind?: string }>()
  return (
    <span>
      <strong>{clip(data?.title || data?.name, 80) || `Item ${(rowNumber ?? 0) + 1}`}</strong>
      {data?.kind ? <span style={{ opacity: 0.6 }}> · {data.kind}</span> : null}
    </span>
  )
}
