import { useState } from 'react'
import { peso } from '../../../utils/format.js'
import { DARK } from './myQuestStyles.js'

const METHODS = [
  { value: 'gcash', label: 'GCash' },
  { value: 'maya', label: 'Maya' },
  { value: 'qrph', label: 'QR Ph' },
  { value: 'cod', label: 'CoD' },
]

export default function PayForm({ amount, busy, onPay }) {
  const [method, setMethod] = useState('gcash')

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#ddd6c3] pt-3">
      <span className="text-base">Pay with</span>
      {METHODS.map((m) => (
        <button
          key={m.value}
          type="button"
          aria-pressed={method === m.value}
          onClick={() => setMethod(m.value)}
          className={
            'rounded-full px-3 py-0.5 text-sm ' +
            (method === m.value ? 'bg-[#1e3b2f] text-[#f5f0e6]' : 'border border-[#1e3b2f]')
          }
        >
          {m.label}
        </button>
      ))}
      <button type="button" disabled={busy} onClick={() => onPay(method)} className={DARK + ' ml-auto'}>
        Pay {peso(amount)} into escrow
      </button>
    </div>
  )
}
