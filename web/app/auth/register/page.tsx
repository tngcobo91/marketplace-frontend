
'use client';
import { useState } from 'react';
import { api, setToken } from '../../../lib/api';
import { useRouter } from 'next/navigation';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSeller, setIsSeller] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  async function submit(e: any){
    e.preventDefault();
    setError('');
    try {
      const r = await api.post('/auth/register', { name, email, password, isSeller });
      localStorage.setItem('token', r.data.token);
      setToken(r.data.token);
      router.push('/seller/verify');
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Registration failed');
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-xl font-bold mb-4">Register</h1>
      {error && <div className="mb-2 text-red-600 text-sm">{error}</div>}
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <input id="seller" type="checkbox" checked={isSeller} onChange={e=>setIsSeller(e.target.checked)} />
          <label htmlFor="seller">Register as Seller</label>
        </div>
        <button className="btn w-full">Create account</button>
      </form>
    </div>
  );
}
