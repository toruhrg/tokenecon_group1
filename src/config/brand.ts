// One place for the name, tickers, colours and links.
export const brand = {
  name: 'Tsunagu',
  nameJa: 'つなぐ',
  token: 'TSG',
  stablecoin: 'JPYC',
  badge: 'Trust Badge',
  siteUrl: 'https://toruhrg.github.io/tokenecon_group1/',
  repoUrl: 'https://github.com/toruhrg/tokenecon_group1',
  colours: { navy: '#16324F', teal: '#1F8A84', amber: '#E8A33D' },
  // Demo price used only to show stakes in yen (base-case target-year value).
  demoTsgPriceYen: 4,
  // Placeholder names. Replace with the real team before the presentation.
  team: [
    { name: 'Member 1', roleKey: 'role.mechanism' },
    { name: 'Member 2', roleKey: 'role.token' },
    { name: 'Member 3', roleKey: 'role.tech' },
    { name: 'Member 4', roleKey: 'role.ux' },
    { name: 'Member 5', roleKey: 'role.legal' },
  ],
} as const
