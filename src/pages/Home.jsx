import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

const API = 'https://fakestoreapi.com';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');

  useEffect(() => {
    let active = true;
    async function loadStore() {
      setLoading(true);
      setError('');
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API}/products`),
          fetch(`${API}/products/categories`)
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error('Unable to load store data.');
        const [productData, categoryData] = await Promise.all([
          productResponse.json(), categoryResponse.json()
        ]);
        if (active) {
          setProducts(productData);
          setCategories(categoryData);
        }
      } catch {
        if (active) setError('We could not load the products. Please check your connection and try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStore();
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== 'all') result = result.filter(product => product.category === category);
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <section>
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE EVERYDAY EDIT</p>
          <h1>Find your next<br /><em>favourite thing.</em></h1>
          <p className="hero-text">A little inspiration for the things you love. Explore our collection and shop your picks.</p>
          <a href="#catalogue" className="button button-dark hero-button">Explore products <span>↘</span></a>
        </div>
        <div className="hero-art">
          <div className="hero-circle" />
          <div className="hero-note">GOOD<br />THINGS<br /><span>INSIDE</span></div>
          <div className="hero-spark">✳</div>
        </div>
      </div>

      <section className="catalogue" id="catalogue">
        <div className="section-heading">
          <div><p className="eyebrow">CURATED FOR YOU</p><h2>Shop the collection</h2></div>
          <p className="muted">{products.length ? `${products.length} products` : 'New finds, just for you'}</p>
        </div>
        <div className="filters">
          <label className="search-box">
            <span>⌕</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." />
          </label>
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
            <option value="default">Sort: featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
        {loading ? <Loading /> : error ? (
          <div className="status-box error-box"><p>{error}</p><button className="button button-outline" onClick={() => window.location.reload()}>Try again</button></div>
        ) : visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : <div className="status-box">No products match your search. Try another keyword or category.</div>}
      </section>
    </section>
  );
}
