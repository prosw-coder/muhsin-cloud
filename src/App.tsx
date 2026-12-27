import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpLeft, Bell, CalendarDays, Check,
  ChevronDown, ChevronLeft, Clock3, Filter, Globe2, Leaf, Menu,
  Search, ShoppingBasket, SlidersHorizontal, TrendingDown, TrendingUp,
  Wheat, X,
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

type Category = 'all' | 'vegetables' | 'fruits' | 'meat' | 'pantry'
type Product = {
  id: number; name: string; en: string; category: Exclude<Category, 'all'>
  wholesale: number; retail: number; unit: string; change: number; updated: string
}

const products: Product[] = [
  { id: 1, name: 'بندورة', en: 'Tomatoes', category: 'vegetables', wholesale: .32, retail: .65, unit: 'كغم', change: -4.2, updated: '08:30 ص' },
  { id: 2, name: 'خيار', en: 'Cucumbers', category: 'vegetables', wholesale: .48, retail: .85, unit: 'كغم', change: 2.1, updated: '08:30 ص' },
  { id: 3, name: 'بطاطا', en: 'Potatoes', category: 'vegetables', wholesale: .42, retail: .75, unit: 'كغم', change: 0, updated: '08:30 ص' },
  { id: 4, name: 'بصل', en: 'Onions', category: 'vegetables', wholesale: .38, retail: .70, unit: 'كغم', change: -1.8, updated: '08:30 ص' },
  { id: 5, name: 'تفاح', en: 'Apples', category: 'fruits', wholesale: 1.05, retail: 1.65, unit: 'كغم', change: 3.4, updated: '09:00 ص' },
  { id: 6, name: 'موز', en: 'Bananas', category: 'fruits', wholesale: .72, retail: 1.15, unit: 'كغم', change: -2.5, updated: '09:00 ص' },
  { id: 7, name: 'دجاج طازج', en: 'Fresh chicken', category: 'meat', wholesale: 1.55, retail: 2.00, unit: 'كغم', change: 1.2, updated: '09:15 ص' },
  { id: 8, name: 'بيض (طبق)', en: 'Eggs (tray)', category: 'meat', wholesale: 2.25, retail: 2.85, unit: 'طبق', change: 0.8, updated: '09:15 ص' },
  { id: 9, name: 'أرز', en: 'Rice', category: 'pantry', wholesale: 1.05, retail: 1.45, unit: 'كغم', change: 0, updated: 'أمس' },
  { id: 10, name: 'زيت نباتي', en: 'Vegetable oil', category: 'pantry', wholesale: 1.15, retail: 1.55, unit: 'لتر', change: -1.1, updated: 'أمس' },
]

const history = [
  { day: 'الأحد', price: 1.82 }, { day: 'الاثنين', price: 1.86 },
  { day: 'الثلاثاء', price: 1.84 }, { day: 'الأربعاء', price: 1.91 },
  { day: 'الخميس', price: 1.95 }, { day: 'الجمعة', price: 1.92 },
  { day: 'السبت', price: 2.00 },
]
const categories: { id: Category; ar: string; en: string }[] = [
  { id: 'all', ar: 'كل المنتجات', en: 'All products' },
  { id: 'vegetables', ar: 'الخضروات', en: 'Vegetables' },
  { id: 'fruits', ar: 'الفواكه', en: 'Fruits' },
  { id: 'meat', ar: 'الدجاج واللحوم', en: 'Meat & poultry' },
  { id: 'pantry', ar: 'مواد تموينية', en: 'Pantry' },
]

function App() {
  const [english, setEnglish] = useState(false)
  const [category, setCategory] = useState<Category>('all')
  const [priceType, setPriceType] = useState<'retail' | 'wholesale'>('retail')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(7)
  const [period, setPeriod] = useState('7D')
  const [mobileMenu, setMobileMenu] = useState(false)

  const visibleProducts = useMemo(() => products.filter((p) => {
    const categoryMatch = category === 'all' || p.category === category
    const query = search.trim().toLowerCase()
    return categoryMatch && (!query || p.name.includes(query) || p.en.toLowerCase().includes(query))
  }), [category, search])
  const selectedProduct = products.find((p) => p.id === selected) ?? products[6]
  const money = (value: number) => value.toFixed(2) + ' د.أ'
  const labels = english
    ? { overview: 'Market overview', daily: 'Daily prices', charts: 'Price trends', categories: 'Categories', search: 'Search products...', wholesale: 'Wholesale', retail: 'Retail', updated: 'Last checked today', viewAll: 'View all', market: 'Jordan food market', governorate: 'Amman, Jordan', title: 'Know the market. Make smarter choices.', subtitle: 'Daily food prices, wholesale and retail, in one clear place.', products: 'Products', tracked: 'Tracked products', movement: 'Market movement', updatedToday: 'Updated today', change: 'vs. previous day', trend: 'Price history', week: '7 days', month: '30 days', year: '1 year', demo: 'Preview data — not live market prices', browse: 'Browse prices', unit: 'Unit', price: 'Price', status: 'Daily market preview', up: 'Rising', down: 'Falling', stable: 'Stable' }
    : { overview: 'نظرة عامة', daily: 'الأسعار اليومية', charts: 'حركة الأسعار', categories: 'التصنيفات', search: 'ابحث عن منتج...', wholesale: 'جملة', retail: 'تجزئة', updated: 'آخر رصد اليوم', viewAll: 'عرض الكل', market: 'سوق الغذاء الأردني', governorate: 'عمّان، الأردن', title: 'اعرف السوق. وخذ قرارك بثقة.', subtitle: 'أسعار الغذاء بالجملة والتجزئة، في مكان واحد وبكل وضوح.', products: 'المنتجات', tracked: 'منتج ضمن المتابعة', movement: 'حركة السوق', updatedToday: 'تحديث اليوم', change: 'مقارنة باليوم السابق', trend: 'السجل السعري', week: '7 أيام', month: '30 يوماً', year: 'سنة', demo: 'بيانات معاينة — ليست أسعار السوق الفعلية', browse: 'تصفح الأسعار', unit: 'الوحدة', price: 'السعر', status: 'معاينة السوق اليومية', up: 'مرتفع', down: 'منخفض', stable: 'مستقر' }

  return (
    <div className={english ? 'app english' : 'app'} dir={english ? 'ltr' : 'rtl'}>
      <div className="demo-strip"><span className="pulse" />{labels.demo}<span className="strip-dot">•</span> {english ? 'Live data connection is not enabled yet' : 'لم يتم ربط مصادر الأسعار الحقيقية بعد'}</div>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Activity size={21} strokeWidth={2.8}/></span><span>PRICE<span className="brand-accent">JO</span><small>JORDAN MARKET INTELLIGENCE</small></span></a>
        <nav className={mobileMenu ? 'nav open' : 'nav'}>
          <a className="nav-link active" href="#overview">{labels.overview}</a>
          <a className="nav-link" href="#prices">{labels.daily}</a>
          <a className="nav-link" href="#trends">{labels.charts}</a>
          <a className="nav-link" href="#categories">{labels.categories}</a>
        </nav>
        <div className="top-actions">
          <button className="icon-button language-button" onClick={() => setEnglish(!english)}><Globe2 size={17}/><span>{english ? 'العربية' : 'EN'}</span></button>
          <button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i /></button>
          <button className="menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="overview">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> {labels.market} <span className="location"><span className="location-dot"/> {labels.governorate}</span></div>
            <h1>{labels.title.split('. ')[0]}<br/><span>{labels.title.split('. ')[1] ?? ''}</span></h1>
            <p>{labels.subtitle}</p>
            <a className="primary-button" href="#prices">{labels.browse}<ChevronLeft size={17}/></a>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
            <div className="hero-emblem"><ShoppingBasket size={57} strokeWidth={1.25}/><span>JO</span></div>
            <div className="floating-tag tag-top"><TrendingUp size={15}/><span>{english ? 'Market insights' : 'مؤشرات السوق'}</span></div>
            <div className="floating-tag tag-bottom"><Leaf size={15}/><span>{english ? 'Fresh data, daily' : 'بيانات متجددة يومياً'}</span></div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Market statistics">
          <article className="stat-card"><div className="stat-top"><span>{labels.products}</span><span className="stat-icon"><ShoppingBasket size={18}/></span></div><strong>10</strong><small>{labels.tracked}</small></article>
          <article className="stat-card"><div className="stat-top"><span>{labels.movement}</span><span className="stat-icon"><Activity size={18}/></span></div><strong className="stat-green">+1.2%</strong><small>{labels.change}</small></article>
          <article className="stat-card"><div className="stat-top"><span>{labels.updatedToday}</span><span className="stat-icon"><Clock3 size={18}/></span></div><strong>09:15</strong><small>{english ? 'AM · Sample timestamp' : 'صباحاً · توقيت تجريبي'}</small></article>
          <article className="stat-card stat-card-dark"><div className="stat-top"><span>{labels.status}</span><span className="live-indicator"><i/> PREVIEW</span></div><strong>{english ? 'Coming soon' : 'قريباً'}</strong><small>{english ? 'Verified source integration' : 'ربط مصادر الأسعار الموثوقة'}</small></article>
        </section>

        <section className="section-block" id="prices">
          <div className="section-heading"><div><div className="section-kicker">01 / {english ? 'MARKET BOARD' : 'لوحة السوق'}</div><h2>{labels.daily}</h2><p>{english ? 'Browse essential food prices across Jordan.' : 'تابع أسعار السلع الأساسية في السوق الأردني.'}</p></div><div className="date-chip"><CalendarDays size={16}/>{english ? 'Today' : 'اليوم'} · 27 {english ? 'Dec' : 'كانون الأول'} 2026</div></div>
          <div className="price-toolbar">
            <div className="segmented"><button className={priceType === 'retail' ? 'selected' : ''} onClick={() => setPriceType('retail')}>{labels.retail}</button><button className={priceType === 'wholesale' ? 'selected' : ''} onClick={() => setPriceType('wholesale')}>{labels.wholesale}</button></div>
            <div className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={labels.search}/>{search && <button onClick={() => setSearch('')} aria-label="Clear"><X size={15}/></button>}</div>
            <button className="filter-button"><SlidersHorizontal size={16}/><span>{english ? 'Filters' : 'تصفية'}</span></button>
          </div>
          <div className="category-tabs" id="categories">{categories.map((c) => <button key={c.id} className={category === c.id ? 'category-tab active' : 'category-tab'} onClick={() => setCategory(c.id)}>{english ? c.en : c.ar}</button>)}</div>
          <div className="product-table-wrap">
            <table className="product-table"><thead><tr><th>{english ? 'PRODUCT' : 'المنتج'}</th><th>{labels.unit}</th><th>{labels.price}</th><th>{english ? 'DAILY CHANGE' : 'التغير اليومي'}</th><th>{english ? 'LAST UPDATE' : 'آخر تحديث'}</th><th/></tr></thead>
              <tbody>{visibleProducts.map((p) => <tr key={p.id} className={selected === p.id ? 'row-selected' : ''} onClick={() => setSelected(p.id)}><td><div className="product-name"><span className={'product-icon product-' + p.category}>{p.category === 'vegetables' ? <Leaf size={17}/> : p.category === 'fruits' ? <Wheat size={17}/> : p.category === 'meat' ? <ShoppingBasket size={17}/> : <ShoppingBasket size={17}/>}</span><span><b>{english ? p.en : p.name}</b><small>{english ? 'Jordan market' : 'السوق الأردني'}</small></span></div></td><td>{p.unit}</td><td className="price-cell">{money(priceType === 'retail' ? p.retail : p.wholesale)}</td><td><span className={p.change > 0 ? 'change up' : p.change < 0 ? 'change down' : 'change stable'}>{p.change > 0 ? <ArrowUpLeft size={14}/> : p.change < 0 ? <ArrowDownRight size={14}/> : <span>—</span>}{Math.abs(p.change).toFixed(1)}%</span></td><td className="update-cell">{p.updated}</td><td><ChevronLeft size={16} className="row-arrow"/></td></tr>)}</tbody>
            </table>
            {visibleProducts.length === 0 && <div className="empty-state">{english ? 'No matching products found.' : 'لم يتم العثور على منتجات مطابقة.'}</div>}
          </div>
          <div className="table-foot"><span>{english ? 'Showing' : 'عرض'} {visibleProducts.length} {english ? 'of' : 'من'} 10 {english ? 'products' : 'منتجات'}</span><button onClick={() => {setCategory('all');setSearch('')}}>{labels.viewAll}<ChevronDown size={14}/></button></div>
        </section>

        <section className="section-block trend-section" id="trends">
          <div className="section-heading"><div><div className="section-kicker">02 / {english ? 'PRICE ANALYTICS' : 'تحليل الأسعار'}</div><h2>{labels.trend}</h2><p>{english ? 'Track how prices move over time.' : 'راقب تغير أسعار المنتجات عبر الزمن.'}</p></div><div className="period-tabs">{['7D','30D','1Y'].map((p) => <button key={p} onClick={() => setPeriod(p)} className={period === p ? 'active' : ''}>{p}</button>)}</div></div>
          <div className="chart-card">
            <div className="chart-top"><div><span className="chart-label">{english ? selectedProduct.en : selectedProduct.name}</span><strong>{money(priceType === 'retail' ? selectedProduct.retail : selectedProduct.wholesale)}<small> / {selectedProduct.unit}</small></strong></div><span className="chart-source"><span className="source-dot"/> {english ? 'Illustrative trend' : 'اتجاه توضيحي'}</span></div>
            <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={history} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}><defs><linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c5f500" stopOpacity={0.22}/><stop offset="95%" stopColor="#c5f500" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#292d30" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#858b8e', fontSize: 11 }} tickFormatter={(v) => english ? ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][history.findIndex((x) => x.day === v)] : v}/><YAxis orientation={english ? 'left' : 'right'} axisLine={false} tickLine={false} tick={{ fill: '#858b8e', fontSize: 11 }} domain={['dataMin - 0.1','dataMax + 0.1']} tickFormatter={(v) => v.toFixed(1)}/><Tooltip contentStyle={{ background: '#202427', border: '1px solid #3a4043', borderRadius: 10, color: '#fff', fontFamily: 'inherit' }} formatter={(v) => [money(Number(v)), english ? 'Price' : 'السعر']}/><Area type="monotone" dataKey="price" stroke="#c5f500" strokeWidth={2.5} fill="url(#priceFill)" dot={false} activeDot={{ r: 5, fill: '#c5f500', stroke: '#111315', strokeWidth: 3 }}/></AreaChart></ResponsiveContainer></div>
            <div className="chart-legend"><span><i/> {english ? 'Price per unit' : 'السعر لكل وحدة'}</span><span>{english ? 'Illustrative sample only' : 'مثال توضيحي فقط'}</span></div>
          </div>
        </section>

        <section className="insight-banner"><div className="insight-icon"><Activity size={24}/></div><div><span>{english ? 'THE PRICE JO PROMISE' : 'وعد PRICE JO'}</span><h3>{english ? 'Clear prices. Trusted sources. Better decisions.' : 'أسعار واضحة. مصادر موثوقة. قرارات أفضل.'}</h3><p>{english ? 'Every published price will show its source, market, unit and last verification time.' : 'كل سعر منشور سيعرض مصدره والسوق ووحدة القياس ووقت آخر تحقق.'}</p></div><div className="insight-mark">PJ<span>.</span></div></section>
      </main>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Activity size={18}/></span><span>PRICE<span className="brand-accent">JO</span><small>JORDAN MARKET INTELLIGENCE</small></span></a><span>{english ? 'Built for a clearer food market in Jordan.' : 'منصة لشفافية أكبر في سوق الغذاء الأردني.'}</span><span>© 2026 PRICE JO</span></footer>
    </div>
  )
}

export default App
