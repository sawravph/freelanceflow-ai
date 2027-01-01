import { useRef, useState, type SyntheticEvent } from 'react';
import { useFields } from '../components/form';
import { isEmail } from '../domain/format';
import { resetCode, sameEmail } from '../store/accounts';
import { useApp } from '../store/app';
import { ResetPasswordView } from './ResetPassword.view';
import { passwordHelp, useReveal } from './SignUp';

const LASTS = 15 * 60_000;
function useResetPassword() {
  const accounts = useApp(s => s.accounts), [step, setStep] = useState(1), [err, setErr] = useState(0), [again, setAgain] = useState(false), made = useRef(0), [code, setCode] = useState('');
  const { v, on } = useFields({ email: '', code: '', pw: '' }), account = accounts.find(a => sameEmail(a.email, v.email)), help = passwordHelp(v.pw, err === 3);
  const send = () => { setCode(account ? resetCode() : ''); made.current = Date.now(); };
  const step_ = (n: number, ok: boolean) => { if (ok) { setStep(n); setErr(0); } else setErr(step); };
  const typed = /^[0-9]{6}$/.test(v.code), right = typed && !!code && v.code === code && Date.now() - made.current < LASTS;
  return {
    v, on, s1: step === 1, s2: step === 2, s3: step === 3, s4: step === 4, e1: err === 1, e2: err === 2 && !right, ...help, ...useReveal(),
    e2T: !typed ? 'Enter all 6 numbers.' : 'That code does not match, or it is more than 15 minutes old.',
    codeNote: code ? `Prototype: no email is sent. Your code is ${code}.` : 'Prototype: no account in this browser uses that email, so there is no code to show.',
    rs: again ? 'New code made' : 'Send a new code', resend: () => { send(); setAgain(true); },
    n1: (e: SyntheticEvent) => { e.preventDefault(); const ok = isEmail(v.email); if (ok) send(); step_(2, ok); },
    n2: (e: SyntheticEvent) => { e.preventDefault(); step_(3, right); },
    n3: async (e: SyntheticEvent) => { e.preventDefault(); if (!help.okPw || !account) return setErr(3); await useApp.getState().setPassword(account.id, v.pw); await useApp.getState().logIn(account.email, v.pw, true); step_(4, true); },
  };
}
export type ResetPasswordVM = ReturnType<typeof useResetPassword>;
export function ResetPassword() { return <ResetPasswordView vm={useResetPassword()} />; }
