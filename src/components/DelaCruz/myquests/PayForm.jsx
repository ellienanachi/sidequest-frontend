import { peso } from '../../../utils/format.js'
import { DARK } from './myQuestStyles.js'

const METHODS = ['GCash', 'Maya', 'QR Ph', 'CoD']

export default function PayForm({ amount }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#ddd6c3] pt-3">
      <span className="text-base">Pay with</span>
      {METHODS.map((method, i) => (
        <button
          key={method}
          type="button"
          className={'rounded-full px-3 py-0.5 text-sm ' + (i === 0 ? 'bg-[#1e3b2f] text-[#f5f0e6]' : 'border border-[#1e3b2f]')}
        >
          {method}
        </button>
      ))}
      <button type="button" className={DARK + ' ml-auto'}>
        Pay {peso(amount)} into escrow
      </button>
    </div>
  )
}
