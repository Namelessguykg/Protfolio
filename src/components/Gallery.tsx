import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GalleryItem } from '../types';

export default function Gallery({ items: propItems }: { items?: GalleryItem[] }) {
  const [filter, setFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const defaultItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'Database Admin Console',
      description: 'My clean, dual-monitor workstation where high-availability clusters are designed and performance metrics monitored.',
      category: 'work',
      imageUrl: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'g2',
      title: 'Chasing Coastal Sunset',
      description: 'Capturing warm horizons and getting lost in coastal sounds during offline vacations.',
      category: 'nature',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'g3',
      title: 'Tactile Keyboard Compilation',
      description: 'Lubing switches and soldering mechanical PCB keypads for custom typing flows.',
      category: 'hobbies',
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'g4',
      title: 'Midnight Diagnostics',
      description: 'Analyzing high-load SQL execution plans and fine-tuning query indexes under a warm desk lamp.',
      category: 'work',
      imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'g5',
      title: 'Alpine Hiking Trail',
      description: 'Exploring mountain crests to reset mental stacks and find creative peace.',
      category: 'nature',
      imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'g6',
      title: 'Analog Book Stack',
      description: 'Unwinding with hardcovers on clean systems, physics, and sci-fi world-building.',
      category: 'hobbies',
      imageUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  const items = propItems !== undefined ? propItems : defaultItems;

  const filteredItems = filter === 'all'
    ? items
    : items.filter((item) => item.category === filter);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    const itemsSource = filter === 'all' ? items : filteredItems;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? itemsSource.length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    const itemsSource = filter === 'all' ? items : filteredItems;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === itemsSource.length - 1 ? 0 : prev + 1;
    });
  };

  const getActiveItem = () => {
    if (lightboxIndex === null) return null;
    const itemsSource = filter === 'all' ? items : filteredItems;
    return itemsSource[lightboxIndex];
  };

  const activeItem = getActiveItem();

  return (
    <section
      id="gallery"
      className="py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
            Gallery
          </h2>
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-1.5">
            [ Aesthetic Capture Logs ]
          </p>
          <div className="w-16 h-[1px] bg-black dark:bg-white mx-auto mt-4" />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 font-sans max-w-xl mx-auto leading-relaxed">
            A visual documentation of my creative environments, adventures, and craft-driven developer setup.
          </p>
        </div>

        {/* Filters - Geometric Square Tags */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10">
          {['all', ...Array.from(new Set(items.map((item) => item.category)))].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-none text-xs font-bold uppercase tracking-widest transition-all border ${
                filter === cat
                  ? 'bg-black border-black text-white dark:bg-white dark:border-white dark:text-black'
                  : 'bg-transparent border-slate-250 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {cat === 'all' 
                ? 'All Visuals' 
                : cat === 'work' 
                ? 'Creative Setup' 
                : cat === 'nature' 
                ? 'Adventures' 
                : cat === 'hobbies' 
                ? 'Hobbies' 
                : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="group relative h-72 rounded-none overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 cursor-pointer shadow-xs transition-all"
                onClick={() => setLightboxIndex(idx)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-350"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-slate-950/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
                  <div className="text-white">
                    <ZoomIn size={16} className="text-white mb-2 transform scale-90 group-hover:scale-100 transition-transform" />
                    <span className="text-[9px] font-mono tracking-widest font-bold uppercase text-slate-400 block mb-1">
                      // {item.category}
                    </span>
                    <h4 className="font-display font-bold text-base uppercase leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-300 font-sans mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md">
            {/* Close touch area */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setLightboxIndex(null)} />

            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 z-25 p-2 rounded-none bg-black text-white hover:bg-slate-800 border border-white/20 transition-colors"
              title="Close Gallery"
            >
              <X size={16} />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 z-25 p-3 rounded-none bg-black/80 hover:bg-black text-white border border-white/10 transition-colors select-none"
              title="Previous Image"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 z-25 p-3 rounded-none bg-black/80 hover:bg-black text-white border border-white/10 transition-colors select-none"
              title="Next Image"
            >
              <ChevronRight size={20} />
            </button>

            {/* Content Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative max-w-4xl w-full z-10 flex flex-col items-center"
            >
              <div className="relative max-h-[70vh] rounded-none overflow-hidden border border-white/10">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="max-h-[70vh] w-auto max-w-full object-contain bg-slate-950"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption */}
              <div className="text-center text-white max-w-xl mt-5 px-4">
                <span className="px-2 py-0.5 text-[9px] font-mono bg-white text-black font-bold uppercase">
                  {activeItem.category}
                </span>
                <h3 className="font-display font-bold text-lg uppercase tracking-wide mt-2">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {activeItem.description}
                </p>
                
                {/* Index Indicator */}
                <div className="text-[10px] text-slate-500 font-mono mt-3 uppercase tracking-widest">
                  INDICATOR: {lightboxIndex + 1} / {(filter === 'all' ? items : filteredItems).length}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
