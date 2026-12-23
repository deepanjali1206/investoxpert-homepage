
import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    title: "Regional Plan 2041: A New Era for NCR",
    description: "Featured by United News of India...",
    image: "photo-1486406146926-c627a92ad1ab",
  },
  {
    title: "What Really Determines Real Estate Returns Today",
    description: "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    image: "photo-1487958449943-2429e8be8625",
  },
  {
    title: "Jewar Airport Inaugurated",
    description: "Analyzing how the Jewar Airport corridor is transforming investment opportunities.",
    image: "photo-1436491865332-7a61a109cc05",
  },
  {
    title: "North Chennai's New Momentum",
    description: "Exploring the transformation of North Chennai into an emerging residential destination.",
    image: "photo-1511818966892-d7d671e672a2",
  },
];

export default function MarketIntelligence() {
  return (
    <section id="insights" className="bg-[#f5f7f7] px-5 py-20 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">MARKET INTELLIGENCE</p>
        <h2 className="section-title">Insights That Move Markets</h2>
        <p className="mt-3 max-w-2xl text-gray-500">
          Stay ahead with expert perspectives, industry developments,
          and market analysis shaping the future of real estate.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article.title}
              className="grid overflow-hidden rounded-xl bg-white shadow-sm sm:grid-cols-[.9fr_1.1fr]">
              <img
                src={`https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=700&q=80`}
                alt={article.title}
                className="h-52 w-full object-cover sm:h-full"
              />
              <div className="flex flex-col justify-center p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#ed3970]">
                  Market Insights
                </span>
                <h3 className="mt-3 text-xl font-bold leading-snug">{article.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {article.description}
                </p>
                <a href="#contact"
                  className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#ed3970]">
                  Read more <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
