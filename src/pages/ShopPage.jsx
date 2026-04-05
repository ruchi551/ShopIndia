import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { PRODUCTS, CATEGORIES, GENDERS, SORT_OPTIONS } from "../utils/data";
import ProductCard from "../components/ui/ProductCard";

const ITEMS_PER_PAGE = 8;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState("All");
  const [gender, setGender] = useState(searchParams.get("gender") || "All");
  const [sort, setSort] = useState("newest");
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const g = searchParams.get("gender");
    const s = searchParams.get("search");
    if (g) setGender(g);
    if (s) setSearch(s);
  }, [searchParams]);

  useEffect(() => { setPage(1); }, [search, category, gender, sort, priceRange]);

  // Filter
  let filtered = PRODUCTS.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.color.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || p.category === category;
    const matchGender = gender === "All" || p.gender === gender || p.gender === "Unisex";
    const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchSearch && matchCat && matchGender && matchPrice;
  });

  // Sort
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  // Paginate
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const FilterPanel = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      {/* Category */}
      <div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#aaa", marginBottom: 14 }}>Category</p>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategory(c)}
            style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: category === c ? "#1a1a18" : "#888", fontWeight: category === c ? 600 : 400, padding: "7px 0", cursor: "pointer", borderLeft: category === c ? "2px solid #1a1a18" : "2px solid transparent", paddingLeft: 10 }}>
            {c}
          </button>
        ))}
      </div>

      {/* Gender */}
      <div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#aaa", marginBottom: 14 }}>Gender</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {GENDERS.map(g => (
            <button key={g} onClick={() => setGender(g)}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.08em", border: "1px solid", borderColor: gender === g ? "#1a1a18" : "#ddd", background: gender === g ? "#1a1a18" : "transparent", color: gender === g ? "#fafaf8" : "#777", padding: "7px 14px", borderRadius: 2, cursor: "pointer" }}>
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#aaa", marginBottom: 14 }}>Price Range</p>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, marginBottom: 10 }}>₹{priceRange[0].toLocaleString()} — ₹{priceRange[1].toLocaleString()}</p>
        <input type="range" min={0} max={6000} step={100} value={priceRange[1]}
          onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
          style={{ width: "100%", accentColor: "#1a1a18" }} />
      </div>

      {/* Reset */}
      <button onClick={() => { setCategory("All"); setGender("All"); setPriceRange([0, 6000]); setSearch(""); }}
        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", border: "1px solid #ddd", background: "transparent", color: "#888", padding: "10px", borderRadius: 2, cursor: "pointer" }}>
        Reset Filters
      </button>
    </div>
  );

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#fafaf8" }}>
      {/* Header */}
      <div style={{ padding: "48px 5% 32px", borderBottom: "1px solid #eae7e2" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#bbb", marginBottom: 8 }}>Spring 2026</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 600 }}>
              {gender !== "All" ? `${gender}'s Collection` : "All Products"}
            </h1>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              {/* Search */}
              <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ padding: "9px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 13, background: "#fff", outline: "none", width: 180 }} />
              {/* Sort */}
              <select value={sort} onChange={e => setSort(e.target.value)}
                style={{ padding: "9px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, background: "#fff", outline: "none", cursor: "pointer" }}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              {/* Mobile filter toggle */}
              <button className="show-mobile" onClick={() => setFiltersOpen(!filtersOpen)}
                style={{ display: "none", padding: "9px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, background: "#fff", cursor: "pointer" }}>
                ⚙ Filters
              </button>
            </div>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#aaa", marginTop: 8 }}>{filtered.length} products</p>
        </div>
      </div>

      {/* Mobile Filters */}
      {filtersOpen && (
        <div style={{ padding: "24px 5%", background: "#f7f6f3", borderBottom: "1px solid #eae7e2" }}>
          <FilterPanel />
        </div>
      )}

      {/* Main Layout */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 5%", display: "grid", gridTemplateColumns: "220px 1fr", gap: 48 }}>
        {/* Sidebar — desktop */}
        <aside className="hide-mobile">
          <FilterPanel />
        </aside>

        {/* Products */}
        <div>
          {paginated.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: "#aaa" }}>No products found</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#bbb", marginTop: 8 }}>Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 24 }}>
                {paginated.map(p => <ProductCard key={p.id} product={p} />)}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 48, flexWrap: "wrap" }}>
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                    style={{ padding: "9px 16px", border: "1px solid #e0ddd8", background: "transparent", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: page === 1 ? "not-allowed" : "pointer", color: page === 1 ? "#ccc" : "#555" }}>
                    ← Prev
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button key={i} onClick={() => setPage(i + 1)}
                      style={{ padding: "9px 14px", border: "1px solid", borderColor: page === i + 1 ? "#1a1a18" : "#e0ddd8", background: page === i + 1 ? "#1a1a18" : "transparent", color: page === i + 1 ? "#fafaf8" : "#555", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: "pointer" }}>
                      {i + 1}
                    </button>
                  ))}
                  <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                    style={{ padding: "9px 16px", border: "1px solid #e0ddd8", background: "transparent", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: page === totalPages ? "not-allowed" : "pointer", color: page === totalPages ? "#ccc" : "#555" }}>
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
