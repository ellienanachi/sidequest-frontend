// AppearanceSettings: normal or large text for the whole app.
import SectionTitle from '../SectionTitle'

const SIZES = [
  { value: 'normal', label: 'Normal' },
  { value: 'large', label: 'Large' },
]

function AppearanceSettings({ draft, onChange }) {
  return (
    <>
      <SectionTitle>Text size</SectionTitle>
      <div className="flex gap-3" role="radiogroup" aria-label="Text size">
        {SIZES.map((size) => (
          <button
            key={size.value}
            type="button"
            role="radio"
            aria-checked={draft.textSize === size.value}
            onClick={() => onChange('textSize', size.value)}
            className={
              draft.textSize === size.value
                ? 'rounded-full bg-[#1e3b2f] px-6 py-2 text-[#f5f0e6]'
                : 'rounded-full border border-[#1e3b2f] px-6 py-2'
            }
          >
            {size.label}
          </button>
        ))}
      </div>
      <p className="text-sm text-[#526044]">Large text makes every page a little bigger. It applies when you save.</p>
    </>
  )
}

export default AppearanceSettings