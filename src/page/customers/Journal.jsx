import React from "react";
import { Link } from "react-router-dom";

const Journal = () => {

  const articles = [
    {
      id: 1,
      title: "Timeless Fashion In Modern Culture",
      category: "Editorial",
      date: "May 2026",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
      excerpt:
        "Exploring how timeless fashion pieces continue to shape modern identity and culture."
    },

    {
      id: 2,
      title: "The Rise Of Minimal Luxury",
      category: "Fashion",
      date: "April 2026",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
      excerpt:
        "Minimalism is no longer a trend. It has evolved into a luxury statement."
    },

    {
      id: 3,
      title: "Craftsmanship Behind Every Collection",
      category: "Behind The Scenes",
      date: "March 2026",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
      excerpt:
        "Inside the process of building premium collections with detail and intention."
    },

    {
      id: 4,
      title: "Streetwear Meets Elegance",
      category: "Style Guide",
      date: "February 2026",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
      excerpt:
        "A new era where streetwear silhouettes blend with elevated tailoring."
    }
  ];

  return (
    <section className="min-h-screen bg-(--primary) dark:bg-(--primary) text-white">

      {/* HERO */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
          alt="journal"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 text-center px-4">

          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            711 Tohon Journal
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            Stories & Style
          </h1>

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            Discover fashion editorials, styling inspiration,
            culture, and the creative direction behind 711 Tohon.
          </p>

        </div>

      </div>

      {/* FEATURED ARTICLE */}
      <div className="px-4 md:px-10 py-20 border-b border-gray-800">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* IMAGE */}
          <div className="overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b"
              alt="featured"
              className="w-full h-[600px] object-cover hover:scale-105 duration-700"
            />

          </div>

          {/* CONTENT */}
          <div>

            <p className="uppercase tracking-[3px] text-yellow-500 text-sm">
              Featured Story
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mt-6">
              Fashion Beyond Trends
            </h2>

            <p className="text-gray-400 mt-8 leading-relaxed">
              Fashion is no longer just about clothing.
              It is identity, storytelling, and culture.
              Explore how modern brands are redefining
              timeless expression through intentional design.
            </p>

            <button
              className="mt-10 border border-yellow-500 text-yellow-500 px-8 py-4 hover:bg-yellow-500 hover:text-black duration-300"
            >
              Read Article
            </button>

          </div>

        </div>

      </div>

      {/* ARTICLES */}
      <div className="px-4 md:px-10 py-20">

        {/* TITLE */}
        <div className="mb-14">

          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            Latest Articles
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Recent Stories
          </h2>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

          {articles.map((article) => (

            <article
              key={article.id}
              className="group bg-[#111111] overflow-hidden border border-gray-800 hover:border-yellow-500 duration-300"
            >

              {/* IMAGE */}
              <div className="overflow-hidden">

                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-[420px] object-cover group-hover:scale-105 duration-700"
                />

              </div>

              {/* CONTENT */}
              <div className="p-6">

                <div className="flex items-center justify-between text-sm text-gray-400">

                  <span>{article.category}</span>

                  <span>{article.date}</span>

                </div>

                <h3 className="text-2xl font-semibold mt-5 leading-snug">
                  {article.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-relaxed">
                  {article.excerpt}
                </p>

                <Link
                  to="/journal"
                  className="inline-block mt-8 text-yellow-500 hover:underline"
                >
                  Read More →
                </Link>

              </div>

            </article>

          ))}

        </div>

      </div>

      {/* NEWSLETTER */}
      <div className="border-t border-gray-800 px-4 md:px-10 py-24 text-center">

        <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
          Stay Connected
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mt-6">
          Join Our Journal
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Get updates on new editorials, product drops,
          and fashion insights directly from 711 Tohon.
        </p>

        {/* INPUT */}
        <div className="max-w-xl mx-auto mt-10 flex flex-col sm:flex-row gap-4">

          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 bg-[#111111] border border-gray-700 px-6 py-4 outline-none focus:border-yellow-500"
          />

          <button
            className="bg-yellow-500 text-black px-8 py-4 font-semibold hover:opacity-90 duration-300"
          >
            Subscribe
          </button>

        </div>

      </div>

    </section>
  );
};

export default Journal;