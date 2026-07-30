// id, name, group, cooldownMinutes, payout, note
export const ACTIVITIES = [
  { id: 'cayo', name: 'Cayo Perico Heist', group: 'Heists & Contracts', mins: 144, payout: '$1.0M–$1.4M (Hard Mode +10%)', note: 'Solo cooldown · rare Panther Statue up to $1.9M' },
  { id: 'dredre', name: 'Dr. Dre VIP Contract', group: 'Heists & Contracts', mins: 48, payout: '$1,000,000', note: 'Agency' },
  { id: 'oscar', name: 'Oscar Guzman Flies Again', group: 'Heists & Contracts', mins: 48, payout: '$750k–$1.1M', note: 'Run on Hard' },
  { id: 'cluckin', name: "Cluckin' Bell Farm Raid", group: 'Heists & Contracts', mins: 48, payout: '$500,000', note: '$0 setup cost' },
  { id: 'bailstd', name: 'Bail Agent (Standard Bounty)', group: 'Heists & Contracts', mins: 48, payout: '$35k–$40k', note: 'Not doing this — disabled', disabled: true },

  { id: 'bunker', name: 'Bunker (Single Resupply)', group: 'Businesses', mins: 140, payout: '$210,000', note: 'Buy 1 batch → sell, 1 vehicle', type: 'dual', lobby: 'public', lobbyWhy: 'Single vehicle, low exposure — take the High-Demand Bonus' },
  { id: 'acid', name: 'Acid Lab Sale', group: 'Businesses', mins: 240, boostMins: 180, boostable: true, payout: '~$335,000', note: '1 delivery bike guaranteed — resupply $60k when empty', type: 'dual', lobby: 'public', lobbyWhy: 'Single bike, quick and hard to intercept — bonus worth it' },
  { id: 'nightclub', name: 'Nightclub Sale', group: 'Businesses', mins: 180, payout: 'Up to $1.9M', note: 'Check passive stock — supply auto-fed by other businesses', type: 'sale', lobby: 'public', lobbyWhy: 'Single guaranteed vehicle — take the bonus on this big payout' },
  { id: 'ceowh', name: 'CEO Warehouse Restock', group: 'Businesses', mins: 30, payout: 'Pay $7.5k x2', note: 'Pay Lupe/staff at both', type: 'resupply' },
  { id: 'ceosale', name: 'CEO Warehouse Sale (Special Cargo)', group: 'Businesses', mins: 30, payout: '$4.4M full warehouse', note: 'Sell full stock across both warehouses', type: 'sale', lobby: 'public', lobbyWhy: 'High-Demand Bonus up to +50% at 20 players — worth the risk here' },
  { id: 'autoshop', name: 'Auto Shop Customer Delivery', group: 'Businesses', mins: 20, payout: 'Service fee + bonus', note: 'Not globally announced — no public bonus exists', type: 'sale', lobby: 'private', lobbyWhy: 'No High-Demand Bonus applies at all — private removes risk for free' },
  { id: 'ammo', name: 'Ammu-Nation Drop-off', group: 'Businesses', mins: 48, payout: '$50,000', note: 'Free — separate from stock' },
  { id: 'fooligan', name: 'Fooligan Jobs (Dax)', group: 'Businesses', mins: 48, payout: '$50,000', note: 'Do 10 for Acid upgrade' },

  { id: 'street', name: 'Street Dealers', group: 'Daily (24h)', payout: '$80k–$150k', note: 'No MC registration needed', checklist: true },
  { id: 'stash', name: 'Stash House (Gerald)', group: 'Daily (24h)', mins: 1440, payout: 'Free supply', note: 'Refill bunker/acid' },
  { id: 'gcache', name: "G's Cache", group: 'Daily (24h)', mins: 1440, payout: '$20k–$30k', note: 'Map pickup' },
  { id: 'madrazo', name: 'Madrazo Hits', group: 'Daily (24h)', mins: 1440, payout: '$20k–$30k', note: 'Map pickup — kill contract' },
  { id: 'mostwanted', name: 'Priority Target (Most Wanted)', group: 'Daily (24h)', mins: 1440, payout: '$140k–$160k', note: 'Bail Office — ~4x standard bounty' },

  { id: 'agency', name: 'Agency Security Contract', group: 'Quick Jobs', mins: 5, payout: '$30k–$60k', note: 'Boosts daily safe' },
  { id: 'payphone', name: 'Payphone Hits', group: 'Quick Jobs', mins: 10, payout: '$45,000', note: 'Filler job' },

  { id: 'fibfile', name: 'FIB File (Regular)', group: 'Garment Factory', mins: 5, payout: '$150k–$200k', note: '4 files, no repeats back-to-back' },
  { id: 'fibprio', name: 'Priority File (Weekly)', group: 'Garment Factory', mins: 10080, payout: '$300k–$350k', note: 'Double pay, 1x per week — check Darnell Inc. app' },
];

export const GROUPS = [...new Set(ACTIVITIES.map((a) => a.group))];
