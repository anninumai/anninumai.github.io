'use client';

import { useEffect, useState, type FormEvent } from 'react';

const STORAGE_KEY = 'annin-login';
const PASSWORD_HASH = '5ec27f137e30b75c8e7cfaca6bcb66e4d1ca57cdae2981dee8d3ef519b49033a';
const LOGIN_EVENT = 'annin-login-change';

export function isLoggedIn() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

async function sha256Hex(text: string) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function tryLogin(password: string) {
  const hash = await sha256Hex(password);
  if (hash !== PASSWORD_HASH) return false;
  try {
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {}
  window.dispatchEvent(new Event(LOGIN_EVENT));
  return true;
}

export function useLoggedIn() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  useEffect(() => {
    const update = () => setLoggedIn(isLoggedIn());
    update();
    window.addEventListener(LOGIN_EVENT, update);
    return () => window.removeEventListener(LOGIN_EVENT, update);
  }, []);
  return loggedIn;
}

export function PasswordForm({ compact = false }: { compact?: boolean }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const ok = await tryLogin(password);
    if (!ok) setError(true);
  };
  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <input
        type="password"
        value={password}
        onChange={(e) => { setPassword(e.target.value); setError(false); }}
        placeholder="パスワード"
        aria-label="パスワード"
        autoComplete="current-password"
        style={{
          padding: compact ? '6px 10px' : '10px 14px',
          border: '1px solid rgba(0,0,0,0.35)',
          borderRadius: 999,
          background: '#fff',
          color: '#111',
          fontSize: 14,
        }}
      />
      <button
        type="submit"
        style={{
          padding: compact ? '6px 14px' : '10px 20px',
          border: '1px solid rgba(0,0,0,0.35)',
          borderRadius: 999,
          background: '#111',
          color: '#fff',
          fontSize: 14,
          cursor: 'pointer',
        }}
      >
        ログイン
      </button>
      {error ? <span style={{ fontSize: 13, color: '#b00020' }}>パスワードが違います</span> : null}
    </form>
  );
}

export function LoginButton() {
  const loggedIn = useLoggedIn();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (loggedIn) setOpen(false);
  }, [loggedIn]);
  return (
    <div style={{ position: 'fixed', left: 16, bottom: 16, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      {open && !loggedIn ? (
        <div style={{ background: 'rgba(255,255,255,0.95)', border: '1px solid rgba(0,0,0,0.15)', borderRadius: 16, padding: 12, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
          <PasswordForm compact />
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="ログイン"
        style={{
          padding: '6px 14px',
          border: '1px solid rgba(0,0,0,0.25)',
          borderRadius: 999,
          background: 'rgba(255,255,255,0.85)',
          color: '#111',
          fontSize: 13,
          cursor: 'pointer',
          backdropFilter: 'blur(6px)',
        }}
      >
        {loggedIn ? 'ログイン中' : 'ログイン'}
      </button>
    </div>
  );
}
