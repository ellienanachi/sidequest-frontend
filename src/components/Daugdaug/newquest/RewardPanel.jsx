// RewardPanel: the right card. Reward, its size, the photo link, the energy cost and the buttons.
import { ImagePlus } from 'lucide-react'
import { peso, titleCase } from '../../../utils/format.js'
import { FIELD, LABEL } from './questFormStyles.js'
import { sizeFor } from './sizeFor.js'

function RewardPanel({ form, onChange, energy, editing, busy, onCancel }) {
  const reward = Number(form.reward)
  const size = sizeFor(reward) // null when the reward is under ₱30
  const tooPoor = !editing && size !== null && energy < size.energy

  // The line under the reward box, e.g. "₱101–₱350 for Medium".
  let sizeText = 'The smallest reward is ' + peso(30) + '.'
  if (size && size.maxReward) {
    sizeText = peso(size.minReward) + '–' + peso(size.maxReward) + ' for ' + titleCase(size.size)
  } else if (size) {
    sizeText = peso(size.minReward) + '+ for ' + titleCase(size.size)
  }

  // The energy line above the buttons.
  let energyText = 'Posting costs 1 to 3 energy · You have ' + energy
  if (editing) {
    energyText = 'Editing is free.'
  } else if (size) {
    energyText = 'Posting costs ' + size.energy + ' energy · You have ' + energy
  }

  let submitText = 'Submit for approval'
  if (busy) {
    submitText = 'Sending...'
  } else if (editing) {
    submitText = 'Save changes'
  }

  return (
    <>
        <section className="flex flex-col gap-4 self-start rounded-[17px] bg-[#7f8c6a] p-6">
        <label className={LABEL}>
            Reward (₱)
            <input
            type="number"
            min={30}
            step={1}
            value={form.reward}
            onChange={(e) => onChange('reward', e.target.value)}
            required
            className={FIELD}
            />
            <span className="text-sm">{sizeText}</span>
        </label>

        <label className={LABEL}>
            Photo (optional)
            <span className="flex items-center gap-2 rounded-[12px] border-2 border-dashed border-[#f5f0e6] px-3 py-2">
            <ImagePlus size={20} className="shrink-0" />
            <input
                type="url"
                value={form.photoUrl}
                onChange={(e) => onChange('photoUrl', e.target.value)}
                placeholder="Paste a link to a JPG or PNG"
                className="w-full bg-transparent text-base outline-none placeholder:text-[#1e3b2f]/70"
            />
            </span>
            <span className="text-sm">Saved with your quest (the backend has no file upload yet). The board shows the same picture for every quest.</span>
        </label>

        <p className={'rounded-[12px] px-4 py-2 text-base ' + (tooPoor ? 'bg-[#f3dcd6] text-[#8a2f2f]' : 'bg-[#ddd6c3]')}>
            {energyText}
            {tooPoor && <><br />Not enough energy for a {size.size.toLowerCase()} quest.</>}
        </p>

        <div className="flex gap-2">
            <button
            type="submit"
            disabled={busy || tooPoor}
            className="flex-1 rounded-[12px] bg-[#1e3b2f] px-4 py-2.5 text-lg text-[#f5f0e6] hover:bg-[#2c5143] disabled:opacity-50"
            >
            {submitText}
            </button>
            <button type="button" onClick={onCancel} className="rounded-[12px] bg-[#f5f0e6] px-4 py-2.5 text-lg">
            Cancel
            </button>
        </div>
        </section>
    </>
  )
}

export default RewardPanel