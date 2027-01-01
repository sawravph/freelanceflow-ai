import { today } from '../domain/dates';
import type { Brief, BriefPlan, PlanStage, PlanTask } from './provider';

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const NUMBERS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, fifteen: 15, twenty: 20 };
const WORDS = Object.fromEntries(Object.entries(NUMBERS).map(([w, n]) => [n, w]));
const say = (n: number) => WORDS[n] ?? String(n), cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const t = (name: string, hours: number): PlanTask => ({ name, hours });
/** About six working hours a day, unless the template says otherwise. */
const stage = (name: string, tasks: (PlanTask | false | '' | null | undefined)[], days?: number): PlanStage => { const list = tasks.filter(x => !!x); return { name, tasks: list, days: days ?? Math.max(1, Math.round(list.reduce((a, x) => a + x.hours, 0) / 5)) }; };

/** "15 March", "March 15" or 2027-03-15, moved to the next year when it has passed. */
export function findDate(text: string, from: string): string | undefined {
  const iso = text.match(/\b(20\d\d-\d\d-\d\d)\b/); if (iso) return iso[1];
  const names = MONTHS.join('|'), m = text.toLowerCase().match(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?(?: of)? (${names})\\b|\\b(${names}) (\\d{1,2})(?:st|nd|rd|th)?\\b`)); if (!m) return;
  const day = +(m[1] ?? m[4]), month = MONTHS.indexOf(m[2] ?? m[3]) + 1; if (day < 1 || day > new Date(Date.UTC(2028, month, 0)).getUTCDate()) return;
  const at = (y: number) => `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`, y = +from.slice(0, 4); return at(y) >= from ? at(y) : at(y + 1);
}
/** "six illustrations" or "12 pages": how many of something the brief asks for. */
function amount(text: string, thing: string): number | undefined { const m = text.match(new RegExp(`\\b(\\d{1,3}|${Object.keys(NUMBERS).join('|')})\\s+(?:\\w+\\s+){0,2}?(?:${thing})`)); return m ? NUMBERS[m[1]] ?? +m[1] : undefined; }

const KINDS: [category: string, test: RegExp][] = [
  ['Illustration', /illustrat|drawing|sketch(es)? for|comic|picture book/g], ['Branding', /\blogo|brand|identity|packaging|poster|flyer|menu design|stationery|business card/g],
  ['Writing', /\barticle|blog post|copywriting|newsletter|essay|white ?paper|case stud(y|ies)|script\b/g], ['Campaign', /campaign|\bseo\b|social media|instagram|advert|\bads\b|marketing plan/g],
  ['App design', /\bapps?\b|dashboard|booking system|software|\bportal\b|reminder/g], ['Website', /\bweb ?sites?\b|landing page|web ?shop|online (shop|store)|home ?page|\bsite\b/g],
];
export function planFromBrief(b: Brief): BriefPlan {
  const x = ` ${b.text.toLowerCase().replace(/\s+/g, ' ')} `, has = (r: RegExp) => r.test(x), deadline = findDate(b.text, b.start || today());
  const category = KINDS.map(([k, r]) => [k, (x.match(r) ?? []).length] as const).sort((a, b) => b[1] - a[1]).find(k => k[1])?.[0] ?? 'Other';
  const people = x.match(/\b(patients|customers|guests|members|students|visitors|readers|parents|teachers|drivers|tenants|donors|shoppers|clients)\b/)?.[1] ?? 'users', staff = x.match(/\b(reception|kitchen|sales|support|warehouse|front desk)\b/)?.[1] ?? (has(/\bstaff\b|\bteam\b/) ? 'staff' : '');
  const book = has(/\bbook(ing|ings|s)?\b|appointment|reserv/), pay = has(/\bpay(ment|ments|s)?\b|checkout|\bbuy\b|\bsell\b|online (shop|store)|order form|orders?\b/), remind = has(/remind|notif|alert/), login = has(/log ?in|sign ?in|account|password/), care = has(/older|elderly|accessib|screen reader|disab|easy for/), photo = has(/photo|picture|image|gallery/), langs = has(/language|translat|bilingual|hindi|malayalam|tamil|arabic|spanish|french/), map = has(/\bmap\b|location|address|directions|branches/), write = has(/\bblog\b|news|article/);
  const unsure: string[] = []; if (!deadline) unsure.push(/app|website/i.test(category) ? 'The brief does not name a launch date.' : 'The brief does not name a finish date.');
  let stages: PlanStage[];
  if (category === 'App design') {
    const both = [book && 'booking', pay && 'payment', remind && !book && 'reminder'].filter(Boolean)[0] as string | undefined, cancel = has(/cancel/);
    stages = [
      stage('Research and discovery', [t(`Interview three ${people}`, 6), staff && t(`Interview the ${staff} team`, 3), t(`Review two ${both ?? 'similar'} apps`, 4)], staff ? 4 : 3),
      stage('Information architecture', [t('Sitemap', 4), t(book ? `Booking${cancel ? ' and cancel' : ''} flows` : pay ? 'Ordering and payment flows' : 'Main user flows', 8)], 3),
      stage('Wireframing', [t(`${pay && book ? 'Sixteen' : 'Twelve'} low-fidelity screens`, pay && book ? 26 : 20), t('Review with the client', 2)], pay && book ? 6 : 5),
      stage('UI design', [t(`Core ${both ?? 'app'} screens`, 24), pay && book && t('Payment screens', 8), login && t('Sign up and login screens', 6), langs && t('Second language layouts', 6), t('Components and styles', 16), care && t('Accessibility check', 6)], 10 + (pay && book ? 1 : 0) + (login ? 1 : 0) + (langs ? 1 : 0)),
      stage('Prototype and testing', [t('Clickable prototype', 10), t('Five short test sessions', 8), t('Fixes from testing', 8)], 5),
      stage('Final handoff', [t('Annotated screens', 8), t('Developer export', 4)], 3),
    ];
    unsure.push(login ? 'It does not say how people prove who they are when they log in.' : 'It does not say if login already exists.'); if (!has(/iphone|android|\bios\b|both phones/)) unsure.push('It does not say which phones to design for.');
  } else if (category === 'Website') {
    const pages = amount(x, 'pages?'), n = Math.min(pages ?? 5, 30);
    stages = [
      stage('Goals and content', [t('Kick-off call', 2), t('Review the current site and two others', 4), t(pages ? `List what goes on ${say(n)} pages` : 'List the pages and what goes on them', 4)]),
      stage('Structure', [t('Sitemap', 3), t('Homepage wireframe', 5), t(pay ? 'Ordering flow' : book ? 'Booking flow' : 'Inner page wireframes', 6)]),
      stage('Design', [t('Homepage design', 12), t(`${pages && n > 1 ? cap(say(n - 1)) : 'Inner'} page layouts`, Math.max(6, (n - 1) * 3)), t('Phone layouts', 6), photo && t('Choose and prepare photos', 4), langs && t('Second language layouts', 5)]),
      stage('Build', [t('Page templates', 12), pay && t('Order and payment form', 8), book && t('Booking form', 8), !pay && !book && t('Contact form', 3), map && t('Map and address', 2), write && t('Blog setup', 4), t('Add the content', 6)]),
      stage('Test and launch', [t('Test on two phones', 3), care && t('Accessibility check', 4), t('Fixes from testing', 5), t('Move the web address', 2)]),
    ];
    if (!pages) unsure.push('It does not say how many pages are needed.'); if (!has(/copy|text|words|content/)) unsure.push('It does not say who writes the text.'); else if (!photo) unsure.push('It does not say who supplies the photos.');
  } else if (category === 'Branding') {
    const poster = has(/poster|flyer/) && !has(/logo|identity/), n = Math.min(amount(x, 'posters?|flyers?') ?? (poster ? 3 : 0), 20);
    stages = poster ? [stage('Direction', [t('Collect event details and references', 3), t('Three rough directions', 6)]), stage('Concept', [t('Develop the chosen direction', 8), t('Review with the client', 2)]), stage('Design', [t(`Design ${say(n)} ${n === 1 ? 'piece' : 'pieces'}`, n * 5), t('Changes from feedback', 4)]), stage('Delivery', [t('Print files', 3), t('Screen versions', 2)])]
      : [stage('Discovery', [t('Kick-off call', 2), t('Review similar brands', 4), t('Write the direction', 3)]), stage('Concepts', [t('Three logo directions', 14), t('Present to the client', 2)]), stage('Refinement', [t('Develop the chosen logo', 10), t('Colors and type', 6)]), stage('Applications', [has(/packag/) ? t('Packaging layouts', 12) : t('Cards and social templates', 8), has(/menu/) && t('Menu layout', 6), t('Changes from feedback', 4)]), stage('Delivery', [t('Brand guide', 8), t('Export logo files', 3)])];
    if (!has(/print/)) unsure.push('It does not say if anything will be printed.'); unsure.push('It does not say how many rounds of changes are included.');
  } else if (category === 'Illustration') {
    const found = amount(x, 'illustrations?|drawings?|images?|pictures?'), n = Math.min(found ?? 6, 30);
    stages = [stage('Brief and references', [t('Read the texts and take notes', 3), t('Collect references', 2)]), stage('Sketches', [t(`Sketch ${say(n)} ideas`, n * 1.5), t('Review with the client', 1)]), stage('Final artwork', [t(`Draw ${say(n)} final illustrations`, n * 4), t('Color corrections', 3)]), stage('Delivery', [t('Export every size', 2)])];
    if (!found) unsure.push('It does not say how many illustrations are needed, so six is a guess.'); if (!has(/size|print|web|format/)) unsure.push('It does not name the sizes or formats.');
  } else if (category === 'Writing') {
    const found = amount(x, 'articles?|posts?|essays?|pages?|scripts?|newsletters?'), n = Math.min(found ?? 3, 30);
    stages = [stage('Research', [t('Kick-off call', 1), t('Read sources and interview notes', 5)]), stage('Outlines', [t(`Outline ${say(n)} pieces`, n), t('Agree on the outlines', 1)]), stage('First drafts', [t(`Write ${say(n)} first drafts`, n * 4)]), stage('Edits and delivery', [t('Changes from feedback', n * 1.5), t('Final proofread', 2)])];
    if (!found) unsure.push('It does not say how many pieces are needed, so three is a guess.'); if (!has(/words|length/)) unsure.push('It does not give a length.');
  } else if (category === 'Campaign') {
    stages = [stage('Goals and audience', [t('Kick-off call', 2), t(people === 'users' ? 'Describe the audience' : `Describe the ${people} to reach`, 3), t('Review past results', 3)]), stage('Plan', [t('Messages and channels', 6), t('Posting calendar', 3)]), stage('Content', [t('Write the posts', 8), t('Design the visuals', 10)]), stage('Launch and report', [t('Schedule everything', 3), t('First results report', 4)])];
    if (!has(/budget|₹|\$|rupees/)) unsure.push('It does not give a budget for ads.'); unsure.push('It does not say how success is measured.');
  } else {
    stages = [stage('Discovery', [t('Kick-off call', 2), t('Agree on what is included', 3)]), stage('First version', [t('Outline the work', 4), t('Make a first version', 16)]), stage('Review', [t('Review with the client', 2), t('Changes from feedback', 8)]), stage('Delivery', [t('Final files and notes', 4)])];
    unsure.push('I could not tell what kind of work this is, so the stages are general.');
  }
  if (b.text.trim().split(/\s+/).length < 12) unsure.push('The brief is very short, so treat every duration as a rough guess.');
  return { category, stages, unsure, deadline };
}
