import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useParams, useSearchParams } from 'react-router-dom'
import { ArrowDownRight, ArrowLeft, ArrowRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, Sparkles, Star, X } from 'lucide-react'
import { fallbackCategories, fallbackProducts } from './data'

const fmt = v => `₹${Number(v).toLocaleString('en-IN')}`
const img = (u, w = 900) => u?.replace(/w=\d+/, `w=${w}`)

// store hook, falls back to local data if api is dead
function useSt() {
  const [prods, setProds] = useState(fallbackProducts)
    const [cats, setCats] = useState(fallbackCategories)
  const [ok, setOk] = useState(false)
    const [crt, setCrt] = useState(() => JSON.parse(localStorage.getItem('nexora-cart') || '[]'))

  useEffect(() => {
    Promise.all([fetch('/api/products/'), fetch('/api/categories/')])
      .then(async ([r1, r2]) => {
          if (!r1.ok || !r2.ok) throw Error()
        const d1 = await r1.json()
        const d2 = await r2.json()
          setProds(d1)
          setCats(d2)
        setOk(true)
      })
      .catch(() => {})
  }, [])

    useEffect(() => localStorage.setItem('nexora-cart', JSON.stringify(crt)), [crt])

  const add = (p, qty = 1) => setCrt(arr => {
      const hit = arr.find(x => x.product.id === p.id)
    return hit ? arr.map(x => x.product.id === p.id ? { ...x, qty: x.qty + qty } : x) : [...arr, { product: p, qty }]
  })

    const upd = (id, qty) => setCrt(arr => qty < 1 ? arr.filter(x => x.product.id !== id) : arr.map(x => x.product.id === id ? { ...x, qty } : x))

  return { prods, cats, crt, add, upd, ok }
}

function Hdr({ cnt }) {
    const [opn, setOpn] = useState(false)
  return (
    <>
      <div className="announcement">A little something for your everyday <span>— free shipping over ₹2,499</span></div>
        <header className="header">
          <button className="icon-button mobile-menu" onClick={() => setOpn(!opn)} aria-label="Menu">{opn ? <X /> : <Menu />}</button>
        <Link to="/" className="brand">NEXORA<span>®</span></Link>
        <nav className={opn ? 'nav open' : 'nav'}>
            <NavLink to="/shop">Shop</NavLink>
          <a href="/#collections" onClick={() => setOpn(false)}>Collections</a>
          <a href="/#story" onClick={() => setOpn(false)}>Our story</a>
        </nav>
          <div className="header-actions">
            <Link className="search-link" to="/shop"><Search size={18} /><span>Search</span></Link>
            <Link className="cart-link" to="/cart"><ShoppingBag size={19} /><span>Bag</span><b>{cnt}</b></Link>
          </div>
      </header>
    </>
  )
}

function Ftr() {
  return (
    <footer className="footer">
        <div className="footer-top">
        <div>
          <Link to="/" className="brand">NEXORA<span>®</span></Link>
          <p>Thoughtful things. Everyday better.</p>
        </div>
          <div className="footer-links">
            <div>
              <strong>Explore</strong>
              <Link to="/shop">Shop all</Link>
              <a href="/#collections">Collections</a>
              <a href="/#story">Our story</a>
            </div>
            <div>
              <strong>Need a hand?</strong>
              <a href="mailto:hello@nexora.example">Contact us</a>
              <a href="mailto:hello@nexora.example">Shipping & returns</a>
            </div>
          </div>
        <div className="newsletter">
          <span className="eyebrow">A good note, now and then</span>
          <p>New arrivals, ideas, and little things worth knowing.</p>
            <form onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); alert('You’re on the list. See you soon!') }}>
              <input type="email" placeholder="Your email address" required />
              <button aria-label="Subscribe"><ArrowRight size={18} /></button>
            </form>
        </div>
      </div>
      <div className="footer-bottom">
          <span>© 2026 NEXORA Studio</span>
        <span>Made for the moments in between.</span>
        <span>India · ₹ INR</span>
      </div>
    </footer>
  )
}

function Card({ p, add, idx = 0 }) {
  const [lk, setLk] = useState(false)
    return (
      <article className="product-card" style={{ '--i': idx }}>
        <div className="product-visual">
          <Link to={`/product/${p.id}`} className="product-photo">
              <img src={img(p.image)} alt={p.name} loading="lazy" />
              <span className="product-tag">{p.featured ? 'Bestseller' : 'Considered choice'}</span>
          </Link>
          <button className={`heart ${lk ? 'liked' : ''}`} onClick={() => setLk(!lk)} aria-label="Save item">
              <Heart size={17} fill={lk ? 'currentColor' : 'none'} />
          </button>
          <button className="quick-add" onClick={() => add(p)}><span>Add to bag</span><Plus size={17} /></button>
        </div>
        <div className="product-meta">
            <div>
              <span className="product-category">{p.category_name || 'NEXORA'}</span>
              <Link to={`/product/${p.id}`}><h3>{p.name}</h3></Link>
            </div>
          <strong>{fmt(p.price)}</strong>
        </div>
        <div className="product-rating">
          <Star size={12} fill="currentColor" /><span>{p.rating}</span>
            <span className="rating-count">· Loved by our customers</span>
        </div>
      </article>
    )
}

function Grid({ items, add }) {
    if (!items.length) {
      return (
        <div className="empty-results">
          <Sparkles /><h3>Nothing here just yet</h3><p>Try another search or loosen your filters.</p>
        </div>
      )
    }
  return <div className="product-grid">{items.map((p, i) => <Card key={p.id} p={p} add={add} idx={i} />)}</div>
}

function HomePg({ st }) {
    const feat = st.prods.filter(p => p.featured).slice(0, 4)
  return (
    <main>
      <section className="hero">
          <div className="hero-image" />
        <div className="hero-content">
          <span className="eyebrow"><i /> THE ART OF THE EVERYDAY</span>
          <h1>Live a little<br /><em>more thoughtfully.</em></h1>
          <p>Everyday essentials, chosen with care. Good design, better living, and a little joy in the details.</p>
            <Link className="button dark" to="/shop">Discover the collection <ArrowDownRight size={17} /></Link>
          <span className="hero-note">01 — A considered collection</span>
        </div>
        <div className="hero-index"><span>01</span><span></span><span>03</span></div>
        <div className="hero-caption">Objects for everyday living <span>— EST. 2024</span></div>
      </section>

      <section className="intro section-wrap">
        <span className="eyebrow">A FEELING, NOT A TREND</span>
        <h2>The best things in life<br />are the ones you <em>keep.</em></h2>
        <p>Meet the pieces that make the ordinary feel a little more special.</p>
      </section>

      <section id="collections" className="collections section-wrap">
          <div className="section-heading">
          <div><span className="eyebrow">FIND YOUR EVERYDAY</span><h2>Shop by <em>mood.</em></h2></div>
          <Link className="text-link" to="/shop">Explore all <ArrowRight size={16} /></Link>
        </div>
        <div className="category-grid">
          {st.cats.map((c, i) => (
              <Link to={`/shop?category=${c.slug}`} className={`category-card category-${i}`} key={c.id}>
                <img src={img(c.image, 1000)} alt="" loading="lazy" />
                <span className="category-overlay" />
                <div>
                  <span className="category-no">0{i + 1} / 05</span>
                  <h3>{c.name}</h3>
                  <span className="category-arrow"><ArrowDownRight size={18} /></span>
                </div>
              </Link>
          ))}
        </div>
      </section>

      <section className="featured section-wrap">
        <div className="section-heading">
            <div><span className="eyebrow">THE GOOD STUFF</span><h2>Customer <em>favourites.</em></h2></div>
          <Link className="text-link" to="/shop">See everything <ArrowRight size={16} /></Link>
        </div>
        <Grid items={feat.length ? feat : st.prods.slice(0, 4)} add={st.add} />
      </section>

      <section className="manifesto" id="story">
        <div className="manifesto-photo">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90" alt="A calm, thoughtfully arranged retail space" loading="lazy" />
          <span>MADE FOR THE MOMENTS IN BETWEEN.</span>
        </div>
          <div className="manifesto-copy">
            <span className="eyebrow">LESS, BUT LOVELIER</span>
            <h2>Good things<br />make <em>good days.</em></h2>
            <p>We believe in buying less and loving what you have more. That’s why we look for honest materials, considered design, and pieces that earn their place in your everyday.</p>
            <Link className="text-link" to="/shop">A little more about us <ArrowRight size={16} /></Link>
            <span className="manifesto-mark">N.</span>
          </div>
      </section>

      <section className="quote-strip">
        <span className="quote-mark">“</span>
        <p>Surround yourself with things<br />that tell <em>your story.</em></p>
        <span className="quote-by">THE NEXORA EDIT — NO. 001</span>
      </section>
    </main>
  )
}

function ShopPg({ st }) {
  const [prm, setPrm] = useSearchParams()
    const [trm, setTrm] = useState(prm.get('search') || '')
  const [mn, setMn] = useState('')
  const [mx, setMx] = useState('')
    const [srt, setSrt] = useState('featured')
  const [mobF, setMobF] = useState(false)
  const cat = prm.get('category') || ''

  // client side filter so it still works offline
  const vis = useMemo(() => st.prods.filter(p =>
      (!cat || p.category_slug === cat) &&
      (!trm || `${p.name} ${p.category_name}`.toLowerCase().includes(trm.toLowerCase())) &&
      (!mn || Number(p.price) >= Number(mn)) &&
      (!mx || Number(p.price) <= Number(mx))
  ).sort((a, b) => srt === 'price' ? a.price - b.price : srt === '-price' ? b.price - a.price : srt === 'newest' ? new Date(b.created_at) - new Date(a.created_at) : Number(b.featured) - Number(a.featured)),
    [st.prods, cat, trm, mn, mx, srt])

    const clr = () => { setPrm({}); setTrm(''); setMn(''); setMx(''); setSrt('featured') }
  const actCat = st.cats.find(c => c.slug === cat)

  return (
    <main className="shop-page section-wrap">
      <div className="shop-top">
          <div>
            <span className="eyebrow">THE NEXORA COLLECTION</span>
            <h1>{actCat?.name || 'Shop all'}<em>.</em></h1>
          </div>
        <span className="results-count">{vis.length.toString().padStart(2, '0')} pieces to love</span>
      </div>

      <div className="shop-toolbar">
        <label className="catalog-search">
          <Search size={17} />
            <input placeholder="Find something lovely…" value={trm} onChange={e => setTrm(e.target.value)} />
            {trm && <button onClick={() => setTrm('')}><X size={15} /></button>}
        </label>
        <button className="filter-toggle" onClick={() => setMobF(!mobF)}><SlidersHorizontal size={16} /> Refine</button>
        <div className="sort-control">
          <span>Sort by</span>
            <select value={srt} onChange={e => setSrt(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price">Price: low to high</option>
              <option value="-price">Price: high to low</option>
            </select>
          <ChevronDown size={14} />
        </div>
      </div>

      <div className="shop-body">
          <aside className={`filters ${mobF ? 'filter-open' : ''}`}>
          <div className="filter-head"><span>REFINE BY</span><button onClick={clr}>Clear all</button></div>
          <div className="filter-group">
            <strong>Category</strong>
              <button className={!cat ? 'filter-option selected' : 'filter-option'} onClick={() => setPrm({})}>Everything <span>{st.prods.length}</span></button>
              {st.cats.map(c => (
                <button key={c.id} className={cat === c.slug ? 'filter-option selected' : 'filter-option'} onClick={() => setPrm({ category: c.slug })}>
                  {c.name}<span>{st.prods.filter(p => p.category_slug === c.slug).length}</span>
                </button>
              ))}
          </div>
          <div className="filter-group">
            <strong>Price range</strong>
            <div className="price-fields">
                <label><span>₹</span><input type="number" min="0" placeholder="Min" value={mn} onChange={e => setMn(e.target.value)} /></label>
              <span>to</span>
                <label><span>₹</span><input type="number" min="0" placeholder="Max" value={mx} onChange={e => setMx(e.target.value)} /></label>
            </div>
          </div>
          <div className="filter-note"><Sparkles size={15} /><span>Every piece is picked for quality, character, and everyday usefulness.</span></div>
        </aside>

        <div className="shop-results">
          <div className="active-chips">
            {actCat && <button onClick={() => setPrm({})}>{actCat.name}<X size={13} /></button>}
              {trm && <button onClick={() => setTrm('')}>“{trm}”<X size={13} /></button>}
              {(mn || mx) && <button onClick={() => { setMn(''); setMx('') }}>Price range<X size={13} /></button>}
          </div>
          <Grid items={vis} add={st.add} />
          <p className="listing-foot">Showing {vis.length} of {st.prods.length} considered things <span>— ENJOY THE LITTLE DETAILS</span></p>
        </div>
      </div>
      {!st.ok && <div className="api-note">Preview catalogue shown while the Django API is unavailable.</div>}
    </main>
  )
}

function DetPg({ st }) {
  const { id } = useParams()
    const p = st.prods.find(x => String(x.id) === id)
  const [q, setQ] = useState(1)
  const [okMsg, setOkMsg] = useState(false)

  if (!p) {
      return <main className="not-found"><h2>That piece has moved on.</h2><Link to="/shop" className="button dark">Back to the shop</Link></main>
  }

  return (
    <main className="detail-page section-wrap">
      <Link className="back-link" to="/shop"><ArrowLeft size={15} /> Back to collection</Link>
        <div className="detail-layout">
        <div className="detail-image">
          <img src={img(p.image, 1400)} alt={p.name} />
          <span>THE NEXORA EDIT</span>
        </div>
        <div className="detail-info">
            <span className="eyebrow">{p.category_name} · THE EVERYDAY EDIT</span>
          <h1>{p.name}<em>.</em></h1>
          <div className="detail-rating"><Star size={15} fill="currentColor" /><b>{p.rating}</b><span>Made for everyday</span></div>
          <div className="detail-price">{fmt(p.price)} <small>incl. of all taxes</small></div>
          <p className="detail-description">{p.description}</p>
          <div className="stock-line"><i /> In stock and ready to find a home <span>({p.stock} available)</span></div>
            <div className="detail-actions">
              <div className="quantity">
                <button onClick={() => setQ(Math.max(1, q - 1))}><Minus size={15} /></button>
                <span>{q.toString().padStart(2, '0')}</span>
                <button onClick={() => setQ(Math.min(p.stock, q + 1))}><Plus size={15} /></button>
              </div>
              <button className="button dark add-detail" onClick={() => { st.add(p, q); setOkMsg(true); setTimeout(() => setOkMsg(false), 1700) }}>
                {okMsg ? <><Check size={17} /> Added to your bag</> : <>Add to bag <span>{fmt(p.price * q)}</span></>}
              </button>
            </div>
          <div className="detail-perks">
            <div><span>01</span> Thoughtfully chosen</div>
              <div><span>02</span> Easy, lovely gifting</div>
            <div><span>03</span> Free shipping over ₹2,499</div>
          </div>
          <div className="detail-quote">“The little things make all the difference.” <span>— THE NEXORA PROMISE</span></div>
        </div>
      </div>

      <section className="detail-related">
          <div className="section-heading">
          <div><span className="eyebrow">WHILE YOU’RE HERE</span><h2>A few more <em>favourites.</em></h2></div>
          <Link className="text-link" to="/shop">Shop all <ArrowRight size={16} /></Link>
        </div>
        <Grid items={st.prods.filter(x => x.category_slug === p.category_slug && x.id !== p.id).slice(0, 3)} add={st.add} />
      </section>
    </main>
  )
}

function CrtPg({ st }) {
    const tot = st.crt.reduce((n, x) => n + Number(x.product.price) * x.qty, 0)
  const cnt = st.crt.reduce((n, x) => n + x.qty, 0)

  return (
    <main className="cart-page section-wrap">
      <span className="eyebrow">YOUR CONSIDERED PICKS</span>
      <h1>Your bag<em>.</em> <small>({cnt.toString().padStart(2, '0')})</small></h1>
      {!st.crt.length ? (
          <div className="cart-empty">
            <div className="empty-bag"><ShoppingBag size={31} /></div>
            <h2>A little room for something lovely.</h2>
            <p>Your bag is waiting for the pieces you’ll keep close.</p>
            <Link to="/shop" className="button dark">Find your favourites <ArrowRight size={16} /></Link>
          </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {st.crt.map(({ product: p, qty }) => (
                <article className="cart-item" key={p.id}>
                <Link to={`/product/${p.id}`} className="cart-thumb"><img src={img(p.image, 360)} alt="" /></Link>
                <div className="cart-item-info">
                  <span className="product-category">{p.category_name}</span>
                  <Link to={`/product/${p.id}`}><h3>{p.name}</h3></Link>
                  <span className="cart-unit">{fmt(p.price)} / piece</span>
                    <button className="remove-item" onClick={() => st.upd(p.id, 0)}>Remove</button>
                </div>
                <div className="cart-line-right">
                  <div className="quantity compact">
                      <button onClick={() => st.upd(p.id, qty - 1)}><Minus size={13} /></button>
                    <span>{qty.toString().padStart(2, '0')}</span>
                      <button onClick={() => st.upd(p.id, qty + 1)}><Plus size={13} /></button>
                  </div>
                  <strong>{fmt(p.price * qty)}</strong>
                </div>
              </article>
            ))}
          </div>

          <aside className="order-summary">
            <span className="eyebrow">A LITTLE RECAP</span>
            <h2>Order summary</h2>
              <div><span>Subtotal · {cnt} pieces</span><strong>{fmt(tot)}</strong></div>
            <div><span>Shipping</span><strong>{tot >= 2499 ? 'On us' : '₹99'}</strong></div>
            <div className="summary-total"><span>Total</span><strong>{fmt(tot + (tot >= 2499 ? 0 : 99))}</strong></div>
            <p>Taxes included where applicable. Shipping calculated at checkout.</p>
            {/* TODO: hook up actual checkout flow later */}
              <button className="button dark checkout" onClick={() => alert('Checkout is a demo feature. Your cart is saved for later.')}>
                Continue to checkout <ArrowRight size={16} />
              </button>
            <Link className="continue-shopping" to="/shop"><ArrowLeft size={14} /> Keep looking around</Link>
          </aside>
        </div>
      )}
    </main>
  )
}

export default function App() {
  const st = useSt()
    const cnt = st.crt.reduce((a, b) => a + b.qty, 0)
  return (
    <>
      <Hdr cnt={cnt} />
      <Routes>
          <Route path="/" element={<HomePg st={st} />} />
        <Route path="/shop" element={<ShopPg st={st} />} />
        <Route path="/product/:id" element={<DetPg st={st} />} />
          <Route path="/cart" element={<CrtPg st={st} />} />
        <Route path="*" element={<HomePg st={st} />} />
      </Routes>
      <Ftr />
    </>
  )
}
