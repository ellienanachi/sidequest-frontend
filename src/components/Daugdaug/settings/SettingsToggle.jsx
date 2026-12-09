// Toggle: "On"/"Off" (the round switch)
function settingsToggle({ checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      {checked ? 'On' : 'Off'}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-label={label}
        className="peer sr-only"
      />
      <span className="relative h-6 w-11 rounded-full bg-[#c9cdbd] transition peer-checked:bg-[#1e3b2f] peer-focus-visible:ring-2 peer-focus-visible:ring-[#c8b48a] after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-[#fbf8f2] after:transition peer-checked:after:translate-x-5" />
    </label>
  )
}

export default settingsToggle;