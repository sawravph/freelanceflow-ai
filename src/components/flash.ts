import { useApp } from '../store/app';
/** The message after an action, with Undo when the action can be undone. */
export function useFlash() { const f = useApp(s => s.flash); return { msg: f?.text ?? '', undo: !!f?.undo, undoIt: () => useApp.getState().undo() }; }
