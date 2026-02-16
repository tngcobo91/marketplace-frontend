
'use client';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import dayjs from 'dayjs';

export default function LiveBids(){
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{ api.get('/listings').then(r=> setItems(r.data)); },[]);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Live Bids</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.filter(i=>i.status==='LIVE').map(i=> (
          <div key={i.id} className="card">
            <div className="flex gap-4">
              <img src={i.images?.[0]?.url || '/placeholder.png'} className="h-32 w-32 rounded object-cover" />
              <div>
                <div className="text-sm text-gray-500">{i.category?.name || 'Uncategorized'}</div>
                <div className="text-lg font-semibold">{i.title}</div>
                <div className="text-blue-700 font-bold">R {(i.priceCents/100).toFixed(2)}</div>
                {i.liveBidEndAt && <div className="text-sm">Ends: {dayjs(i.liveBidEndAt).format('YYYY-MM-DD HH:mm')}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
