import { beforeEach, describe, expect, it } from 'vitest';
import { add, patch, pipe, remove, useApp, workspaceByCode } from './app';
import { demoWorkspace, withSample, withoutSample } from './workspace';
import { clientDeleteBlock } from '../domain/rules';

const app = () => useApp.getState(), stored = () => JSON.stringify(Object.values(localStorage));
beforeEach(() => { app().logOut(); localStorage.clear(); useApp.setState({ accounts: [] }); });

describe('saving and undo', () => {
  beforeEach(() => app().openDemo());
  it('saves every change', () => { app().update(patch('tasks', 'form', { status: 'Completed' })); expect(JSON.parse(localStorage.getItem('freelanceflow.workspace.demo')!).tasks.find((t: { id: string }) => t.id === 'form').status).toBe('Completed'); });
  it('undoes one change and keeps later ones', () => {
    app().update(patch('tasks', 'form', { status: 'Completed' }), { say: 'Done' }); const { flash } = app();
    app().update(patch('tasks', 'page', { name: 'Renamed' })); useApp.setState({ flash }); app().undo();
    expect(app().ws!.tasks.find(t => t.id === 'form')!.status).toBe('In Progress'); expect(app().ws!.tasks.find(t => t.id === 'page')!.name).toBe('Renamed');
  });
  it('puts a deleted project back where it was, with its tasks', () => {
    const before = app().ws!; app().update(pipe(remove('projects', 'bakery'), w => ({ ...w, tasks: w.tasks.filter(t => t.projectId !== 'bakery') })), { say: 'Deleted' });
    expect(app().ws!.tasks).toHaveLength(7); app().undo(); expect(app().ws!.projects.map(p => p.id)).toEqual(before.projects.map(p => p.id)); expect(app().ws!.tasks.map(t => t.id)).toEqual(before.tasks.map(t => t.id));
  });
  it('removes something added', () => { app().update(add('events', { id: 'x', title: 'Call', from: '2027-01-05', to: '2027-01-05', projectId: '' }), { say: 'Added' }); app().undo(); expect(app().ws!.events).toHaveLength(2); });
  it('finds an invoice link by its workspace code', () => { expect(workspaceByCode('alex')?.invoices).toHaveLength(8); expect(workspaceByCode('nope')).toBeNull(); });
});
describe('accounts', () => {
  it('signs up, logs out and logs in, and never stores the password', async () => {
    expect(await app().signUp('Test Person', 'test@example.com', 'sample-words-1')).toBe(true); expect(stored()).not.toContain('sample-words-1');
    app().update(w => ({ ...w, settings: { ...w.settings, workspace: 'Kept' } })); app().logOut(); expect(app().ws).toBeNull();
    expect(await app().logIn('test@example.com', 'wrong-words-1', true)).toBe(false); expect(await app().logIn('TEST@example.com', 'sample-words-1', true)).toBe(true); expect(app().ws!.settings.workspace).toBe('Kept');
  });
  it('refuses a second account with the same email', async () => { await app().signUp('A', 'a@example.com', 'sample-words-1'); expect(await app().signUp('B', 'A@example.com', 'sample-words-2')).toBe(false); });
  it('changes the password', async () => { await app().signUp('A', 'a@example.com', 'sample-words-1'); await app().setPassword(app().accountId!, 'sample-words-2'); expect(await app().checkPassword('sample-words-1')).toBe(false); expect(await app().checkPassword('sample-words-2')).toBe(true); });
});
describe('sample data and deletion rules', () => {
  it('clears the sample and keeps what the person made', () => { const w = add('clients', { id: 'mine', name: 'Mine', company: '', email: '', phone: '', website: '', city: '', since: '', note: '' })(demoWorkspace()); const c = withoutSample(w); expect(c.clients.map(x => x.id)).toEqual(['mine']); expect([c.projects, c.tasks, c.invoices, c.events].flat()).toEqual([]); expect(withSample(c).clients).toHaveLength(6); });
  it('blocks deleting a client who has projects', () => { const w = demoWorkspace(); expect(clientDeleteBlock('leela', w.projects)).toBe('2 linked projects'); expect(clientDeleteBlock('nobody', w.projects)).toBeNull(); });
});
