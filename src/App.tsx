import { useMemo, useRef, useState } from 'react'
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bell, CalendarDays,
  ChevronDown, ChevronLeft, Clock3, Globe2, Leaf, Menu, Search, ShoppingBasket,
  TrendingDown, TrendingUp, Wheat, X,
} from 'lucide-react'
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

type Category = 'all' | 'vegetables' | 'fruits'
type Product = {
  id: string
  name: string
  en: string
  category: Exclude<Category, 'all'>
  low: number
  high: number
  unit: string
  marketDate: string
  market: string
  source: string
  sourceUrl: string
  change?: number
}

const products: Product[] = [
  { id: 'eggplant', name: 'باذنجان أسود عجمي', en: 'Black eggplant', category: 'vegetables', low: .20, high: .30, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي (يحتاج مطابقة مع النشرة الأصلية)', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
  { id: 'onion', name: 'بصل ناشف', en: 'Dry onions', category: 'vegetables', low: .30, high: .45, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
  { id: 'potato', name: 'بطاطا', en: 'Potatoes', category: 'vegetables', low: .40, high: .55, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
  { id: 'tomato', name: 'بندورة', en: 'Tomatoes', category: 'vegetables', low: .07, high: .15, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
  { id: 'cucumber', name: 'خيار', en: 'Cucumbers', category: 'vegetables', low: .35, high: .60, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
  { id: 'cauliflower', name: 'زهرة', en: 'Cauliflower', category: 'vegetables', low: .20, high: .35, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
  { id: 'lemon', name: 'ليمون', en: 'Lemons', category: 'fruits', low: .60, high: .80, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
  { id: 'olive', name: 'زيتون', en: 'Olives', category: 'fruits', low: .60, high: 1.20, unit: 'كغم', marketDate: '26-12-2026', market: 'سوق عمّان المركزي – جملة', source: 'الوكيل الإخباري، نقلاً عن نشرة السوق المركزي', sourceUrl: 'https://alwakeelnews.com/Section_1/اخبار-محلية/أسعار-الخضار-في-السوق-المركزي-السبت_592261' },
]

const fmt = (v: number) => v.toFixed(2) + ' د.أ'
const categories: { id: Category; ar: string; en: string }[] = [
  { id: 'all', ar: 'كل المنتجات', en: 'All products' },
  { id: 'vegetables', ar: 'الخضروات', en: 'Vegetables' },
  { id: 'fruits', ar: 'الفواكه', en: 'Fruits' },
]

function App() {
  const [english, setEnglish] = useState(false)
  const [category, setCategory] = useState<Category>('all')
  const [priceType, setPriceType] = useState<'wholesale' | 'retail'>('wholesale')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  const visible = useMemo(() => products.filter(p => {
    const categoryMatch = category === 'all' || p.category === category
    const q = search.trim().toLowerCase()
    return categoryMatch && (!q || p.name.includes(q) || p.en.toLowerCase().includes(q))
  }), [category, search])
  const t = english ? {
    overview: 'Overview', prices: 'Market prices', trends: 'Price trends', categories: 'Categories',
    title1: 'Know the market.', title2: 'Choose with confidence.',
    subtitle: 'Verified wholesale market observations for essential produce in Jordan.',
    browse: 'Explore prices', market: 'Jordan food market', location: 'Amman, Jordan',
    products: 'Source-referenced products', tracked: 'products in this bulletin', source: 'Source status',
    status: 'Source-referenced snapshot', updated: 'Latest observation', daily: 'Daily market board',
    description: 'Swipe through products or use the arrows. Select a product to inspect its price range and source.',
    wholesale: 'Wholesale', retail: 'Retail', search: 'Search for a product...',
    low: 'Lowest', high: 'Highest', change: 'Daily change', noChange: 'No verified comparison',
    date: 'Observation date', detail: 'Price details', range: 'Today’s wholesale price range',
    history: 'Historical price chart', noHistory: 'Historical series is not available yet.',
    historyNote: 'A reliable trend needs dated observations for multiple days. We will not invent a line or percentage.',
    sourceName: 'Source and verification', marketName: 'Market', unit: 'Unit', last: 'Last observation',
    retailUnavailable: 'Verified retail prices are not available in this feed yet.',
    dataNote: 'Prices are wholesale ranges reported for Amman Central Market, not retail shop prices.',
    close: 'Close', drag: 'Swipe to browse', disclaimer: 'Retail prices will appear only after a verifiable source is connected.'
  } : {
    overview: 'نظرة عامة', prices: 'أسعار السوق', trends: 'حركة الأسعار', categories: 'التصنيفات',
    title1: 'اعرف السوق.', title2: 'واختر بثقة.',
    subtitle: 'رصد أسعار الجملة للخضروات والفواكه في السوق الأردني مع توضيح المصدر والتاريخ.',
    browse: 'تصفح الأسعار', market: 'سوق الغذاء الأردني', location: 'عمّان، الأردن',
    products: 'منتجات لها مصدر منشور', tracked: 'منتجات في النشرة الحالية', source: 'حالة المصدر',
    status: 'بيانات بمصدر وتاريخ', updated: 'آخر رصد', daily: 'لوحة أسعار السوق',
    description: 'اسحب البطاقات للتنقل أو استخدم الأسهم. اضغط على المنتج لمشاهدة نطاق السعر والمصدر.',
    wholesale: 'الجملة', retail: 'التجزئة', search: 'ابحث عن منتج...',
    low: 'أدنى سعر', high: 'أعلى سعر', change: 'التغير اليومي', noChange: 'لا توجد مقارنة موثقة',
    date: 'تاريخ الرصد', detail: 'تفاصيل السعر', range: 'نطاق سعر الجملة لهذا اليوم',
    history: 'الرسم البياني التاريخي', noHistory: 'لا تتوفر سلسلة أسعار تاريخية موثقة بعد.',
    historyNote: 'احتساب الاتجاه يحتاج أسعاراً موثقة لأيام متعددة. لن نرسم خطاً أو نسبة من بيانات غير متوفرة.',
    sourceName: 'المصدر والتحقق', marketName: 'السوق', unit: 'الوحدة', last: 'آخر رصد',
    retailUnavailable: 'لا تتوفر في هذا المصدر حالياً أسعار تجزئة موثقة.',
    dataNote: 'هذه أسعار جملة منشورة منسوبة إلى نشرة سوق عمّان المركزي، وليست أسعار المحلات. ظهرت تقارير أخرى في اليوم نفسه بأرقام مختلفة؛ لذلك لا نعتمدها لحساب نسبة تغير حتى تتم مطابقتها مع النشرة الأصلية.',
    close: 'إغلاق', drag: 'اسحب للتصفح', disclaimer: 'ستظهر أسعار التجزئة بعد ربط مصدر يمكن التحقق منه.'
  }

  const moveRail = (direction: 'left' | 'right') => {
    rail.current?.scrollBy({ left: direction === 'left' ? -300 : 300, behavior: 'smooth' })
  }

  return (
    <div className={english ? 'app english' : 'app'} dir={english ? 'ltr' : 'rtl'}>
      <div className="demo-strip"><span className="pulse" />{t.status}<span className="strip-dot">•</span>{english ? 'Last bulletin: 26 Dec 2026' : 'آخر نشرة: 26 كانون الأول 2026'}</div>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Activity size={21}/></span><span>PRICE<span className="brand-accent">JO</span><small>JORDAN MARKET INTELLIGENCE</small></span></a>
        <nav className={mobileMenu ? 'nav open' : 'nav'}>
          <a className="nav-link active" href="#overview">{t.overview}</a><a className="nav-link" href="#prices">{t.prices}</a><a className="nav-link" href="#trends">{t.trends}</a>
        </nav>
        <div className="top-actions"><button className="icon-button language-button" onClick={() => setEnglish(!english)}><Globe2 size={17}/><span>{english ? 'العربية' : 'EN'}</span></button><button className="menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">{mobileMenu ? <X/> : <Menu/>}</button></div>
      </header>
      <main>
        <section className="hero" id="overview">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/>{t.market}<span className="location"><span className="location-dot"/>{t.location}</span></div>
            <h1>{t.title1}<br/><span>{t.title2}</span></h1><p>{t.subtitle}</p><a className="primary-button" href="#prices">{t.browse}<ChevronLeft size={17}/></a></div>
          <div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="hero-emblem"><ShoppingBasket size={57}/><span>JO</span></div><div className="floating-tag tag-top"><TrendingUp size={15}/><span>{english ? 'Market insights' : 'مؤشرات السوق'}</span></div><div className="floating-tag tag-bottom"><Leaf size={15}/><span>{english ? 'Source-dated prices' : 'أسعار مرتبطة بالمصدر'}</span></div></div>
        </section>

        <section className="stats-grid">
          <article className="stat-card"><div className="stat-top"><span>{t.products}</span><span className="stat-icon"><ShoppingBasket size={18}/></span></div><strong>{products.length}</strong><small>{t.tracked}</small></article>
          <article className="stat-card"><div className="stat-top"><span>{t.source}</span><span className="stat-icon"><Activity size={18}/></span></div><strong className="stat-green">{english ? 'Referenced' : 'له مصدر منشور'}</strong><small>{english ? 'Central market bulletin' : 'نشرة السوق المركزي'}</small></article>
          <article className="stat-card"><div className="stat-top"><span>{t.updated}</span><span className="stat-icon"><Clock3 size={18}/></span></div><strong>26/12/2026</strong><small>{english ? 'Amman central market' : 'سوق عمّان المركزي'}</small></article>
          <article className="stat-card stat-card-dark"><div className="stat-top"><span>{t.retail}</span><span className="live-indicator"><i/> {english ? 'PENDING' : 'قيد الربط'}</span></div><strong>{english ? 'Not connected' : 'غير متاح بعد'}</strong><small>{t.disclaimer}</small></article>
        </section>

        <section className="section-block" id="prices">
          <div className="section-heading"><div><div className="section-kicker">01 / {english ? 'MARKET BOARD' : 'لوحة السوق'}</div><h2>{t.daily}</h2><p>{t.description}</p></div><div className="date-chip"><CalendarDays size={16}/>{english ? '26 Dec 2026' : '26 كانون الأول 2026'}</div></div>
          <div className="price-toolbar">
            <div className="segmented"><button className={priceType === 'wholesale' ? 'selected' : ''} onClick={() => setPriceType('wholesale')}>{t.wholesale}</button><button className={priceType === 'retail' ? 'selected' : ''} onClick={() => setPriceType('retail')}>{t.retail}</button></div>
            <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search}/>{search && <button onClick={() => setSearch('')} aria-label="Clear"><X size={15}/></button>}</div>
            <div className="rail-controls"><button onClick={() => moveRail('right')} aria-label="Scroll right"><ArrowRight size={17}/></button><button onClick={() => moveRail('left')} aria-label="Scroll left"><ArrowLeft size={17}/></button></div>
          </div>
          <div className="category-tabs" id="categories">{categories.map(c => <button key={c.id} className={category === c.id ? 'category-tab active' : 'category-tab'} onClick={() => setCategory(c.id)}>{english ? c.en : c.ar}</button>)}</div>
          {priceType === 'retail' ? <div className="data-unavailable"><ShoppingBasket size={22}/><strong>{t.retailUnavailable}</strong><span>{t.disclaimer}</span></div> : <>
            <div className="product-rail" ref={rail}>
              {visible.map(p => <button key={p.id} className="product-card" onClick={() => setSelected(p)}>
                <div className="product-card-head"><span className={'product-icon product-' + p.category}>{p.category === 'vegetables' ? <Leaf size={18}/> : <Wheat size={18}/>}</span><ChevronLeft size={17} className="card-open"/></div>
                <b>{english ? p.en : p.name}</b><small>{english ? 'Amman central market' : 'سوق عمّان المركزي'}</small>
                <div className="card-prices"><div><span>{t.low}</span><strong>{fmt(p.low)}</strong></div><div><span>{t.high}</span><strong>{fmt(p.high)}</strong></div></div>
                <div className="card-foot"><span className="no-change"><span>—</span>{t.noChange}</span><span className="card-unit">/{p.unit}</span></div>
              </button>)}
              {visible.length === 0 && <div className="empty-state">{english ? 'No matching products.' : 'لا توجد منتجات مطابقة.'}</div>}
            </div>
            <div className="rail-hint"><span>{t.drag}</span><span>{visible.length} / {products.length}</span></div>
          </>}
          <div className="source-note"><Activity size={15}/><span>{t.dataNote}</span></div>
        </section>

        <section className="section-block trend-section" id="trends">
          <div className="section-heading"><div><div className="section-kicker">02 / {english ? 'DATA QUALITY' : 'جودة البيانات'}</div><h2>{english ? 'Price transparency' : 'شفافية الأسعار'}</h2><p>{english ? 'Every number should be traceable to a dated market observation.' : 'كل رقم يجب أن يكون مرتبطاً برصد سوقي مؤرخ ومصدر قابل للمراجعة.'}</p></div></div>
          <div className="chart-card source-method"><div className="method-item"><span className="method-icon"><CalendarDays size={18}/></span><div><b>{english ? 'Observation date' : 'تاريخ الرصد'}</b><small>26-12-2026</small></div></div><div className="method-item"><span className="method-icon"><ShoppingBasket size={18}/></span><div><b>{english ? 'Market level' : 'مستوى السوق'}</b><small>{english ? 'Wholesale / central market' : 'جملة / سوق مركزي'}</small></div></div><div className="method-item"><span className="method-icon"><Activity size={18}/></span><div><b>{english ? 'Trend calculation' : 'احتساب التغير'}</b><small>{english ? 'Requires comparable daily records' : 'يتطلب سجلات يومية قابلة للمقارنة'}</small></div></div></div>
        </section>
        <section className="insight-banner"><div className="insight-icon"><Activity size={24}/></div><div><span>{english ? 'THE PRICE JO PROMISE' : 'وعد PRICE JO'}</span><h3>{english ? 'Clear prices. Traceable sources. Better decisions.' : 'أسعار واضحة. مصادر قابلة للمراجعة. قرارات أفضل.'}</h3><p>{english ? 'Wholesale and retail prices are kept separate, with dates and units shown.' : 'نفصل بين أسعار الجملة والتجزئة، ونوضح تاريخ الرصد ووحدة القياس.'}</p></div><div className="insight-mark">PJ<span>.</span></div></section>
      </main>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Activity size={18}/></span><span>PRICE<span className="brand-accent">JO</span><small>JORDAN MARKET INTELLIGENCE</small></span></a><span>{english ? 'Built for a clearer food market in Jordan.' : 'منصة لشفافية أكبر في سوق الغذاء الأردني.'}</span><span>© 2026 PRICE JO</span></footer>

      {selected && <div className="detail-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-label={t.detail} onClick={e => e.stopPropagation()}>
        <div className="detail-head"><div><span className="section-kicker">PRICE JO / {t.detail}</span><h2>{english ? selected.en : selected.name}</h2></div><button className="detail-close" onClick={() => setSelected(null)} aria-label={t.close}><X size={20}/></button></div>
        <div className="detail-meta"><span><CalendarDays size={15}/>{t.date}: {selected.marketDate}</span><span><ShoppingBasket size={15}/>{selected.market}</span></div>
        {priceType === 'retail' ? <div className="data-unavailable">{t.retailUnavailable}</div> : <>
          <h3 className="detail-chart-title">{t.range}</h3>
          <div className="range-summary"><div><small>{t.low}</small><strong>{fmt(selected.low)}</strong></div><div><small>{t.high}</small><strong>{fmt(selected.high)}</strong></div></div>
          <div className="range-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{label: english ? 'Wholesale range' : 'نطاق سعر الجملة', start: selected.low, span: selected.high - selected.low}]} layout="vertical" margin={{top:10,right:12,left:12,bottom:10}}><CartesianGrid stroke="#2b3032" strokeDasharray="3 5" vertical={false}/><XAxis type="number" domain={[0, Math.max(.5, selected.high * 1.2)]} tick={{fill:'#929b98',fontSize:10}} tickFormatter={v => Number(v).toFixed(2)}/><YAxis type="category" dataKey="label" hide/><Tooltip cursor={{fill:'#ffffff08'}} contentStyle={{background:'#202427',border:'1px solid #3a4043',borderRadius:9,color:'#fff'}} formatter={(value, name) => [fmt(Number(value)), name === 'start' ? t.low : t.high]}/><Bar dataKey="start" stackId="price" fill="#3a4430" radius={[5,0,0,5]}/><Bar dataKey="span" stackId="price" fill="#c5f500" radius={[0,5,5,0]}/></BarChart></ResponsiveContainer></div>
          <div className="historical-note"><div><Activity size={17}/><b>{t.history}</b></div><p>{t.noHistory}</p><small>{t.historyNote}</small></div>
        </>}
        <div className="source-details"><b>{t.sourceName}</b><p>{selected.source}</p><p>{t.marketName}: {selected.market}</p><a href={selected.sourceUrl} target="_blank" rel="noreferrer">{english ? 'Open original report' : 'فتح التقرير الأصلي'} <ArrowUp size={13}/></a></div>
        <button className="detail-done" onClick={() => setSelected(null)}>{t.close}</button>
      </section></div>}
    </div>
  )
}
export default App
