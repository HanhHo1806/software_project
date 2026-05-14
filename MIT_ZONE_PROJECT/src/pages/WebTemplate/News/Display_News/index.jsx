import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_BASE = "/api";

function formatPublishedLabel(isoDate) {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "";
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${day}/${month}`;
}

function NewsArticleLink({ item, className, children, ...rest }) {
  const ext = item?.externalUrl?.trim();
  if (ext && ext !== "#") {
    return (
      <a href={ext} className={className} {...rest}>
        {children}
      </a>
    );
  }
  if (item?.id != null) {
    return (
      <Link to={`/news/${item.id}`} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <span className={className} {...rest}>
      {children}
    </span>
  );
}

export default function DisplayNews() {
  const [hero, setHero] = useState(null);
  const [sidebar, setSidebar] = useState([]);
  const [listItems, setListItems] = useState([]);
  const [listPage, setListPage] = useState(0);
  const [listHasNext, setListHasNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const fetchNews = useCallback(async (page, append) => {
    const response = await axios.get(`${API_BASE}/news`, {
      params: { page, size: 6 },
    });
    const data = response?.data?.data;
    if (!data) return;

    if (!append) {
      setHero(data.hero || null);
      setSidebar(Array.isArray(data.sidebar) ? data.sidebar : []);
      setListItems(Array.isArray(data.list) ? data.list : []);
    } else {
      const next = Array.isArray(data.list) ? data.list : [];
      setListItems((prev) => [...prev, ...next]);
    }
    setListHasNext(!!data.listHasNext);
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setError(null);
      setListPage(0);
      try {
        await fetchNews(0, false);
      } catch (e) {
        if (alive) setError("Unable to load news. Please try again later.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [fetchNews]);

  const handleShowMore = async () => {
    if (loadingMore || !listHasNext) return;
    const nextPage = listPage + 1;
    setLoadingMore(true);
    setError(null);
    try {
      await fetchNews(nextPage, true);
      setListPage(nextPage);
    } catch (e) {
      setError("Could not load more articles.");
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#3b3b3b] text-[#f5f5f5] font-[Arial,Helvetica,sans-serif] mt-15">
      <main className="mx-auto max-w-[1180px] px-5 pb-[70px] pt-[38px] max-[1024px]:max-w-[920px] max-md:px-[14px] max-md:pb-[50px] max-md:pt-6">
        {error && (
          <div className="mb-6 rounded-[12px] border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        )}

        {loading && (
          <p className="mb-6 text-center text-sm text-[#a0a0a0]" aria-live="polite">
            Loading news…
          </p>
        )}

        {/* FEATURE NEWS */}
        {!loading && (hero || sidebar.length > 0) && (
          <section
            className={
              hero
                ? "mb-9 grid w-full grid-cols-[2fr_1fr] gap-2 max-[1024px]:grid-cols-1"
                : "mb-9 grid w-full grid-cols-2 gap-2 max-[1024px]:grid-cols-2 max-md:grid-cols-1"
            }
          >
            {hero && (
              <NewsArticleLink
                item={hero}
                className="group relative block h-[385px] cursor-pointer overflow-hidden rounded-l-[18px] bg-[#222] no-underline max-[1024px]:h-[380px] max-[1024px]:rounded-[18px] max-md:h-[310px] max-[480px]:h-[255px]"
              >
                <img
                  className="block h-full w-full object-cover transition-transform duration-[350ms] ease-in-out group-hover:scale-[1.035]"
                  src={hero.imageUrl}
                  alt=""
                />

                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.45),rgba(0,0,0,0.08))]" />

                <h1 className="absolute bottom-[26px] left-7 right-7 text-[27px] font-bold leading-[1.18] tracking-[-0.3px] text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] max-md:bottom-[18px] max-md:left-[18px] max-md:right-[18px] max-md:text-[22px] max-md:leading-[1.2] max-[480px]:text-[19px]">
                  {hero.title}
                </h1>
              </NewsArticleLink>
            )}

            <div
              className={
                hero
                  ? "flex flex-col gap-2 max-[1024px]:grid max-[1024px]:grid-cols-2 max-md:grid-cols-1"
                  : "contents max-[1024px]:grid max-[1024px]:grid-cols-2 max-md:flex max-md:flex-col max-md:gap-2"
              }
            >
              {sidebar.map((item, idx) => {
                const rounded = hero
                  ? idx === 0
                    ? "rounded-tr-[18px] max-[1024px]:rounded-2xl"
                    : "rounded-br-[18px] max-[1024px]:rounded-2xl"
                  : "rounded-[18px]";
                return (
                  <NewsArticleLink
                    key={item.id ?? idx}
                    item={item}
                    className={`group relative block h-[188.5px] cursor-pointer overflow-hidden bg-[#222] no-underline max-[1024px]:h-[210px] max-md:h-[210px] max-[480px]:h-[185px] ${rounded}`}
                  >
                    <img
                      className="block h-full w-full object-cover transition-transform duration-[350ms] ease-in-out group-hover:scale-[1.035]"
                      src={item.imageUrl}
                      alt=""
                    />

                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.45),rgba(0,0,0,0.08))]" />

                    <h2 className="absolute bottom-[22px] left-[22px] right-[18px] text-[18px] font-bold leading-[1.22] tracking-[-0.2px] text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] max-md:bottom-[18px] max-md:left-[18px] max-md:right-[18px] max-md:text-[17px] max-[480px]:text-[16px]">
                      {item.title}
                    </h2>
                  </NewsArticleLink>
                );
              })}
            </div>
          </section>
        )}

        {/* NEWS LIST */}
        {!loading && listItems.length > 0 && (
          <section className="w-[740px] max-[1024px]:w-full">
            {listItems.map((item) => (
              <article
                key={item.id}
                className="group grid grid-cols-[300px_1fr] gap-[18px] border-b border-white/12 py-[14px] max-[1024px]:grid-cols-[280px_1fr] max-md:grid-cols-1 max-md:gap-2.5"
              >
                <NewsArticleLink
                  item={item}
                  className="block h-[168px] w-[300px] overflow-hidden rounded-[7px] bg-[#222] max-[1024px]:h-[158px] max-[1024px]:w-[280px] max-md:aspect-video max-md:h-auto max-md:w-full"
                >
                  <img
                    className="block h-full w-full object-cover transition-transform duration-[250ms] ease-in-out group-hover:scale-[1.035]"
                    src={item.imageUrl}
                    alt=""
                  />
                </NewsArticleLink>

                <div className="pt-0.5">
                  <NewsArticleLink
                    item={item}
                    className="block text-[21px] font-bold leading-[1.22] tracking-[-0.2px] text-[#f2f2f2] no-underline transition-colors duration-200 hover:text-[#2997ff] max-[1024px]:text-[20px] max-md:text-[19px] max-[480px]:text-[18px]"
                  >
                    {item.title}
                  </NewsArticleLink>

                  <p className="mt-[14px] text-[13px] text-[#a0a0a0] max-md:mt-[9px]">
                    {formatPublishedLabel(item.publishedAt)}
                  </p>
                </div>
              </article>
            ))}
          </section>
        )}

        {!loading && !hero && sidebar.length === 0 && listItems.length === 0 && !error && (
          <p className="text-center text-sm text-[#a0a0a0]">No news articles yet.</p>
        )}

        {/* SHOW MORE */}
        {!loading && listItems.length > 0 && (
          <div className="mt-7 flex w-[740px] justify-center max-[1024px]:w-full">
            <button
              className="flex h-[52px] min-w-[260px] cursor-pointer items-center justify-center gap-2 rounded-[14px] border-none bg-[#2d2d2d] text-[15px] font-semibold text-[#f5f5f5] transition duration-[250ms] ease-in-out enabled:hover:-translate-y-0.5 enabled:hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-45 max-[480px]:w-full"
              type="button"
              disabled={!listHasNext || loadingMore}
              onClick={handleShowMore}
            >
              {loadingMore ? "Loading…" : listHasNext ? "Show more" : "No more articles"}
              {listHasNext && !loadingMore ? <i className="fa-solid fa-chevron-down"></i> : null}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
