# FreelanceFlow AI

A working prototype of one workspace for freelancers. It brings together projects, tasks, clients, a calendar, invoices and a copilot that suggests what to do next.

![Home screen with this week, today's tasks, active projects and unpaid invoices](docs/screenshots/home.png)

Everything is saved in your browser. There is no server, and the copilot is simulated.

## Run it

You need [Node.js](https://nodejs.org) 22.22, 24.15, 26 or newer.

```sh
npm install
npm run dev
```

Open the address it prints, then choose **Continue with Google** to open the example workspace. This is a demo button and does not contact Google. You can also create an account to start empty.

## What you can do

- **Projects and clients:** create, edit, archive and restore them, with Undo.
- **Tasks:** use a board with drag and drop, or a list. Add steps, estimates and due dates.
- **Calendar:** see the month, or a week with work planned around your events.
- **Invoices:** add GST, share a client page, record part payments and download a PDF.
- **Copilot:** ask about your work, turn a client brief into a project plan, or plan your day. Nothing is saved until you approve it.
- **Analytics:** see earnings and finished tasks by period.
- **Settings:** choose what Copilot can see, and export your data as CSV files.

| Tasks | Copilot |
| --- | --- |
| ![Task board with four columns](docs/screenshots/tasks.png) | ![Copilot answering what to prioritize today](docs/screenshots/copilot.png) |
| **Invoice** | **Analytics** |
| ![Invoice with its status and project](docs/screenshots/invoice.png) | ![Charts of earnings and completed tasks](docs/screenshots/analytics.png) |

It also works on phones:

<img src="docs/screenshots/phone.png" alt="Home screen on a phone" width="260">

## Limits

- **Use sample details.** Accounts are for demonstration and are not secure. Do not enter real passwords or bank details.
- **One browser.** Work stays in the browser where you made it, and client invoice links open only there.
- **Nothing is sent.** There are no emails or notifications. Password reset codes appear on screen.
- **Fixed date.** With sample data, today is always Monday 4 January 2027. Without it, the app uses the real date.

## Presenting

Add `?demo` to the address of any screen with the main menu, such as `/?demo`. A small panel then shows the loading, offline, Copilot error and page error screens.

To start over, open Settings, then Security and data, and clear or restore the sample data.

## How it is built

React, TypeScript and Vite, with React Router for pages and Zustand for saved data. Styling is plain CSS based on the design tokens. `@react-pdf/renderer` makes the PDF invoices.

| Folder | What it holds |
| --- | --- |
| `design/` | The original screens and design system |
| `src/pages/` | One pair per screen: `Name.view.tsx` is the markup, `Name.tsx` is the logic |
| `src/components/` | Shared parts, such as the menu and the invoice |
| `src/domain/` | Invoice, date, calendar and analytics rules |
| `src/store/` | Saving, undo and accounts |
| `src/copilot/` | The simulated copilot |
| `src/pdf/` | The PDF invoice |

### Connect a real AI service

Every screen talks to one interface, `CopilotProvider`, in [`src/copilot/provider.ts`](src/copilot/provider.ts). Write an object that matches it and set it at the bottom of that file. Keep API keys on a server, never in this browser code.

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app for development |
| `npm test` | Runs the automated tests |
| `npm run typecheck` | Checks the types |
| `npm run build` | Checks the types and builds the app into `dist/` |
| `npm run preview` | Opens the built app |

GitHub runs the tests and the build on every pull request and every push to `main`.

## Fonts

Inter and Manrope are used under the SIL Open Font License. The licence files are in [`src/pdf/fonts/`](src/pdf/fonts).
