import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFields } from '../components/form';
import { useApp } from '../store/app';
import { LoginView } from './Login.view';
import { useReveal } from './SignUp';

function useLogin() {
  const go = useNavigate(), from = (useLocation().state as { from?: string } | null)?.from ?? '/', [wrong, setWrong] = useState<'' | 'empty' | 'match'>(''), [busy, setBusy] = useState(false);
  const { v, on } = useFields({ email: '', pw: '', keep: true }, () => setWrong(''));
  const enter = async (e: FormEvent) => {
    e.preventDefault(); if (!v.pw || !v.email) return setWrong('empty');
    setBusy(true); const ok = await useApp.getState().logIn(v.email, v.pw, v.keep); setBusy(false);
    if (ok) go(from, { replace: true }); else setWrong('match');
  };
  return {
    v, on, busy, enter, ...useReveal(), wrong: !!wrong, google: () => { useApp.getState().openDemo(); return from; },
    wt: wrong === 'match' ? 'That email and password do not match' : v.email ? 'Enter your password' : 'Enter your email and password',
    wd: wrong === 'match' ? 'Check for typing mistakes, or reset your password. Accounts are kept in the browser they were made in.' : 'To look around without an account, use the Google button. It opens a sample workspace.',
  };
}
export type LoginVM = ReturnType<typeof useLogin>;
export function Login() { return <LoginView vm={useLogin()} />; }
