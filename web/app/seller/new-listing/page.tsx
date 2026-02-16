
'use client';
import { useState } from 'react';
import { api } from '../../../lib/api';

export default function NewListing(){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priceRands, setPriceRands] = useState('');
  const [images, setImages] = useState<FileList | null>(null);
  const [message, setMessage] = useState('');

  async function submit(e: any){
    e.preventDefault();
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      const form = new FormData();
      form.append('title', title);
      form.append('description', description);
      form.append('priceRands', priceRands);
      if (images) Array.from(images).slice(0,5).forEach(f => form.append('images', f));
      const r = await fetch((process.env.NEXT_PUBLIC_API_URL||'http://localhost:4000') + '/api/listings/new', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token||''}` },
        body: form
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || 'Failed');
      setMessage(`Listing created. Fee due: R ${(data.listingFeeCents/100).toFixed(2)}. Please pay to proceed.`);
    } catch (e: any) {
      setMessage(e.message);
    }
  }

  return (
    <div className="max-w-xl mx-auto card">
      <h1 className="text-xl font-bold mb-4">Create a new listing</h1>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label>Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} />
        </div>
        <div>
          <label>Description</label>
          <textarea value={description} onChange={e=>setDescription(e.target.value)} />
        </div>
        <div>
          <label>Price (R)</label>
          <input value={priceRands} onChange={e=>setPriceRands(e.target.value)} />
        </div>
        <div>
          <label>Images (max 5)</label>
          <input type="file" multiple accept="image/*" onChange={e=>setImages(e.target.files)} />
        </div>
        <button className="btn">Submit</button>
      </form>
      {message && <div className="mt-3 text-sm">{message}</div>}
    </div>
  );
}
