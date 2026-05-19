import { Link, useParams } from "react-router-dom";
import { FOOTER_INFO_CONTENT } from "./content";

const FooterInfoPage = () => {
  const { slug } = useParams();
  const page = slug ? FOOTER_INFO_CONTENT[slug] : null;

  if (!page) {
    return (
      <div className="min-h-screen bg-[#101010] px-4 pb-16 pt-28 text-white">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#1a1a1a] p-8">
          <h1 className="mb-3 text-2xl font-bold">Content not found</h1>
          <p className="mb-6 text-white/70">
            The requested footer page is unavailable. Please return to the store or open another
            support page from the footer.
          </p>
          <Link
            to="/"
            className="inline-flex items-center rounded-lg bg-[#1683f3] px-5 py-2.5 font-semibold text-white no-underline"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101010] px-4 pb-16 pt-28 text-white">
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 md:p-10">
        <p className="mb-3 text-sm uppercase tracking-[0.16em] text-[#8abdf7]">MIT Zone support</p>
        <h1 className="mb-4 text-3xl font-bold">{page.title}</h1>
        <p className="mb-8 text-base leading-7 text-white/80">{page.summary}</p>

        <div className="space-y-4">
          {page.sections.map((section) => (
            <div key={section} className="rounded-xl border border-white/10 bg-black/30 p-4">
              <p className="text-white/80">{section}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/stores"
            className="rounded-lg border border-[#2f6aa3] bg-[#0f1f2f] px-4 py-2 text-sm font-medium text-[#8abdf7] no-underline hover:border-[#3c83c6]"
          >
            View stores
          </Link>
          <Link
            to="/"
            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/85 no-underline hover:bg-white/10"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FooterInfoPage;
