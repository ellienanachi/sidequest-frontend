// DemoAccounts: the sample accounts from the backend's DevDataSeeder, to fill in the email quickly.
const ACCOUNTS = [
  { email: 'juan.delacruz@cit.edu', name: 'Juan (student)' },
  { email: 'carlo.dizon@cit.edu', name: 'Carlo (student)' },
  { email: 'mary.mendoza@cit.edu', name: 'Mary (student)' },
  { email: 'admin@cit.edu', name: 'Admin' },
]

function DemoAccounts({ onPick }) {
  // Only while developing (npm run dev), never in the real site.
  if (!import.meta.env.DEV) return null

  return (
    <>
        <details className="w-full text-center text-base text-[#1e3b2f]">
        <summary className="cursor-pointer">Sample accounts (password: sidequest123)</summary>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
            {ACCOUNTS.map((account) => (
            <button
                key={account.email}
                type="button"
                onClick={() => onPick(account.email)}
                className="rounded-full border border-[#1e3b2f] px-3 py-0.5 hover:bg-[#ddd6c3]"
            >
                {account.name}
            </button>
            ))}
        </div>
        </details>
    </>
  )
}

export default DemoAccounts