import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Grid3x3, LayoutGrid, Sparkles, Calendar, Hash, FileText } from 'lucide-react'
import './index.css'

// Portfolio items data
const portfolioItems = [
  // Logos
  { id: 1, title: "Chairman Saheb", category: "Logos", image: "/logos/Chairman_saheb_logo_white.png", isLogo: true, date: "2024-12" },
  { id: 2, title: "Infinite Waves", category: "Logos", image: "/logos/Infinite-Waves-logo.png", isLogo: true, date: "2024-11" },
  { id: 3, title: "PN Computers", category: "Logos", image: "/logos/PN Computers without bg.png", isLogo: true, date: "2024-10" },
  { id: 4, title: "Pranav Multi-purpose Society", category: "Logos", image: "/logos/Pranav Multi-purpose Society LOGO-transperent.png", isLogo: true, date: "2024-09" },
  { id: 5, title: "Shinde Industrial Suppliers", category: "Logos", image: "/logos/Shinde Industrial Suppliers.png", isLogo: true, date: "2024-08" },
  { id: 6, title: "Patidar Properties", category: "Logos", image: "/logos/patidar-properties-logo.png", isLogo: true, date: "2024-07" },
  { id: 7, title: "The Bhartiya Trekkers", category: "Logos", image: "/logos/the-bhartiya-trekkers.png", isLogo: true, date: "2024-06" },

  // YouTube Thumbnails
  { id: 8, title: "YouTube Thumbnail 1", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0037.jpg", isThumbnail: true, date: "2026-01" },
  { id: 9, title: "YouTube Thumbnail 2", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0038.jpg", isThumbnail: true, date: "2026-01" },
  { id: 10, title: "YouTube Thumbnail 3", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0039.jpg", isThumbnail: true, date: "2026-01" },
  { id: 11, title: "YouTube Thumbnail 4", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0040.jpg", isThumbnail: true, date: "2026-01" },
  { id: 12, title: "YouTube Thumbnail 5", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0041.jpg", isThumbnail: true, date: "2026-01" },
  { id: 13, title: "YouTube Thumbnail 6", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0042.jpg", isThumbnail: true, date: "2026-01" },
  { id: 14, title: "YouTube Thumbnail 7", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0043.jpg", isThumbnail: true, date: "2026-01" },
  { id: 15, title: "YouTube Thumbnail 8", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0044.jpg", isThumbnail: true, date: "2026-01" },
  { id: 16, title: "YouTube Thumbnail 9", category: "YouTube Thumbnails", image: "/youtube-thumbnails/IMG-20260112-WA0045.jpg", isThumbnail: true, date: "2026-01" },

  // Posters
  { id: 17, title: "Poster Design 1", category: "Posters", image: "/posters-flyers/IMG-20251219-WA0008.jpg", isPoster: true, date: "2025-12" },
  { id: 18, title: "Poster Design 2", category: "Posters", image: "/posters-flyers/IMG-20260108-WA0013.jpg", isPoster: true, date: "2026-01" },
  { id: 19, title: "Poster Design 3", category: "Posters", image: "/posters-flyers/IMG-20260108-WA0014.jpg", isPoster: true, date: "2026-01" },
  { id: 20, title: "Poster Design 4", category: "Posters", image: "/posters-flyers/IMG-20260108-WA0015.jpg", isPoster: true, date: "2026-01" },
  { id: 21, title: "Poster Design 5", category: "Posters", image: "/posters-flyers/IMG-20260108-WA0016.jpg", isPoster: true, date: "2026-01" },
  { id: 22, title: "Poster Design 6", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0003.jpg", isPoster: true, date: "2026-01" },
  { id: 23, title: "Poster Design 7", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0004.jpg", isPoster: true, date: "2026-01" },
  { id: 24, title: "Poster Design 8", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0011.jpg", isPoster: true, date: "2026-01" },
  { id: 25, title: "Poster Design 9", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0012.jpg", isPoster: true, date: "2026-01" },
  { id: 26, title: "Poster Design 10", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0013.jpg", isPoster: true, date: "2026-01" },
  { id: 27, title: "Poster Design 11", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0015.jpg", isPoster: true, date: "2026-01" },
  { id: 28, title: "Poster Design 12", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0018.jpg", isPoster: true, date: "2026-01" },
  { id: 29, title: "Poster Design 13", category: "Posters", image: "/posters-flyers/IMG-20260109-WA0019.jpg", isPoster: true, date: "2026-01" },
  { id: 30, title: "Poster Design 14", category: "Posters", image: "/posters-flyers/IMG-20260110-WA0006.jpg", isPoster: true, date: "2026-01" },
  { id: 31, title: "Poster Design 15", category: "Posters", image: "/posters-flyers/IMG-20260110-WA0007.jpg", isPoster: true, date: "2026-01" },
  { id: 32, title: "Poster Design 16", category: "Posters", image: "/posters-flyers/IMG-20260110-WA0008.jpg", isPoster: true, date: "2026-01" },
  { id: 33, title: "Poster Design 17", category: "Posters", image: "/posters-flyers/IMG-20260110-WA0010.jpg", isPoster: true, date: "2026-01" },
  { id: 34, title: "Poster Design 18", category: "Posters", image: "/posters-flyers/IMG-20260110-WA0014.jpg", isPoster: true, date: "2026-01" },
  { id: 35, title: "Poster Design 19", category: "Posters", image: "/posters-flyers/IMG-20260110-WA0015.jpg", isPoster: true, date: "2026-01" },

  // Reels
  { id: 36, title: "Reel Thumbnail 1", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0046.jpg", isReel: true, date: "2026-01" },
  { id: 37, title: "Reel Thumbnail 2", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0047.jpg", isReel: true, date: "2026-01" },
  { id: 38, title: "Reel Thumbnail 3", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0048.jpg", isReel: true, date: "2026-01" },
  { id: 39, title: "Reel Thumbnail 4", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0049.jpg", isReel: true, date: "2026-01" },
  { id: 40, title: "Reel Thumbnail 5", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0050.jpg", isReel: true, date: "2026-01" },
  { id: 41, title: "Reel Thumbnail 6", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0051.jpg", isReel: true, date: "2026-01" },
  { id: 42, title: "Reel Thumbnail 7", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0052.jpg", isReel: true, date: "2026-01" },
  { id: 43, title: "Reel Thumbnail 8", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0053.jpg", isReel: true, date: "2026-01" },
  { id: 44, title: "Reel Thumbnail 9", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0054.jpg", isReel: true, date: "2026-01" },
  { id: 45, title: "Reel Thumbnail 10", category: "Reels", image: "/reel-thumbnails/IMG-20260112-WA0055.jpg", isReel: true, date: "2026-01" },

  // Brochures
  { id: 46, title: "Do Dham Package", category: "Brochures", pdfUrl: "/broshures/Do dham Broshure alpine Trekkers.pdf", isBrochure: true, date: "2025-11" },
  { id: 47, title: "Gokarna Package", category: "Brochures", pdfUrl: "/broshures/Gokarna Broshure.pdf", isBrochure: true, date: "2025-10" },
  { id: 48, title: "Manali Package", category: "Brochures", pdfUrl: "/broshures/Manali Broshure.pdf", isBrochure: true, date: "2025-09" },
  { id: 49, title: "Rajasthan Package", category: "Brochures", pdfUrl: "/broshures/Rajasthan Broshure alpine Trekkers.pdf", isBrochure: true, date: "2025-08" },
];

const categories = ["All", "Logos", "YouTube Thumbnails", "Posters", "Reels", "Brochures"];

type SortOption = "newest" | "oldest" | "title-asc" | "title-desc";

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [layoutMode, setLayoutMode] = useState<"masonry" | "grid">("masonry");

  // Filter and sort items
  const displayedItems = useMemo(() => {
    let filtered = activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter(item => item.category === activeCategory);

    // Sort items
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.date.localeCompare(a.date);
        case "oldest":
          return a.date.localeCompare(b.date);
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return sorted;
  }, [activeCategory, sortBy]);

  const selectedItemData = selectedItem
    ? portfolioItems.find(item => item.id === selectedItem)
    : null;

  return (
    <>
      {/* Galaxy Background */}
      <div className="galaxy-bg">
        <div className="stars-1"></div>
        <div className="stars-2"></div>
        <div className="stars-3"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star"></div>
      </div>

      <main className="min-h-screen">
        {/* Hero */}
        <section className="pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-gold mb-8"
              >
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-primary text-sm tracking-[0.3em] uppercase font-semibold">
                  Design Portfolio
                </span>
              </motion.div>

              <h1 className="heading-xl mb-6 bg-gradient-to-r from-cream via-primary to-cream bg-clip-text text-transparent">
                Creative Excellence
              </h1>
              <p className="text-gray-400 text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto">
                A curated collection of premium design work spanning logos, thumbnails, posters, and social media content.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-2xl mx-auto">
                {[
                  { label: "Total Designs", value: portfolioItems.length },
                  { label: "Categories", value: categories.length - 1 },
                  { label: "Logos", value: portfolioItems.filter(i => i.category === "Logos").length },
                  { label: "Brochures", value: portfolioItems.filter(i => i.category === "Brochures").length },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="glass rounded-2xl p-6 hover:glass-gold transition-all duration-500"
                  >
                    <div className="text-4xl font-bold text-primary mb-2 font-heading">{stat.value}</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filters & Controls */}
        <section className="py-8 sticky top-0 z-10 backdrop-blur-xl bg-black/50 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              {/* Category Filters */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap justify-center lg:justify-start gap-3"
              >
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`group relative px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-full ${activeCategory === category
                      ? "bg-gradient-gold text-black shadow-lg shadow-primary/30"
                      : "border border-white/20 text-gray-300 hover:border-primary/50 hover:text-primary"
                      }`}
                  >
                    <span className="relative z-10">{category}</span>
                    {activeCategory === category && (
                      <motion.div
                        layoutId="activeCategory"
                        className="absolute inset-0 bg-gradient-gold rounded-full"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </button>
                ))}
              </motion.div>

              {/* Sort & Layout Controls */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-4"
              >
                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 glass rounded-full px-4 py-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-transparent text-sm text-gray-300 border-none focus:outline-none cursor-pointer"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title-asc">Title A-Z</option>
                    <option value="title-desc">Title Z-A</option>
                  </select>
                </div>

                {/* Layout Toggle */}
                <div className="flex items-center gap-2 glass rounded-full p-1">
                  <button
                    onClick={() => setLayoutMode("masonry")}
                    className={`p-2 rounded-full transition-all ${layoutMode === "masonry" ? "bg-primary text-black" : "text-gray-400 hover:text-primary"
                      }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setLayoutMode("grid")}
                    className={`p-2 rounded-full transition-all ${layoutMode === "grid" ? "bg-primary text-black" : "text-gray-400 hover:text-primary"
                      }`}
                  >
                    <Grid3x3 className="w-4 h-4" />
                  </button>
                </div>

                {/* Count Badge */}
                <div className="flex items-center gap-2 glass rounded-full px-4 py-2">
                  <Hash className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">{displayedItems.length}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <motion.div
              layout
              className={`grid gap-6 ${layoutMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                }`}
            >
              <AnimatePresence mode="popLayout">
                {displayedItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.03,
                      layout: { type: "spring", bounce: 0.2, duration: 0.6 }
                    }}
                    className={`${layoutMode === "masonry" && item.isLogo
                      ? "lg:col-span-2 lg:row-span-2"
                      : ""
                      }`}
                  >
                    <button
                      onClick={() => {
                        if (item.isBrochure && item.pdfUrl) {
                          setSelectedPdf(item.pdfUrl);
                        } else {
                          setSelectedItem(item.id);
                        }
                      }}
                      className={`group block w-full relative ${item.isThumbnail ? 'aspect-video' :
                        item.isPoster ? 'aspect-[3/4]' :
                          item.isReel ? 'aspect-[9/16]' :
                            item.isBrochure ? 'aspect-[3/4]' :
                              'aspect-square'
                        } rounded-2xl overflow-hidden text-left transform transition-all duration-500 hover:scale-[1.02]`}
                    >
                      {item.isLogo ? (
                        <div className="absolute inset-0 glass flex items-center justify-center p-8 transition-all duration-700 group-hover:bg-white/5">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="max-w-full max-h-full object-contain transition-all duration-700 group-hover:scale-110 filter drop-shadow-2xl"
                          />
                        </div>
                      ) : item.isBrochure ? (
                        <div className="absolute inset-0 glass flex flex-col items-center justify-center p-8 transition-all duration-700 group-hover:bg-primary/5">
                          <FileText className="w-24 h-24 text-primary mb-4" />
                          <h3 className="text-lg font-heading text-white text-center">{item.title}</h3>
                          <p className="text-sm text-gray-400 mt-2">Click to view PDF</p>
                        </div>
                      ) : (
                        <div className="absolute inset-0">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                        </div>
                      )}

                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm">
                        <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <h3 className="text-xl font-heading text-white mb-2">
                            {item.title}
                          </h3>
                          <span className="text-primary text-sm tracking-wider font-semibold px-4 py-1 rounded-full bg-primary/20">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      {/* Bottom info */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                        <h3 className="text-sm font-semibold text-white mb-1 truncate">
                          {item.title}
                        </h3>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                          <span>{item.category}</span>
                          <span>{item.date}</span>
                        </div>
                      </div>

                      {/* Decorative corner accent */}
                      <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-lg" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && selectedItemData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <button
                className="absolute top-6 right-6 p-3 glass-gold rounded-full text-primary hover:bg-primary hover:text-black transition-all duration-300 z-10"
                onClick={() => setSelectedItem(null)}
              >
                <X size={24} />
              </button>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", bounce: 0.2 }}
                className="max-w-6xl w-full max-h-[90vh] relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {selectedItemData.isLogo ? (
                    <div className="glass-gold rounded-3xl p-16 max-w-4xl max-h-[80vh] flex items-center justify-center">
                      <img
                        src={selectedItemData.image}
                        alt={selectedItemData.title}
                        className="max-w-full max-h-full object-contain filter drop-shadow-2xl"
                      />
                    </div>
                  ) : selectedItemData.image ? (
                    <img
                      src={selectedItemData.image}
                      alt={selectedItemData.title}
                      className="max-w-full max-h-full object-contain rounded-3xl shadow-2xl shadow-primary/20"
                    />
                  ) : null}
                </div>

                {/* Info Panel */}
                <div className="absolute bottom-0 left-0 right-0 glass-gold rounded-b-3xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-heading text-white mb-2">
                        {selectedItemData.title}
                      </h2>
                      <div className="flex items-center gap-4 text-sm text-gray-300">
                        <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-semibold">
                          {selectedItemData.category}
                        </span>
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {selectedItemData.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PDF Viewer Modal */}
        <AnimatePresence>
          {selectedPdf && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPdf(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-6xl h-[90vh] glass-gold rounded-3xl overflow-hidden shadow-2xl"
              >
                <button
                  onClick={() => setSelectedPdf(null)}
                  className="absolute top-4 right-4 z-10 p-3 glass-gold rounded-full text-primary hover:bg-primary hover:text-black transition-all duration-300"
                >
                  <X className="w-6 h-6" />
                </button>
                <iframe
                  src={selectedPdf}
                  className="w-full h-full"
                  title="Brochure PDF Viewer"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="py-12 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Design Portfolio. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App
