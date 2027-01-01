Spend less time managing work. Spend more time doing the work that matters.

FreelanceFlow AI is a web workspace for independent freelancers: projects, tasks, clients, calendar and money, with an AI Copilot. It is designed at 1440px and works down to 320px. This guide matches the 32 finished screens.

## Principles

- **One workspace.** A task, its project, its client and its invoice link to each other.
- **Clarity over complexity.** Each screen answers one question first and has one filled main button.
- **AI as a copilot.** It suggests. The freelancer decides.
- **Trust and transparency.** Suggestions never look like facts.
- **Easy to undo.** Moves, archives and approvals have Undo. Permanent deletes ask first.

## Voice and content

Calm, specific and plain. Say what happened and what to do next. Use sentence case for headings, buttons and labels; status names keep their capitals. No exclamation marks, no emoji, no "Oops".

| Moment | We say | We don't say |
| --- | --- | --- |
| Something to do | Two tasks are due tomorrow. | URGENT! You are falling behind! |
| AI suggests | Copilot suggests. Nothing is saved until you approve it. | I have optimized your project. |
| AI is unsure | I have not seen Rohan's feedback, so one hour is a guess. | This will take one hour. |
| Nothing here yet | No projects yet | Oops! It is empty in here! |
| Field error | Add a due date. | Invalid input |
| Done | Crumb & Co was archived. Projects and invoices are kept. | Success! |
| Something failed | This page did not load. Your work is saved. | Error 503: request failed. |

Use these words everywhere: Home, My Tasks, Copilot, Shared (not Sent), Overdue (not Late), Log in, Archive. Write dates as 4 January or 4 Jan 2027 and rupees as ₹1,20,000. Buttons start with a verb and name the thing.

## Color

- Put `white` cards with a `border-card` outline on a `cloud` page. Write in `ink-navy`, with `slate` for secondary text.
- `flow-cobalt` is for the main button, links, focus, progress and chosen states.
- `copilot-orchid`, `orchid-dark`, `ai-surface` and `ai-border` mean AI and nothing else.
- Fields use `border-control`, which has 3.1:1 contrast on white. Do not use the lighter `border-button` on a field.
- Status colors always come with a word. `dot-` colors sit beside a status name and never replace it.
- `cover-` colors live only in cover illustrations.
- `deep-navy`, `ice` and `orchid-mist` are for brand and marketing pages.
- Normal text needs 4.5:1 (the target is WCAG 2.2 AA). There is one theme, light.

## Type

- Manrope for titles: `page-title` once per screen, `section-title` for plan totals, answers and empty states. `display` is for marketing only.
- Inter for everything people read, tap or count: `card-title`, `item-title`, `body`, `small`, `caption`.
- Money, counts and hours use tabular numbers. Totals use `amount`.
- Fields are 15px, and 16px on phones so iPhones do not zoom in.
- Labels are 12px or more. Only number badges use 11px.

## Layout and shape

- The side menu is `size-nav` wide, with `space-28` between it and the page.
- Use `space-20` between cards and `space-24` inside panels.
- Corners: `radius-button` 8 for buttons, fields and task cards, `radius-card` 12, `radius-panel` 16 for board columns.
- Cards have borders, not shadows. `shadow-nav` is only for the side menu and the phone bar.
- Do not put a card inside a card. Split rows with `divider`.
- At `break-stack`, side panels move under the main content. At `break-phone`, the side menu becomes the bottom bar and tables become blocks.

## States and motion

- Focus is a 2px `flow-cobalt` outline with a 2px gap, on every control.
- Hover darkens a button slightly, and only on devices with a mouse.
- An error field has a 2px `status-overdue-text` border and its message underneath.
- Changes of color and border take 0.16 seconds. Nothing slides or bounces.
- All movement stops when the device asks for reduced motion.

## Showing AI honestly

- Keep the spark, the dashed border and the label together. Orchid and cobalt look alike in greyscale.
- Say what is a guess, and what it is based on.
- Ask Copilot is a normal white button with an orchid spark.
- Approve is filled orchid only on screens with no cobalt main button. Otherwise it is outlined.
- After approval, show the item as a normal solid card.
- Copilot never saves, moves or sends anything by itself, and never invents clients, payments or finished work.

## Logo

Two streams join one stem to form an F. The dot is the next thing to do and always matches the color of the streams.

- On white or cloud: `logo-cobalt.svg`. On deep-navy or cobalt: `logo-white.svg`. One color: `logo-ink.svg`.
- Keep half the mark's height free on every side.
- Smallest size: 24px with the name; below that use the mark alone, down to 20px.
- Never recolor it orchid, stretch, tilt, add shadows, use low contrast or drop the dot.

## Iconography

24px grid, 1.5px line, round ends, no fill. Icons are ink or `nav-text`; only the Copilot spark is orchid. In navigation an icon always has a word. An icon-only button needs a name for screen readers that says the action, such as Move Order form fixes.

## Images

- **Cover illustrations** are the picture style of the product: objects from the client's trade, thick outline, flat bright color. See CoverImage and the Covers group.
- **Flow lines** are for brand covers, slides and social posts on `deep-navy`: one field per layout, never behind text. They are not used inside the product.

## Accessibility

- Controls are at least 44px high.
- Everything works with a keyboard, and dragging always has a button that does the same.
- Results are announced with `role="status"`; failures with `role="alert"`.
- Screens were checked with automated tools. Real screen readers and phones have not been tested yet.
