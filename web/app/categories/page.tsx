
export default function Categories(){
  const cats = ['Smartphones','Laptops','Tablets','TVs','Audio & Headphones','Gaming Consoles','Cameras'];
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {cats.map(c => <li key={c} className="card">{c}</li>)}
      </ul>
    </div>
  )
}
