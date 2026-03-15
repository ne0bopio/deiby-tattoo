import { createServerClient } from "@/lib/supabase/server";
import { portfolioItems as placeholderItems } from "@/content/portfolio";
import type { PortfolioItem } from "@/types/supabase";
import PortfolioCard from "@/components/sections/PortfolioCard";

async function fetchPortfolioItems(): Promise<
  { fromSupabase: true; items: PortfolioItem[] } | { fromSupabase: false }
> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return { fromSupabase: false };

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("portfolio_items")
      .select("*")
      .order("position", { ascending: true });

    if (error || !data || data.length === 0) return { fromSupabase: false };

    return { fromSupabase: true, items: data };
  } catch {
    return { fromSupabase: false };
  }
}

export default async function PortfolioGrid() {
  const result = await fetchPortfolioItems();

  return (
    <section id="work" className="px-6 py-28 md:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-16 flex items-end justify-between border-b border-[rgba(255,255,255,0.07)] pb-8">
          <div>
            <p className="mb-3 text-xs tracking-[0.35em] uppercase text-[#c8a96e]">
              Portfolio
            </p>
            <h2 className="font-(family-name:--font-cormorant) text-5xl font-light tracking-wide text-[#f0ebe3] md:text-6xl">
              The Work
            </h2>
          </div>
          <span className="hidden text-xs tracking-widest uppercase text-[#7a7268] md:block">
            {result.fromSupabase ? result.items.length : placeholderItems.length} pieces
          </span>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 gap-4 md:columns-3 lg:gap-6">
          {result.fromSupabase
            ? result.items.map((item, i) => (
                <PortfolioCard
                  key={item.id}
                  title={item.title}
                  category={item.category}
                  imageUrl={item.image_url}
                  index={i}
                />
              ))
            : placeholderItems.map((item, i) => (
                <PortfolioCard
                  key={item.id}
                  title={item.title}
                  category={item.category}
                  imageUrl={item.image}
                  gradient={item.gradient}
                  index={i}
                />
              ))}
        </div>
      </div>
    </section>
  );
}
