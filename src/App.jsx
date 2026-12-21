import { useState, useEffect, useMemo } from 'react'
import AdminPanel from './Admin.jsx'
import { Menu as MenuIcon, X, Phone, MessageCircle, MapPin, Star, Plus, Minus, Trash2, ShoppingCart, BedDouble, PartyPopper, ChefHat, Clock, Search, Check, Lock, Truck, Utensils, ArrowLeft } from 'lucide-react'

const WA = '918102348123'
const MAP = 'https://www.google.com/maps/search/?api=1&query=Four+Brothers+Family+Restaurant+Khiri+More+Paliganj'
const CATS = ['Signature Mains', 'Biryani & Pulao', 'Pan-Asian & Snacks', 'Breads & Sides']
const EMOJI = { 'Signature Mains': '🧀', 'Biryani & Pulao': '🍛', 'Pan-Asian & Snacks': '🥡', 'Breads & Sides': '🫓' }
const DEFAULT_MENU = [
  { id: 1, name: 'Special Chicken Biryani', cat: CATS[1], price: 160, veg: false, stock: true, feat: true },
  { id: 2, name: 'Veg Dum Pulao', cat: CATS[1], price: 110, veg: true, stock: true, feat: false },
  { id: 3, name: 'Egg Biryani', cat: CATS[1], price: 120, veg: false, stock: true, feat: false },
  { id: 4, name: 'Paneer Butter Masala', cat: CATS[0], price: 150, veg: true, stock: true, feat: true },
  { id: 5, name: 'Chicken Curry', cat: CATS[0], price: 170, veg: false, stock: true, feat: false },
  { id: 6, name: 'Chicken Chilli Dry', cat: CATS[2], price: 140, veg: false, stock: true, feat: true },
  { id: 7, name: 'Veg Hakka Noodles', cat: CATS[2], price: 90, veg: true, stock: true, feat: false },
  { id: 8, name: 'Veg Manchurian', cat: CATS[2], price: 100, veg: true, stock: true, feat: true },
  { id: 9, name: 'Butter Tandoori Roti', cat: CATS[3], price: 15, veg: true, stock: true, feat: false },
  { id: 10, name: 'Jeera Rice', cat: CATS[3], price: 80, veg: true, stock: true, feat: false },
]
const DEFAULT_BANNER = 'Free Birthday Decoration on Group Orders above ₹1,500'
const IMG = {
  hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=70',
  room: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=70',
  hall: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=70',
}
const btn = 'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold transition active:scale-95 '
const primary = btn + 'bg-saffron text-maroon-dark hover:brightness-110'
const maroonBtn = btn + 'bg-maroon text-white hover:bg-maroon-dark'
const outline = btn + 'border-2 border-white/80 text-white hover:bg-white/10'
const input = 'w-full rounded-lg border border-maroon/25 bg-white px-3 py-2.5 focus:border-saffron'

function useLS(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init } catch { return init }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage unavailable */ } }, [key, v])
  return [v, setV]
}
const inr = n => '₹' + Number(n).toLocaleString('en-IN')
const wa = text => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`
const VegDot = ({ veg }) => (
  <span title={veg ? 'Veg' : 'Non-Veg'} className={`inline-grid h-4 w-4 place-items-center border-2 ${veg ? 'border-leaf' : 'border-red-700'}`}>
    <span className={`h-2 w-2 rounded-full ${veg ? 'bg-leaf' : 'bg-red-700'}`} />
  </span>
)
const Photo = ({ src, alt, className }) => (
  <img src={src} alt={alt} loading="lazy" onError={e => { e.currentTarget.style.visibility = 'hidden' }} className={className} />
)

const u = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=70`
const CAT_IMG = {
  'Signature Mains': u('photo-1631452180519-c014fe946bc7'),
  'Biryani & Pulao': u('photo-1563379091339-03b21ab4a4f8'),
  'Pan-Asian & Snacks': u('photo-1512058564366-18510be2db19'),
}
const toImg = (file, cb) => {
  const r = new FileReader()
  r.onload = () => {
    const im = new Image()
    im.onload = () => {
      const k = Math.min(1, 480 / Math.max(im.width, im.height))
      const c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height)
      cb(c.toDataURL('image/jpeg', 0.75))
    }
    im.src = r.result
  }
  r.readAsDataURL(file)
}
function DishPic({ m, className }) {
  const [bad, setBad] = useState(false)
  const src = m.img || CAT_IMG[m.cat]
  return bad || !src
    ? <div className={`${className} grid place-items-center rounded-lg bg-saffron-soft text-4xl`}>{EMOJI[m.cat]}</div>
    : <img src={src} alt={m.name} loading="lazy" onError={() => setBad(true)} className={`${className} rounded-lg object-cover`} />
}

function Nav({ page, go, cartCount, openCart }) {
  const [open, setOpen] = useState(false)
  const links = [['home', 'Home'], ['menu', 'Menu & Order'], ['rooms', 'Celebrations'], ['admin', 'Admin']]
  const pick = p => { go(p); setOpen(false) }
  return (
    <header className="sticky top-0 z-40 bg-maroon text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => pick('home')} className="text-left leading-tight">
          <span className="block font-display text-xl text-saffron">Four Brothers</span>
          <span className="block text-xs text-white/80">Family Restaurant</span>
        </button>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([k, l]) => (
            <button key={k} onClick={() => pick(k)} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium ${page === k ? 'bg-white/15 text-saffron' : 'hover:bg-white/10'}`}>
              {k === 'admin' && <Lock size={14} />}{l}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={openCart} aria-label="Open order" className="relative rounded-lg p-2 hover:bg-white/10">
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-saffron px-1 text-xs font-bold text-maroon-dark">{cartCount}</span>}
          </button>
          <button className="rounded-lg p-2 hover:bg-white/10 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <MenuIcon />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/15 px-4 pb-3 md:hidden">
          {links.map(([k, l]) => <button key={k} onClick={() => pick(k)} className="flex w-full items-center gap-2 py-3 text-left font-medium">{k === 'admin' && <Lock size={14} />}{l}</button>)}
        </div>
      )}
    </header>
  )
}

function Home({ menu, go, onOpen }) {
  const featured = menu.filter(m => m.feat)
  return (
    <>
      <section className="relative overflow-hidden bg-maroon-dark text-white">
        <Photo src={IMG.hero} alt="Dining hall" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1"><MapPin size={14} />Khiri More, Paliganj</span>
            <span className="flex items-center gap-1.5 rounded-full bg-saffron px-3 py-1 font-semibold text-maroon-dark"><Star size={14} fill="currentColor" />4.8 on Google, 100+ reviews</span>
          </div>
          <h1 className="mt-5 max-w-2xl font-display text-4xl leading-tight md:text-6xl">Freshly Crafted Flavors, Warm Family Moments.</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">Authentic Biryani, Pulao, North Indian & Chinese, crafted fresh daily at Khiri More, Paliganj.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className={primary} onClick={() => go('menu')}>Explore Menu & Order</button>
            <button className={outline} onClick={() => go('rooms')}>Plan a Celebration</button>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-3xl text-maroon">Why choose Four Brothers</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[[ChefHat, 'Homestyle fresh food', 'Paneer dishes, biryani and Chinese cooked fresh to order.'], [Truck, 'Direct home delivery', 'Order straight from us with no app commission.'], [PartyPopper, 'Celebrations & catering', 'Birthdays and family gatherings with decoration.']].map(([I, t, d]) => (
            <div key={t} className="rounded-xl border border-saffron/50 bg-white p-5">
              <I className="text-maroon" size={28} />
              <h3 className="mt-3 text-lg font-bold">{t}</h3>
              <p className="mt-1 text-ink/75">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-saffron-soft/60 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl text-maroon">Chef's specials</h2>
            <button onClick={() => go('menu')} className="font-semibold text-maroon underline">See full menu</button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.length === 0 && <p className="col-span-full">No featured dishes yet. Mark dishes as featured in the Admin Panel.</p>}
            {featured.map(m => (
              <button key={m.id} onClick={() => onOpen(m.id)} className="rounded-xl bg-white p-4 text-left shadow-sm">
                <DishPic m={m} className="h-28 w-full" />
                <div className="mt-3 flex items-center gap-2"><VegDot veg={m.veg} /><span className="font-bold leading-tight">{m.name}</span></div>
                <div className="mt-1 font-semibold text-maroon">{inr(m.price)}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 rounded-2xl bg-maroon p-6 text-white md:grid-cols-2 md:p-8">
          <div className="space-y-2">
            <h2 className="font-display text-3xl text-saffron">Visit us</h2>
            <p className="flex items-start gap-2"><MapPin className="mt-1 shrink-0" size={18} />Khiri More, Paliganj Road, Bihar</p>
            <p className="flex items-center gap-2"><Clock size={18} />Open daily, 10:00 AM to 10:00 PM</p>
          </div>
          <div className="flex flex-wrap content-center gap-3">
            <a className={primary} href={`tel:+${WA}`}><Phone size={18} />Call 81023 48123</a>
            <a className={outline} href={MAP} target="_blank" rel="noreferrer"><MapPin size={18} />Open in Google Maps</a>
          </div>
        </div>
      </section>
    </>
  )
}

function MenuPage({ menu, cart, setCart, openCart, onOpen }) {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const list = useMemo(() => menu.filter(m => (cat === 'All' || m.cat === cat) && m.name.toLowerCase().includes(q.toLowerCase())), [menu, cat, q])
  const add = id => setCart(c => c.some(x => x.id === id) ? c.map(x => x.id === id ? { ...x, q: x.q + 1 } : x) : [...c, { id, q: 1 }])
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-display text-3xl text-maroon">Menu & Order</h1>
      <p className="text-ink/75">Order directly on WhatsApp. No commission, no app needed.</p>
      <div className="relative mt-4">
        <Search className="absolute left-3 top-3 text-ink/40" size={18} />
        <input className={input + ' pl-10'} placeholder="Search dishes" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {['All', ...CATS].map(c => <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${cat === c ? 'bg-maroon text-white' : 'bg-white text-maroon ring-1 ring-maroon/30'}`}>{c}</button>)}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.length === 0 && <p className="col-span-full">No dishes found. Try another word or category.</p>}
        {list.map(m => (
          <div key={m.id} onClick={() => onOpen(m.id)} className="flex cursor-pointer gap-3 rounded-xl bg-white p-3 shadow-sm">
            <DishPic m={m} className="h-24 w-24 shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-2"><VegDot veg={m.veg} /><span className="font-bold leading-tight">{m.name}</span></div>
              <span className="mt-1 w-fit rounded bg-cream px-2 py-0.5 text-xs text-maroon">{m.cat}</span>
              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="font-bold text-maroon">{inr(m.price)}</span>
                {m.stock
                  ? <button onClick={e => { e.stopPropagation(); add(m.id) }} className="flex items-center gap-1 rounded-lg bg-maroon px-3 py-1.5 text-sm font-semibold text-white"><Plus size={14} />Add to Order</button>
                  : <span className="text-sm font-semibold text-red-700">Sold out</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      {cart.length > 0 && <button onClick={openCart} className={primary + ' fixed bottom-24 left-4 z-30 shadow-xl'}><ShoppingCart size={18} />View order ({cart.reduce((s, x) => s + x.q, 0)})</button>}
    </section>
  )
}

function CartPanel({ menu, cart, setCart, close, onOrder }) {
  const [f, setF] = useState({ name: '', address: '', type: 'Home Delivery' })
  const rows = cart.map(c => ({ ...menu.find(m => m.id === c.id), q: c.q })).filter(r => r.name)
  const total = rows.reduce((s, r) => s + r.price * r.q, 0)
  const chg = (id, d) => setCart(c => c.map(x => x.id === id ? { ...x, q: x.q + d } : x).filter(x => x.q > 0))
  const send = () => {
    const lines = rows.map(r => `• ${r.name} x ${r.q} = ${inr(r.price * r.q)}`).join('\n')
    const addr = f.type === 'Home Delivery' ? `\nAddress / पता: ${f.address}` : ''
    onOrder({ items: rows.map(r => ({ name: r.name, price: r.price, q: r.q })), total, name: f.name, type: f.type, address: f.address })
    window.open(wa(`नमस्ते Four Brothers! Mujhe order dena hai / I want to order:\n\n${lines}\n\nTotal / कुल: ${inr(total)}\nName / नाम: ${f.name}\nType: ${f.type}${addr}`), '_blank')
  }
  const ready = rows.length > 0 && f.name.trim() && (f.type === 'Dine-in' || f.address.trim())
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={close}>
      <div className="flex h-full w-full max-w-md flex-col bg-cream" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between bg-maroon p-4 text-white">
          <h2 className="font-display text-xl">Your order</h2>
          <button onClick={close} aria-label="Close"><X /></button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {rows.length === 0 && <p>Your order is empty. Add dishes from the menu.</p>}
          {rows.map(r => (
            <div key={r.id} className="flex items-center justify-between rounded-lg bg-white p-3">
              <div><div className="font-semibold">{r.name}</div><div className="text-sm text-maroon">{inr(r.price)}</div></div>
              <div className="flex items-center gap-2">
                <button onClick={() => chg(r.id, -1)} className="rounded border p-1" aria-label="Less"><Minus size={14} /></button>
                <span className="w-5 text-center font-bold">{r.q}</span>
                <button onClick={() => chg(r.id, 1)} className="rounded border p-1" aria-label="More"><Plus size={14} /></button>
              </div>
            </div>
          ))}
          <input className={input} placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
          <select className={input} value={f.type} onChange={e => setF({ ...f, type: e.target.value })}><option>Home Delivery</option><option>Dine-in</option></select>
          {f.type === 'Home Delivery' && <textarea className={input} rows={2} placeholder="Delivery address" value={f.address} onChange={e => setF({ ...f, address: e.target.value })} />}
        </div>
        <div className="border-t bg-white p-4">
          <div className="mb-3 flex justify-between text-lg font-bold"><span>Total</span><span className="text-maroon">{inr(total)}</span></div>
          <button disabled={!ready} onClick={send} className={btn + 'w-full bg-leaf text-white disabled:opacity-40'}><MessageCircle size={18} />Send Order on WhatsApp</button>
          {!ready && rows.length > 0 && <p className="mt-2 text-center text-sm text-ink/60">Add your name{f.type === 'Home Delivery' ? ' and address' : ''} to continue.</p>}
        </div>
      </div>
    </div>
  )
}

function Rooms({ onBook }) {
  const [f, setF] = useState({ name: '', phone: '', type: 'Birthday Party', date: '', guests: '10' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const spaces = [['Birthday Party', 'Custom balloon and floral decoration with a menu for your guests.'], ['Family Dinner', 'Shared biryani, mains and breads for the whole family.'], ['Catering', 'Our food for your outdoor function.']]
  const send = () => { onBook(f); window.open(wa(`Namaste! Celebration enquiry:\nName: ${f.name}\nPhone: ${f.phone}\nEvent: ${f.type}\nDate: ${f.date}\nGuests: ${f.guests}`), '_blank') }
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-display text-3xl text-maroon">Celebrations & Events</h1>
      <div className="mt-5 overflow-hidden rounded-xl"><Photo src={IMG.hall} alt="Celebration setup" className="h-52 w-full object-cover" /></div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {spaces.map(([t, d]) => <button key={t} onClick={() => setF({ ...f, type: t })} className={`rounded-xl border-2 bg-white p-5 text-left ${f.type === t ? 'border-saffron' : 'border-transparent'}`}><h3 className="text-lg font-bold">{t}</h3><p className="mt-1 text-ink/75">{d}</p></button>)}
      </div>
      <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2">
          <input className={input} placeholder="Name" value={f.name} onChange={set('name')} />
          <input className={input} placeholder="Phone number" inputMode="tel" value={f.phone} onChange={set('phone')} />
          <select className={input} value={f.type} onChange={set('type')}>{spaces.map(([t]) => <option key={t}>{t}</option>)}</select>
          <input className={input} type="date" aria-label="Date" value={f.date} onChange={set('date')} />
          <input className={input} type="number" min="1" placeholder="Guests" value={f.guests} onChange={set('guests')} />
        </div>
        <button disabled={!f.name || !f.phone || !f.date} onClick={send} className={btn + 'mt-4 bg-leaf text-white disabled:opacity-40'}><MessageCircle size={18} />Reserve on WhatsApp</button>
      </div>
    </section>
  )
}

function MenuAdmin({ menu, setMenu, banner, setBanner, toast }) {
  const [ok, setOk] = useState(true)
  const [pin, setPin] = useState('')
  const [n, setN] = useState({ name: '', cat: CATS[0], price: '', veg: true, feat: false })
  const [b, setB] = useState(banner)
  if (!ok) return (
    <section className="mx-auto max-w-sm px-4 py-14">
      <div className="rounded-xl bg-white p-6 text-center shadow-sm">
        <Lock className="mx-auto text-maroon" />
        <h1 className="mt-2 font-display text-2xl text-maroon">Owner login</h1>
        <input className={input + ' mt-4 text-center text-2xl tracking-widest'} type="password" inputMode="numeric" maxLength={4} value={pin} onChange={e => setPin(e.target.value)} placeholder="----" />
        <button className={maroonBtn + ' mt-3 w-full'} onClick={() => pin === '1234' ? setOk(true) : toast('Wrong PIN. Try again.')}>Open Admin Panel</button>
        <button className="mt-3 text-sm text-maroon underline" onClick={() => setPin('1234')}>Demo PIN: 1234 (Click to auto-fill)</button>
      </div>
    </section>
  )
  const publish = () => {
    if (!n.name.trim() || !(Number(n.price) > 0)) return toast('Enter dish name and a price above 0.')
    setMenu(m => [...m, { ...n, id: Date.now(), price: Number(n.price), stock: true }])
    setN({ name: '', cat: CATS[0], price: '', veg: true, feat: false })
    toast('Published! The dish is now live on the website.')
  }
  const upd = (id, patch) => setMenu(m => m.map(x => x.id === id ? { ...x, ...patch } : x))
  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <h1 className="font-display text-3xl text-maroon">Admin Panel</h1>
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="font-bold">Announcement bar</h2>
        <div className="mt-2 flex gap-2"><input className={input} value={b} onChange={e => setB(e.target.value)} /><button className={maroonBtn} onClick={() => { setBanner(b); toast('Announcement updated.') }}>Update</button></div>
      </div>
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="font-bold">Add new dish</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input className={input} placeholder="Dish name" value={n.name} onChange={e => setN({ ...n, name: e.target.value })} />
          <select className={input} value={n.cat} onChange={e => setN({ ...n, cat: e.target.value })}>{CATS.map(c => <option key={c}>{c}</option>)}</select>
          <input className={input} type="number" min="1" placeholder="Price (₹)" value={n.price} onChange={e => setN({ ...n, price: e.target.value })} />
          <select className={input} value={n.veg ? 'v' : 'n'} onChange={e => setN({ ...n, veg: e.target.value === 'v' })}><option value="v">Veg</option><option value="n">Non-Veg</option></select>
        </div>
        <label className="mt-3 flex items-center gap-2"><input type="checkbox" checked={n.feat} onChange={e => setN({ ...n, feat: e.target.checked })} />Mark as featured on Home Page</label>
        <label className="mt-3 flex flex-wrap items-center gap-2 text-sm">Dish photo (optional): <input type="file" accept="image/*" onChange={e => e.target.files[0] && toImg(e.target.files[0], d => setN(x => ({ ...x, img: d })))} />{n.img && <span className="font-semibold text-leaf">Photo added ✓</span>}</label>
        <button className={primary + ' mt-3'} onClick={publish}>Publish to Live Website</button>
      </div>
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between"><h2 className="font-bold">Manage menu ({menu.length})</h2><button className="text-sm text-red-700 underline" onClick={() => { setMenu(DEFAULT_MENU); toast('Menu reset to default.') }}>Reset to Default Menu</button></div>
        <div className="mt-3 divide-y">
          {menu.map(m => (
            <div key={m.id} className="flex flex-wrap items-center gap-3 py-3">
              <DishPic m={m} className="h-12 w-12" /><label className="cursor-pointer text-xs text-maroon underline">Change photo<input type="file" accept="image/*" className="hidden" onChange={e => e.target.files[0] && toImg(e.target.files[0], d => upd(m.id, { img: d }))} /></label><VegDot veg={m.veg} /><span className="min-w-40 flex-1 font-semibold">{m.name}</span>
              <input className="w-24 rounded border px-2 py-1" type="number" min="1" value={m.price} onChange={e => upd(m.id, { price: Number(e.target.value) })} aria-label="Price" />
              <button onClick={() => upd(m.id, { stock: !m.stock })} className={`rounded px-3 py-1 text-sm font-semibold ${m.stock ? 'bg-leaf/15 text-leaf' : 'bg-red-100 text-red-700'}`}>{m.stock ? 'In stock' : 'Sold out'}</button>
              <button onClick={() => upd(m.id, { feat: !m.feat })} className={`rounded px-3 py-1 text-sm ${m.feat ? 'bg-saffron text-maroon-dark' : 'bg-cream'}`}>{m.feat ? 'Featured' : 'Not featured'}</button>
              <button onClick={() => setMenu(x => x.filter(y => y.id !== m.id))} aria-label="Delete" className="text-red-700"><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const DESC = {
  'Signature Mains': 'Cooked in a rich homestyle gravy with Indian spices. Goes well with roti or jeera rice.',
  'Biryani & Pulao': 'Fragrant rice cooked with whole spices, served hot. A filling meal for the whole family.',
  'Pan-Asian & Snacks': 'Indian-style Chinese, tossed in a hot pan with fresh vegetables and sauces.',
  'Breads & Sides': 'Served hot, the perfect partner for your favourite curry.',
}
function DishDetail({ m, menu, onClose, onOpen, onAdd }) {
  const [q, setQ] = useState(1)
  const similar = menu.filter(x => x.cat === m.cat && x.id !== m.id).slice(0, 4)
  const orderNow = () => window.open(wa(`नमस्ते Four Brothers! Mujhe order dena hai / I want to order:\n\n• ${m.name} x ${q} = ${inr(m.price * q)}\n\nTotal / कुल: ${inr(m.price * q)}`), '_blank')
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-cream">
      <div className="mx-auto max-w-4xl p-4 pb-16">
        <button onClick={onClose} className="mb-3 flex items-center gap-1 font-semibold text-maroon"><ArrowLeft size={18} />Back to menu</button>
        <div className="grid gap-6 md:grid-cols-2">
          <DishPic m={m} className="h-72 w-full md:h-96" />
          <div>
            <span className="rounded bg-saffron-soft px-2 py-0.5 text-xs text-maroon-dark">{m.cat}</span>
            <h1 className="mt-2 flex items-center gap-2 font-display text-3xl text-maroon"><VegDot veg={m.veg} />{m.name}</h1>
            <div className="mt-2 text-3xl font-bold text-maroon">{inr(m.price)}</div>
            <p className={`mt-1 text-sm font-semibold ${m.stock ? 'text-leaf' : 'text-red-700'}`}>{m.stock ? 'Available today' : 'Sold out right now'}</p>
            <p className="mt-4 text-ink/80">{m.desc || DESC[m.cat]}</p>
            <ul className="mt-4 space-y-1 text-sm"><li className="flex items-center gap-2"><Truck size={16} className="text-maroon" />Fast home delivery</li><li className="flex items-center gap-2"><Check size={16} className="text-maroon" />Zero commission, direct order</li></ul>
            {m.stock && (
              <>
                <div className="mt-5 flex items-center gap-3">
                  <span className="font-semibold">Quantity</span>
                  <button onClick={() => setQ(x => Math.max(1, x - 1))} className="rounded border bg-white p-1.5" aria-label="Less"><Minus size={16} /></button>
                  <span className="w-6 text-center text-lg font-bold">{q}</span>
                  <button onClick={() => setQ(x => x + 1)} className="rounded border bg-white p-1.5" aria-label="More"><Plus size={16} /></button>
                  <span className="ml-2 font-bold text-maroon">{inr(m.price * q)}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button className={maroonBtn} onClick={() => onAdd(m.id, q)}><ShoppingCart size={18} />Add to Order</button>
                  <button className={btn + 'bg-leaf text-white hover:brightness-110'} onClick={orderNow}><MessageCircle size={18} />Order Now on WhatsApp</button>
                </div>
              </>
            )}
          </div>
        </div>
        {similar.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display text-2xl text-maroon">Similar dishes</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
              {similar.map(x => (
                <button key={x.id} onClick={() => onOpen(x.id)} className="rounded-xl bg-white p-3 text-left shadow-sm">
                  <DishPic m={x} className="h-24 w-full" />
                  <div className="mt-2 flex items-center gap-2"><VegDot veg={x.veg} /><span className="font-semibold leading-tight">{x.name}</span></div>
                  <div className="font-bold text-maroon">{inr(x.price)}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Footer({ go }) {
  return (
    <footer className="mt-8 bg-maroon-dark text-white/85">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-display text-2xl text-saffron">Four Brothers</div>
          <p className="text-sm text-white/70">Family Restaurant</p>
          <p className="mt-3 text-sm">Fresh Biryani, North Indian and Chinese for the whole family.</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-saffron"><Star size={14} fill="currentColor" />4.8 on Google, 100+ reviews</p>
        </div>
        <div>
          <h3 className="font-bold text-white">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {[['home', 'Home'], ['menu', 'Menu & Order'], ['rooms', 'Celebrations'], ['admin', 'Owner Login']].map(([k, l]) => <li key={k}><button onClick={() => { go(k) }} className="hover:text-saffron">{l}</button></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" />Khiri More, Paliganj Road, Bihar</li>
            <li><a className="flex items-center gap-2 hover:text-saffron" href={`tel:+${WA}`}><Phone size={16} />81023 48123</a></li>
            <li><a className="flex items-center gap-2 hover:text-saffron" href={wa('Namaste!')} target="_blank" rel="noreferrer"><MessageCircle size={16} />Chat on WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white">Opening hours</h3>
          <p className="mt-3 flex items-center gap-2 text-sm"><Clock size={16} />Every day, 10:00 AM to 10:00 PM</p>
          <p className="mt-2 text-sm">Home delivery and celebration bookings available.</p>
          <a href={MAP} target="_blank" rel="noreferrer" className={primary + ' mt-4 text-sm'}><MapPin size={16} />Get directions</a>
        </div>
      </div>
      <div className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/60">© {new Date().getFullYear()} Four Brothers Family Restaurant. Veg and non-veg dishes are marked with green and red dots.</div>
    </footer>
  )
}

export default function App() {
  const [page, setPage] = useState('home')
  const [menu, setMenu] = useLS('fb_menu', DEFAULT_MENU)
  const [banner, setBanner] = useLS('fb_banner', DEFAULT_BANNER)
  const [bookings, setBookings] = useLS('fb_bookings', [])
  const [rooms, setRooms] = useLS('fb_rooms', [])
  const [workers, setWorkers] = useLS('fb_workers', [])
  const onBook = f => setBookings(b => [{ ...f, id: Date.now(), amount: 0, paid: 0, source: 'Online', status: 'Pending' }, ...b])
  const [orders, setOrders] = useLS('fb_orders', [])
  const [expenses, setExpenses] = useLS('fb_expenses', [])
  const onOrder = o => { setOrders(x => [{ ...o, id: Date.now(), status: 'New', date: new Date().toLocaleDateString('en-CA'), time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }, ...x]); setCart([]) }
  const [cart, setCart] = useState([])
  const [dishId, setDishId] = useState(null)
  const addToCart = (id, n) => { setCart(c => c.some(x => x.id === id) ? c.map(x => x.id === id ? { ...x, q: x.q + n } : x) : [...c, { id, q: n }]); toast('Added to your order.') }
  const dish = menu.find(m => m.id === dishId)
  const [cartOpen, setCartOpen] = useState(false)
  const [msg, setMsg] = useState('')
  const toast = t => { setMsg(t); setTimeout(() => setMsg(''), 2500) }
  const go = p => { setPage(p); window.scrollTo(0, 0) }
  return (
    <div className="min-h-screen pb-24">
      {banner && <div className="bg-saffron px-4 py-2 text-center text-sm font-semibold text-maroon-dark">{banner}</div>}
      <Nav page={page} go={go} cartCount={cart.reduce((s, x) => s + x.q, 0)} openCart={() => setCartOpen(true)} />
      <main>
        {page === 'home' && <Home menu={menu} go={go} onOpen={setDishId} />}
        {page === 'menu' && <MenuPage menu={menu} cart={cart} setCart={setCart} openCart={() => setCartOpen(true)} onOpen={setDishId} />}
        {page === 'rooms' && <Rooms onBook={onBook} />}
        {page === 'admin' && <AdminPanel bookings={bookings} setBookings={setBookings} rooms={rooms} setRooms={setRooms} workers={workers} setWorkers={setWorkers} orders={orders} setOrders={setOrders} expenses={expenses} setExpenses={setExpenses} toast={toast} menuTab={<MenuAdmin menu={menu} setMenu={setMenu} banner={banner} setBanner={setBanner} toast={toast} />} />}
      </main>
      <Footer go={go} />
      <a href={wa('Namaste! Mujhe Four Brothers se order karna hai.')} target="_blank" rel="noreferrer" className="fixed bottom-5 right-4 z-30 flex items-center gap-2 rounded-full bg-leaf px-5 py-3 font-bold text-white shadow-xl">
        <MessageCircle size={20} />Order on WhatsApp
      </a>
      {dish && <DishDetail key={dish.id} m={dish} menu={menu} onClose={() => setDishId(null)} onOpen={setDishId} onAdd={addToCart} />}
      {cartOpen && <CartPanel menu={menu} cart={cart} setCart={setCart} onOrder={onOrder} close={() => setCartOpen(false)} />}
      {msg && <div className="fixed left-1/2 top-16 z-[60] -translate-x-1/2 rounded-lg bg-ink px-4 py-2 text-white shadow-xl">{msg}</div>}
    </div>
  )
}
