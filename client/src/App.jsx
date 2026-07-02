import { useMemo, useState } from 'react';
import { Search, ShoppingBag, Star, Plus, Minus, Leaf, Truck, ShieldCheck, X } from 'lucide-react';
import { products } from './data';
import './styles.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const visible = useMemo(() => products.filter((p) =>
    (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())), [query, category]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
  const update = (id, delta) => setCart((old) => ({ ...old, [id]: Math.max(0, (old[id] || 0) + delta) }));

  return <div>
    <header><a className="brand" href="#"><span>F</span> FreshCart</a><nav><a href="#shop">Shop</a><a href="#why">Why us</a></nav><button className="cart" onClick={() => setOpen(true)}><ShoppingBag size={20}/> Cart <b>{count}</b></button></header>
    <main>
      <section className="hero"><div><p className="eyebrow"><Leaf size={16}/> FRESH FROM LOCAL FARMS</p><h1>Groceries that feel<br/><em>good.</em></h1><p>Thoughtfully sourced essentials, delivered to your doorstep in under 60 minutes.</p><a className="primary" href="#shop">Shop fresh picks →</a></div><div className="hero-art"><span>🥑</span><span>🍊</span><span>🥦</span><small>Picked today<br/><b>Delivered today</b></small></div></section>
      <section className="trust" id="why"><div><Truck/> <span><b>60-min delivery</b><small>Across the city</small></span></div><div><ShieldCheck/><span><b>Quality checked</b><small>Every single order</small></span></div><div><Leaf/><span><b>Locally sourced</b><small>Better for everyone</small></span></div></section>
      <section className="shop" id="shop"><div className="section-head"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Fresh picks</h2></div><label><Search size={18}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search groceries"/></label></div>
        <div className="chips">{categories.map((c)=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div>
        <div className="grid">{visible.map((p)=><article key={p.id}><div className="product-art"><span>{p.emoji}</span><i>{p.stock < 10 ? 'Only a few left' : 'Fresh today'}</i></div><p>{p.category} · {p.unit}</p><h3>{p.name}</h3><div className="rating"><Star size={14} fill="currentColor"/> {p.rating}</div><footer><strong>₹{p.price}</strong>{cart[p.id] ? <div className="counter"><button onClick={()=>update(p.id,-1)}><Minus/></button><b>{cart[p.id]}</b><button onClick={()=>update(p.id,1)}><Plus/></button></div> : <button className="add" onClick={()=>update(p.id,1)}><Plus/> Add</button>}</footer></article>)}</div>
      </section>
    </main>
    {open && <aside className="drawer"><div className="overlay" onClick={()=>setOpen(false)}/><div className="panel"><button className="close" onClick={()=>setOpen(false)}><X/></button><h2>Your basket</h2>{count===0?<p>Your basket is waiting for something fresh.</p>:products.filter(p=>cart[p.id]).map(p=><div className="line" key={p.id}><span>{p.emoji}</span><div><b>{p.name}</b><small>{cart[p.id]} × ₹{p.price}</small></div><strong>₹{cart[p.id]*p.price}</strong></div>)}<div className="total"><span>Total</span><b>₹{total}</b></div><button className="checkout" disabled={!count}>Proceed to checkout</button></div></aside>}
    <footer className="site-footer">FreshCart · Built with care by Pooja Vishnumolakala</footer>
  </div>;
}

