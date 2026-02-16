
'use client';
import { useState } from 'react';
import { api, setToken } from '../../../lib/api';
import { useRouter } from 'next/navigation';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function submit(e: any){
    e.preventDefault();
    setError('');
    try {
      const r = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', r.data.token);
      setToken(r.data.token);
      router.push('/');
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      {error && <div className="mb-2 text-red-600 text-sm">{error}</div>}
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn w-full">Login</button>
      </form>
    </div>
  );
}
