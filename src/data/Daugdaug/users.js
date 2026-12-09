// Stand-in accounts for the admin's Users page until the database step. Same shape as GET /api/admin/users;
// a new (PENDING) account also carries its approval record from GET /api/verifications.
export const SAMPLE_USERS = [
  { id: crypto.randomUUID(), email: 'bea.cruz@cit.edu', fullName: 'Bea Cruz', role: 'STUDENT', status: 'ACTIVE' },
  { id: crypto.randomUUID(), email: 'carlo.dizon@cit.edu', fullName: 'Carlo Dizon', role: 'STUDENT', status: 'ACTIVE' },
  { id: crypto.randomUUID(), email: 'jamie.lim@cit.edu', fullName: 'Jamie Lim', role: 'STUDENT', status: 'SUSPENDED' },
  { id: crypto.randomUUID(), email: 'juan.delacruz@cit.edu', fullName: 'Juan Dela Cruz', role: 'STUDENT', status: 'ACTIVE' },
  { id: 8, email: 'nico.santos@cit.edu', fullName: 'Nico Santos', role: 'STUDENT', status: 'PENDING', verification: { id:crypto.randomUUID(), userId: 8, status: 'PENDING' } },
  { id: crypto.randomUUID(), email: 'admin@cit.edu', fullName: 'SideQuest Admin', role: 'ADMIN', status: 'ACTIVE' },
]