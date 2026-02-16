
import Link from 'next/link';

export default function ListingCard({ item }: any){
  const img = item.images?.[0]?.url || '/placeholder.png';
  return (
    <Link href={`/live-bids?id=${item.id}`} className="card block">
      <img src={img} className="h-48 w-full rounded object-cover" alt={item.title} />
      <div className="mt-3">
        <div className="text-sm text-gray-500">{item.category?.name || 'Uncategorized'}</div>
        <div className="text-lg font-semibold">{item.title}</div>
        <div className="text-blue-700 font-bold">R {(item.priceCents/100).toFixed(2)}</div>
      </div>
    </Link>
  );
}
