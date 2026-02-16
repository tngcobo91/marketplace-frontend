
'use client';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import ListingCard from '../components/ListingCard';

export default function HomePage(){
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{ api.get('/listings').then(r=> setItems(r.data)); },[]);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Featured Listings</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.map(i => <ListingCard key={i.id} item={i} />)}
      </div>
    </div>
  );
}
