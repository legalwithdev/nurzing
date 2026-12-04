// SAMPLE DATA ONLY — every name, role, rating, review, distance and rate below is invented
// for demo purposes. Replace with your real, verified professional records before launch.
export const CITIES = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Pune', 'Hyderabad', 'Chennai'];

const V = (extra = {}) => ({ id: true, police: true, insured: true, vaccinated: true, ...extra });

// `qual` is the professional's own qualification as listed (e.g. "B.Sc Nursing",
// "GNM") — shown verbatim, like the designation.
// `regType` / `regVerified` are the REGISTRATION fields, kept separate from `role`
// (the designation). A registration badge may only be shown when `regVerified` is true.
// `tier` is the platform's priority order (a standing rule):
//   1 = B.Sc Nursing + RN & RM + experience + specialisation   -> highest authority
//   2 = RN & RM with GNM (licensed nurse)
//   3 = other licensed profession (e.g. physiotherapy)
//   4 = non-medical support (attendant / ward boy)
//   2 = other licensed professions (e.g. physiotherapy)
//   3 = non-medical support roles (attendant, ward boy)
export const NURSES = [[];

export const getNurse = (id) => NURSES.find((n) => n.id === id);

// ---------------------------------------------------------------------------
// NURZING GOLDEN BADGE (automatic)
// Awarded to a professional who holds ALL of:
//   B.Sc Nursing  +  RN&RM registration  +  higher experience  +  a specialisation
// It is DERIVED from the record — never set by hand — so it can never drift.
export const GOLD_MIN_YEARS = 7;
export const isGold = (n) =>
  !!n && n.qual === 'B.Sc Nursing' && n.regType === 'RN&RM' &&
  n.years >= GOLD_MIN_YEARS && /\(.+\)/.test(n.role || '');
