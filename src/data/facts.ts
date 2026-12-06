import type { L10n } from '../i18n/types.ts'

// Real facts (docs/PROJECT_BRIEF.md section 3). Each one must be shown with its source.
export interface Fact { id: string; text: L10n; sourceId: string }

export const facts: Fact[] = [
  { id: 'tohoku15', sourceId: 'jcast2011', text: {
    en: 'Tohoku 2011: by June 3, 2011, about ¥251.4bn of Gienkin had been collected, but only about ¥37bn (about 15%) had reached victims. The bottlenecks were damage checks and municipal staff.',
    ja: '東日本大震災(2011年):2011年6月3日までに約2,514億円の義援金が集まりましたが、被災者に届いたのは約370億円(約15%)でした。被害の調査と自治体の人手不足がボトルネックでした。' } },
  { id: 'tohokuTotal', sourceId: 'gj2012', text: {
    en: 'Donations for the 2011 earthquake totalled about ¥600bn, from 85.12 million donors.',
    ja: '東日本大震災への寄付は総額約6,000億円で、寄付者は8,512万人でした。' } },
  { id: 'noto', sourceId: 'ishikawa', text: {
    en: "Noto 2024: Ishikawa's three Gienkin accounts (prefecture, Red Cross branch, community chest) held about ¥78.3bn as of Jan 20, 2025.",
    ja: '能登半島地震(2024年):石川県の3つの義援金口座(県、日本赤十字社石川県支部、共同募金会)には、2025年1月20日時点で約783億円が集まっていました。' } },
  { id: 'uneasy', sourceId: 'gj2025corr', text: {
    en: '74.1% of people in Japan feel uneasy about whether donated money is used properly.',
    ja: '日本では74.1%の人が、寄付したお金がきちんと使われているか不安を感じています。' } },
  { id: 'reasons', sourceId: 'cas2013', text: {
    en: "Reasons people don't donate (2013 survey): not enough information 42.0%, distrust 35.2%.",
    ja: '寄付をしない理由(2013年調査):情報が十分でない 42.0%、信頼できない 35.2%。' } },
  { id: 'scam', sourceId: 'bi2024', text: {
    en: 'After the Noto quake, scam calls pretended to collect Gienkin.',
    ja: '能登半島地震のあと、義援金の募集を装った詐欺電話が発生しました。' } },
  { id: 'embezzle', sourceId: 'tospo2023', text: {
    en: '¥2,646,020 of 24-Hour TV donations were embezzled at Nihonkai TV (announced Nov 28, 2023).',
    ja: '日本海テレビで「24時間テレビ」の寄付金264万6,020円が着服されました(2023年11月28日発表)。' } },
  { id: 'web3', sourceId: 'coinpost', text: {
    en: '#web3prayforjapan crypto donations were converted to yen and passed to the Red Feather Community Chest, so the on-chain trail ended at conversion.',
    ja: '#web3prayforjapan の暗号資産寄付は円に換金されて赤い羽根共同募金に渡されたため、オンチェーンの記録は換金の時点で途切れました。' } },
  { id: 'individual', sourceId: 'gj2025', text: {
    en: 'Individual donations in Japan in 2024: ¥2.0261 trillion, of which Furusato Nozei was ¥1.2728 trillion (¥753.3bn excluding it).',
    ja: '2024年の日本の個人寄付は2兆261億円で、そのうちふるさと納税が1兆2,728億円でした(ふるさと納税を除くと7,533億円)。' } },
  { id: 'g7', sourceId: 'caf2025', text: {
    en: 'Japan gives 0.16% of income, the lowest in the G7.',
    ja: '日本の寄付額は所得の0.16%で、G7で最も低い水準です。' } },
]
