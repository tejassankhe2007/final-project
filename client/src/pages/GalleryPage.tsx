import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, Play, Search } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '@/data/galleryData';

/**
 * Page 5.5 — The Live Experience Gallery featuring 3D Tilt Cards,
 * category filters, search, and an interactive media Lightbox Modal.
 */
export const GalleryPage: React.FC = () => {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [query, setQuery] = useState('');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [brokenMediaIds, setBrokenMediaIds] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GALLERY_ITEMS.filter((item) => {
      const catOk = category === 'all' || item.category === category;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const activeIdx = activeItem ? filteredItems.findIndex((x) => x.id === activeItem.id) : -1;

  const stepLightbox = (dir: -1 | 1) => {
    if (!filteredItems.length || activeIdx < 0) return;
    const nextIdx = (activeIdx + dir + filteredItems.length) % filteredItems.length;
    setActiveItem(filteredItems[nextIdx]);
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-10">
      <SectionHeader
        eyebrow="Networking Space • Visual Archive"
        tone="violet"
        title="The Live Experience Gallery"
        subtitle="Explore Inspire Talks from industry VPs, high-energy JAM & Mock Press reels, speaking battles, and city networking meetups."
      />

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setCategory(f.id)}
              className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                category === f.id
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-cyan-300/50 shadow-glow-violet'
                  : 'glass-panel text-[var(--text-secondary)] hover:border-cyan-400/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search talks, battles, reels..."
            aria-label="Search gallery"
            className="w-full min-h-[44px] rounded-xl glass-panel pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
          No gallery moments match “{query}”. Try clearing the search filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const broken = Boolean(brokenMediaIds[item.id]);
            return (
              <TiltCard3D
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="p-0 overflow-hidden flex flex-col justify-between h-full"
              >
                <div className="relative aspect-video bg-slate-950/90 overflow-hidden border-b border-[var(--border-glass)]">
                  {!broken && item.type === 'image' ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      onError={() => setBrokenMediaIds((p) => ({ ...p, [item.id]: true }))}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : !broken && item.type === 'video' ? (
                    <div className="relative w-full h-full">
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        onError={() => setBrokenMediaIds((p) => ({ ...p, [item.id]: true }))}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40">
                        <span className="w-12 h-12 rounded-full bg-cyan-500/85 text-slate-950 flex items-center justify-center shadow-glow-cyan">
                          <Play className="w-5 h-5 ml-0.5" />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[var(--text-muted)]">
                      {item.type === 'video' ? (
                        <Film className="w-8 h-8 text-cyan-400" />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-violet-400" />
                      )}
                      <span className="text-xs font-semibold">{item.tag}</span>
                    </div>
                  )}

                  <div className="absolute top-3 left-3">
                    <Badge tone={item.type === 'video' ? 'cyan' : 'violet'}>{item.tag}</Badge>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {item.desc}
                  </p>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title}
        subtitle={activeItem?.tag}
        size="xl"
      >
        {activeItem && (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden bg-slate-950 border border-[var(--border-glass)] aspect-video flex items-center justify-center">
              {activeItem.type === 'video' ? (
                <video
                  key={activeItem.id}
                  src={activeItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {activeItem.desc}
            </p>
            <div className="flex items-center justify-between gap-2 pt-2">
              <Button
                variant="glass"
                size="sm"
                className="min-h-[44px]"
                onClick={() => stepLightbox(-1)}
                leftIcon={<ChevronLeft className="w-4 h-4" />}
              >
                Previous
              </Button>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {activeIdx + 1} / {filteredItems.length}
              </span>
              <Button
                variant="glass"
                size="sm"
                className="min-h-[44px]"
                onClick={() => stepLightbox(1)}
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default GalleryPage;
