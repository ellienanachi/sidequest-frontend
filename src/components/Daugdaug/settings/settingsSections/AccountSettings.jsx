// AccountSettings: the personal account card and the personal details.
import { Link } from 'react-router'
import SectionTitle from '../SectionTitle'

const FIELD = 'w-full rounded-[12px] border border-[#ddd6c3] bg-[#fbf8f2] px-4 py-2 text-base outline-none focus:border-[#1e3b2f] read-only:bg-[#f5f0e6] read-only:text-[#526044]'

function Field({ label , children, hint}){
    return (
        <>
            <label className="flex flex-col gap-1 text-base">
                {label}
                {children}
                {hint && <span className="text-sm text-[#526044]">{hint}</span>}
            </label>
        </>
    )
}

function AccountSettings({ me, details, onDetailsChange}){
    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-[#e4e8d4] px-5 py-4">
                <div>
                <p className="text-xs tracking-wide text-[#526044]">PERSONAL ACCOUNT</p>
                <p className="font-display text-2xl text-[#1e3b2f]">{me.fullName}</p>
                <p className="text-sm">{me.email}</p>
                </div>
                <Link to="/profile" className="rounded-full bg-[#fbf8f2] px-5 py-1.5 text-base">
                View profile
                </Link>
            </div>

            <SectionTitle>Personal details</SectionTitle>
            <Field label="Full name">
                <input value={me.fullName} readOnly className={FIELD} />
            </Field>
            <Field label="Email address" hint="Used for sign in and important account updates.">
                <input value={me.email} readOnly className={FIELD} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Program">
                <input
                    value={details.program}
                    onChange={(e) => onDetailsChange({ ...details, program: e.target.value })}
                    placeholder="BSIT"
                    className={FIELD}
                />
                </Field>
                <Field label="Year level">
                <input
                    type="number"
                    min={1}
                    max={5}
                    value={details.yearLevel}
                    onChange={(e) => onDetailsChange({ ...details, yearLevel: e.target.value })}
                    className={FIELD}
                />
                </Field>
            </div>
            <Field label="Location" hint="Your precise address is never shown on your profile.">
                <input value={me.preferredLocation || ''} placeholder="Add your city" readOnly className={FIELD} />
            </Field>
        </>
    )
}

export default AccountSettings;