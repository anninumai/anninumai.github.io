'use client';

import dynamic from 'next/dynamic';
import { PasswordForm, useLoggedIn } from '../login-gate';
import { V2Header } from '../(site)/v2-header';

const PersolContent = dynamic(() => import('./persol-content'), { ssr: false });

export default function PersolGate() {
  const loggedIn = useLoggedIn();
  if (loggedIn) return <PersolContent />;
  return (
    <div>
      <V2Header reserveSpace />
      <main style={{ maxWidth: 640, margin: '0 auto', padding: '80px 24px 120px' }}>
        <h1 style={{ fontSize: 28, marginBottom: 16 }}>PERSOL AI Interview</h1>
        <p style={{ lineHeight: 1.8, marginBottom: 24 }}>
          この案件の詳細は、パスワードをお持ちの方のみご覧いただけます。左下のログインボタン、または下の欄からパスワードを入力してください。
        </p>
        {loggedIn === null ? null : <PasswordForm />}
      </main>
    </div>
  );
}
