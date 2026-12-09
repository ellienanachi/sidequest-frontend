//Settings description
const TONES = {
  plain: 'border-[#ddd6c3] bg-[#fbf8f2]',
  soft: 'border-[#d5dbc6] bg-[#e4e8d4]',
  danger: 'border-[#ecc9c1] bg-[#f3dcd6]',
}

function SettingRow({ title, description, tone = 'plain', children }) {
  return (
    <div className={'flex items-center justify-between gap-4 rounded-[12px] border px-4 py-3 ' + TONES[tone]}>
      <div>
        <p className={tone === 'danger' ? 'text-base text-[#8a2f2f]' : 'text-base text-[#1e3b2f]'}>{title}</p>
        <p className="text-sm text-[#526044]">{description}</p>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

export default SettingRow