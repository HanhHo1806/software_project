import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API_BASE = "/api";

function formatPublishedLabel(isoDate) {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "";
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export default function NewsArticleDetail() {
  const { newsId } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setError(null);
      setArticle(null);
      try {
        const response = await axios.get(`${API_BASE}/news/${newsId}`);
        const data = response?.data?.data;
        if (alive) setArticle(data || null);
      } catch (e) {
        if (alive) setError("Article not found or could not be loaded.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [newsId]);

  const ext = article?.externalUrl?.trim();
  const hasExternal = ext && ext !== "#";

  return (
    <div className="min-h-screen bg-[#3b3b3b] text-[#f5f5f5] font-[Arial,Helvetica,sans-serif] mt-15">
      <main className="mx-auto max-w-[860px] px-5 pb-20 pt-10 max-md:px-[14px] max-md:pt-6">
        <nav className="mb-8 text-sm text-[#a0a0a0]">
          <Link to="/news" className="text-[#2997ff] no-underline hover:underline">
            News
          </Link>
          <span className="mx-2 opacity-60">/</span>
          <span className="text-[#d6d6d6]">Article</span>
        </nav>

        {loading && (
          <p className="text-center text-sm text-[#a0a0a0]" aria-live="polite">
            Loading article…
          </p>
        )}

        {error && !loading && (
          <div className="rounded-[12px] border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        )}

        {!loading && article && (
          <>
            <header className="mb-8 border-b border-white/12 pb-8">
              <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.4px] text-white max-md:text-[24px]">
                {article.title}
              </h1>
              <p className="mt-3 text-[13px] text-[#a0a0a0]">{formatPublishedLabel(article.publishedAt)}</p>
              {hasExternal && (
                <p className="mt-4">
                  <a
                    href={ext}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-semibold text-[#2997ff] no-underline hover:underline"
                  >
                    Open external link
                  </a>
                </p>
              )}
            </header>

            {article.imageUrl && (
              <div className="mb-10 overflow-hidden rounded-[14px] bg-[#222]">
                <img src={article.imageUrl} alt="" className="block max-h-[420px] w-full object-cover" />
              </div>
            )}

            {article.content && String(article.content).trim() ? (
              <div
                className="news-article-shell text-[15px] leading-[1.65] text-[#e8e8e8]"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            ) : (
              <p className="rounded-[12px] bg-[#2a2a2a] px-4 py-6 text-[15px] leading-relaxed text-[#c8c8c8]">
                This article does not have full in-app content yet. Check back later or follow an external link if
                one is provided above.
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
}
