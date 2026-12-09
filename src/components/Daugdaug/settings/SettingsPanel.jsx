// SettingsPanel: the cream card on the right: title, subtitle, the tab's rows and the Save/Cancel footer.
function SettingsPanel({ title, subtitle, children, status, busy, onCancel, onSave }) {
  return (
    <>
        <section className="flex flex-col rounded-[17px] border border-[#ddd6c3] bg-[#fbf8f2] p-7">
            <h2 className="font-display text-[32px] leading-tight text-[#1e3b2f]">{title}</h2>
            <p className="mb-5 text-base">{subtitle}</p>
            <div className="flex flex-1 flex-col gap-3">{children}</div>
            <footer className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#ddd6c3] pt-4">
                <p className="flex-1 text-sm">{status || 'Changes apply to your account.'}</p>
                <button type="button" onClick={onCancel} className="rounded-full border border-[#1e3b2f] px-6 py-2 text-base">
                Cancel
                </button>
                <button
                type="button"
                onClick={onSave}
                disabled={busy}
                className="rounded-full bg-[#1e3b2f] px-6 py-2 text-base text-[#f5f0e6] hover:bg-[#2c5143] disabled:opacity-50"
                >
                {busy ? 'Saving...' : 'Save changes'}
                </button>
            </footer>
        </section>
    </>
  )
}

export default SettingsPanel