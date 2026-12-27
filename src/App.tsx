import { useMemo, useRef, useState } from 'react'
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bell, CalendarDays,
  ChevronDown, ChevronLeft, Clock3, Globe2, Leaf, Menu, Search, ShoppingBasket,
  TrendingDown, TrendingUp, Wheat, X,
} from 'lucide-react'
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

type Category = 'all' | 'vegetables' | 'fruits' | 'poultry' | 'meat' | 'dairy' | 'grains'
type Product = {
  id: string
  name: string
  en: string
  category: Exclude<Category, 'all'>
  low: number | null
  high: number | null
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
  ,{ id: 'zucchini', name: 'كوسا', en: 'Zucchini', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'carrot', name: 'جزر', en: 'Carrots', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'cabbage', name: 'ملفوف', en: 'Cabbage', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'lettuce', name: 'خس', en: 'Lettuce', category: 'vegetables', low: null, high: null, unit: 'حبة', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'pepper', name: 'فلفل حلو', en: 'Sweet peppers', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'hotpepper', name: 'فلفل حار', en: 'Hot peppers', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'garlic', name: 'ثوم', en: 'Garlic', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'parsley', name: 'بقدونس', en: 'Parsley', category: 'vegetables', low: null, high: null, unit: 'ربطة', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'mint', name: 'نعنع', en: 'Mint', category: 'vegetables', low: null, high: null, unit: 'ربطة', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'beans', name: 'فاصولياء خضراء', en: 'Green beans', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'peas', name: 'بازيلاء', en: 'Peas', category: 'vegetables', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'apple', name: 'تفاح', en: 'Apples', category: 'fruits', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'banana', name: 'موز', en: 'Bananas', category: 'fruits', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'orange', name: 'برتقال', en: 'Oranges', category: 'fruits', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'mandarin', name: 'كلمنتينا', en: 'Mandarins', category: 'fruits', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'grapes', name: 'عنب', en: 'Grapes', category: 'fruits', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'watermelon', name: 'بطيخ', en: 'Watermelon', category: 'fruits', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'chicken', name: 'دجاج طازج', en: 'Fresh chicken', category: 'poultry', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لا تتوفر حالياً نشرة سعر موثوقة للدجاج', sourceUrl: '' }
  ,{ id: 'chicken-frozen', name: 'دجاج مجمّد', en: 'Frozen chicken', category: 'poultry', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لا تتوفر حالياً نشرة سعر موثوقة للدجاج', sourceUrl: '' }
  ,{ id: 'beef', name: 'لحم عجل', en: 'Beef', category: 'meat', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'lamb', name: 'لحم خروف', en: 'Lamb', category: 'meat', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'eggs', name: 'بيض', en: 'Eggs', category: 'dairy', low: null, high: null, unit: 'طبق', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'milk', name: 'حليب', en: 'Milk', category: 'dairy', low: null, high: null, unit: 'لتر', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'rice', name: 'أرز', en: 'Rice', category: 'grains', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
  ,{ id: 'lentils', name: 'عدس', en: 'Lentils', category: 'grains', low: null, high: null, unit: 'كغم', marketDate: '—', market: 'بانتظار نشرة موثوقة', source: 'لم يتم رصد سعر موثق بعد', sourceUrl: '' }
]

const fmt = (v: number) => v.toFixed(2) + ' د.أ'
const categories: { id: Category; ar: string; en: string }[] = [
  { id: 'all', ar: 'كل المنتجات', en: 'All products' },
  { id: 'vegetables', ar: 'الخضروات', en: 'Vegetables' },
  { id: 'fruits', ar: 'الفواكه', en: 'Fruits' },
  { id: 'poultry', ar: 'الدجاج', en: 'Chicken' },
  { id: 'meat', ar: 'اللحوم', en: 'Meat' },
  { id: 'dairy', ar: 'الألبان والبيض', en: 'Dairy & eggs' },
  { id: 'grains', ar: 'الحبوب والبقوليات', en: 'Grains & legumes' },
]

function App() {
  const [english, setEnglish] = useState(false)
  const [category, setCategory] = useState<Category>('all')
  const [priceType, setPriceType] = useState<'wholesale' | 'retail'>('wholesale')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  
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
    products: 'Products listed', tracked: 'market products', source: 'Source status',
    status: 'Source-referenced snapshot', updated: 'Latest observation', daily: 'Daily market board',
    description: 'Browse the market list and select any product to inspect its price range and chart.',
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
    products: 'الأصناف المدرجة', tracked: 'صنف في قائمة السوق', source: 'حالة المصدر',
    status: 'بيانات بمصدر وتاريخ', updated: 'آخر رصد', daily: 'لوحة أسعار السوق',
    description: 'تصفح قائمة المنتجات بأسلوب الجدول السابق، وافتح أي صنف لمشاهدة السعر والرسم البياني.',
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
            
          </div>
          <div className="category-tabs" id="categories">{categories.map(c => <button key={c.id} className={category === c.id ? 'category-tab active' : 'category-tab'} onClick={() => setCategory(c.id)}>{english ? c.en : c.ar}</button>)}</div>
          {priceType === 'retail' ? <div className="data-unavailable"><ShoppingBasket size={22}/><strong>{t.retailUnavailable}</strong><span>{t.disclaimer}</span></div> : <>
            <div className="product-table-wrap"><table className="product-table"><thead><tr><th>{english ? "PRODUCT" : "المنتج"}</th><th>{english ? "CATEGORY" : "التصنيف"}</th><th>{english ? "LOWEST PRICE" : "أدنى سعر"}</th><th>{english ? "HIGHEST PRICE" : "أعلى سعر"}</th><th>{english ? "MOVEMENT" : "الحركة"}</th><th></th></tr></thead><tbody>
              {visible.map(p => <tr key={p.id} onClick={() => setSelected(p)}><td><div className="product-name"><span className={'product-icon product-' + p.category}><ShoppingBasket size={17}/></span><div><b>{english ? p.en : p.name}</b><small>{p.marketDate === '—' ? (english ? 'Price awaiting verified source' : 'بانتظار سعر من مصدر موثوق') : p.market}</small></div></div></td><td>{categories.find(x => x.id === p.category)?.[english ? 'en' : 'ar']}</td><td className="price-cell">{p.low === null ? '—' : fmt(p.low)}</td><td className="price-cell">{p.high === null ? '—' : fmt(p.high)}</td><td><span className="change stable">{p.low === null ? (english ? 'Not available' : 'غير متاح') : (english ? 'No comparison' : 'لا توجد مقارنة')}</span></td><td><span className="row-arrow">↗</span></td></tr>)}
              {visible.length === 0 && <tr><td colSpan={6} className="empty-state">{english ? 'No matching products.' : 'لا توجد منتجات مطابقة.'}</td></tr>}
            </tbody></table></div><div className="table-foot"><span>{visible.length} / {products.length} {english ? 'products' : 'صنف'}</span><span>{english ? 'Select a row for details and chart' : 'اضغط على أي صنف لعرض التفاصيل والرسم البياني'}</span></div>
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
          {selected.low !== null && selected.high !== null ? <>
            <h3 className="detail-chart-title">{t.range}</h3>
            <div className="range-summary"><div><small>{t.low}</small><strong>{fmt(selected.low)}</strong></div><div><small>{t.high}</small><strong>{fmt(selected.high)}</strong></div></div>
            <div className="range-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{label: english ? 'Wholesale range' : 'نطاق سعر الجملة', start: selected.low, span: selected.high - selected.low}]} layout="vertical" margin={{top:10,right:12,left:12,bottom:10}}><CartesianGrid stroke="#2b3032" strokeDasharray="3 5" vertical={false}/><XAxis type="number" domain={[0, Math.max(.5, selected.high * 1.2)]} tick={{fill:'#929b98',fontSize:10}} tickFormatter={v => Number(v).toFixed(2)}/><YAxis type="category" dataKey="label" hide/><Tooltip cursor={{fill:'#ffffff08'}} contentStyle={{background:'#202427',border:'1px solid #3a4043',borderRadius:9,color:'#fff'}} formatter={(value, name) => [fmt(Number(value)), name === 'start' ? t.low : t.high]}/><Bar dataKey="start" stackId="price" fill="#3a4430" radius={[5,0,0,5]}/><Bar dataKey="span" stackId="price" fill="#c5f500" radius={[0,5,5,0]}/></BarChart></ResponsiveContainer></div>
            <div className="historical-note"><div><Activity size={17}/><b>{t.history}</b></div><p>{t.noHistory}</p><small>{t.historyNote}</small></div>
          </> : <div className="data-unavailable"><Activity size={22}/><strong>{english ? 'Price data is not available yet' : 'لا يوجد سعر موثق لهذا الصنف حالياً'}</strong><span>{english ? 'The product is listed, but we will show prices and a trend chart only after a trusted dated source is available.' : 'أضفنا الصنف إلى القائمة، وسيظهر السعر والرسم البياني بعد توفر مصدر موثوق ومؤرخ. لن نضع أرقاماً تقديرية.'}</span></div>}
        </>}
        <div className="source-details"><b>{t.sourceName}</b><p>{selected.source}</p><p>{t.marketName}: {selected.market}</p><a href={selected.sourceUrl} target="_blank" rel="noreferrer">{english ? 'Open original report' : 'فتح التقرير الأصلي'} <ArrowUp size={13}/></a></div>
        <button className="detail-done" onClick={() => setSelected(null)}>{t.close}</button>
      </section></div>}
    </div>
  )
}
export default App
