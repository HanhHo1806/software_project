import React, { useEffect, useState, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import client from "../../../api/client";

const formatPrice = (n) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(Number(n || 0));

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState(query);

  const runSearch = useCallback(async (q) => {
    if (!q.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await client.get("/products/search", {
        params: { query: q.trim(), size: 48 },
      });
      setResults(res.data?.data?.content || []);
    } catch {
      setError("Search failed. Please try again.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setInputValue(query);
    runSearch(query);
  }, [query, runSearch]);

  function handleSubmit(e) {
    e.preventDefault();
    const q = inputValue.trim();
    if (q) setSearchParams({ query: q });
  }

  return (
    <div className="min-h-screen bg-[#101010] pt-20 pb-16">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Search bar */}
        <form onSubmit={handleSubmit} className="mb-10 flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search for products…"
            className="flex-1 rounded-xl border border-white/15 bg-[#1a1a1a] px-5 py-3 text-white text-[15px] outline-none placeholder:text-white/40 focus:border-yellow-400/60"
          />
          <button
            type="submit"
            className="rounded-xl bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-yellow-300"
          >
            Search
          </button>
        </form>

        {/* Heading */}
        {query && (
          <p className="text-white/50 text-sm mb-6">
            {loading
              ? "Searching…"
              : `${results.length} result${results.length !== 1 ? "s" : ""} for "${query}"`}
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm mb-6">{error}</p>
        )}

        {/* Empty state */}
        {!loading && !error && query && results.length === 0 && (
          <div className="text-center py-20">
            <i className="fa-solid fa-magnifying-glass text-4xl text-white/20 mb-4 block" />
            <p className="text-white/50 mb-2">No products found for "{query}"</p>
            <p className="text-white/30 text-sm">Try a different keyword or browse by category.</p>
          </div>
        )}

        {/* No query yet */}
        {!query && !loading && (
          <div className="text-center py-20">
            <i className="fa-solid fa-magnifying-glass text-4xl text-white/20 mb-4 block" />
            <p className="text-white/50">Enter a keyword above to search products.</p>
          </div>
        )}

        {/* Results grid */}
        {results.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {results.map((product) => {
              const discount =
                product.originalPrice && Number(product.originalPrice) > Number(product.basePrice)
                  ? Math.round(
                      ((Number(product.originalPrice) - Number(product.basePrice)) /
                        Number(product.originalPrice)) *
                        100
                    )
                  : 0;

              return (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group rounded-xl bg-[#1a1a1a] p-4 no-underline transition hover:bg-[#222]"
                >
                  <div className="mb-3 flex h-[160px] items-center justify-center rounded-lg bg-[#111]">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="max-h-[150px] max-w-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <i className="fa-solid fa-image text-3xl text-white/20" />
                    )}
                  </div>
                  {product.categoryName && (
                    <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-yellow-400/80">
                      {product.categoryName}
                    </p>
                  )}
                  <h3 className="mb-2 text-[13px] font-medium leading-snug text-white line-clamp-2 group-hover:text-yellow-400">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-[14px] font-bold text-white">
                      {formatPrice(product.basePrice)}
                    </span>
                    {discount > 0 && (
                      <>
                        <span className="text-[12px] text-white/40 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                        <span className="text-[11px] font-bold text-red-400">-{discount}%</span>
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
