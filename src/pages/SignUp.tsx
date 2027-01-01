import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFields } from '../components/form';
import { isEmail } from '../domain/format';
import { useApp } from '../store/app';
import { SignUpView } from './SignUp.view';

/** The password field shared by sign up, reset and settings. */
export function passwordHelp(password: string, tried: boolean, counted = false) {
  const ok = password.length >= 10;
  return { okPw: ok, pk: !ok && tried ? 'er' : 'hn', pc: ok ? 'var(--status-done-text)' : tried ? 'var(--status-overdue-text)' : 'var(--slate)', pm: ok ? 'Long enough.' : `Use at least 10 characters.${counted ? ` You have ${password.length}.` : ''}` };
}
export function useReveal() { const [show, set] = useState(false); return { pt: show ? 'text' : 'password', pl: show ? 'Hide' : 'Show', flipP: () => set(!show) }; }

function useSignUp() {
  const go = useNavigate(), [tried, setTried] = useState(false), [busy, setBusy] = useState(false), [taken, setTaken] = useState('');
  const { v, on } = useFields({ name: '', email: '', pw: '' }), help = passwordHelp(v.pw, tried, true);
  const enter = async (e: FormEvent) => {
    e.preventDefault(); setTried(true); if (!help.okPw || !v.name.trim() || !isEmail(v.email)) return;
    setBusy(true); const ok = await useApp.getState().signUp(v.name, v.email, v.pw); setBusy(false);
    if (ok) go('/onboarding'); else setTaken(v.email);
  };
  return {
    v, on, busy, enter, ...help, ...useReveal(), noName: tried && !v.name.trim(),
    badEmail: taken && taken === v.email ? 'This browser already has an account with that email. Log in instead.' : tried && !isEmail(v.email) ? 'Enter a full email address, like name@company.com.' : '',
    google: () => { useApp.getState().openDemo(); },
  };
}
export type SignUpVM = ReturnType<typeof useSignUp>;
export function SignUp() { return <SignUpView vm={useSignUp()} />; }
