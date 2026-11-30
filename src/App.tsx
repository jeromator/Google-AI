import { useMemo, useState } from 'react';
import { ArrowRight, Expand, Search } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  HERO_IMAGE,
  OUTREACH_PROGRAMMES,
  STUDENT_FORUMS,
  type ForumCategory,
  type GalleryCategory,
  type StudentForum,
} from './data/collegeData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { ForumDetailModal } from './components/ForumDetailModal';
import { GalleryLightboxModal } from './components/GalleryLightboxModal';

const FORUM_CATEGORIES: ForumCategory[] = [
  'All',
  'Media & Press',
  'Archives & Music',
  'Ecology & Athletics',
];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Community & Liturgy',
  'Cultural & Arts',
  'Academic & Outreach',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ForumCategory>('All');
  const [forumSearch, setForumSearch] = useState('');
  const [activeForum, setActiveForum] = useState<StudentForum | null>(null);

  const [activeOutreachId, setActiveOutreachId] = useState(OUTREACH_PROGRAMMES[0].id);
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredForums = useMemo(() => {
    const query = forumSearch.trim().toLowerCase();
    return STUDENT_FORUMS.filter((forum) => {
      const matchesCat =
        selectedCategory === 'All' || forum.category === selectedCategory;
      const matchesQuery =
        !query ||
        forum.title.toLowerCase().includes(query) ||
        forum.summary.toLowerCase().includes(query) ||
        forum.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, forumSearch]);

  const activeOutreach = useMemo(
    () =>
      OUTREACH_PROGRAMMES.find((p) => p.id === activeOutreachId) ??
      OUTREACH_PROGRAMMES[0],
    [activeOutreachId]
  );

  const filteredGalleryPhotos = useMemo(() => {
    if (galleryCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === galleryCategory);
  }, [galleryCategory]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Header />

      <main className="flex-1">
        {/* Hero Split */}
        <section className="border-b border-[#E5E0D8]">
          <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#855828] font-medium">
                    DNC Jesuits
                  </p>
                  <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.4vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-[#1C1917] text-balance">
                    Contemplation, Dialogue, and Service in Action
                  </h1>
                  <p className="mt-5 text-[16px] leading-[1.7] text-[#44403C] max-w-xl">
                    Named for the seventeenth-century Jesuit scholar Roberto de Nobili, our student community unites rigorous philosophical inquiry with interreligious hospitality, ecological stewardship, and neighbourhood outreach.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E5E0D8] flex flex-wrap items-center gap-4">
                  <a
                    href="#forums"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#162C47] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E3A5F]"
                  >
                    <span>Explore Student Forums</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#outreach"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#1C1917] hover:text-[#1E3A5F] border border-[#D6CEBE] bg-white hover:bg-[#F2EFE9] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Outreach Programmes</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 min-h-[280px] sm:min-h-[340px] overflow-hidden rounded-sm border border-[#E5E0D8] bg-[#F2EFE9]">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Historic stone facade, palm-lined front lawn, and statue at DNC Jesuits"
                    fallbackTitle="DNC Jesuits Main Campus"
                    className="w-full h-full lg:h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Student Forums & Activities */}
        <section id="forums" className="py-16 lg:py-20 border-b border-[#E5E0D8]">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E0D8]">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.15em] text-[#855828] font-medium">
                  01. Student-Only Societies · Internal Campus Life
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
                  Student Forums &amp; Activities
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#57534E]">
                  Six private student-led forums animate daily life at DNC Jesuits—spanning media, journalism, ecological care, athletics, archival documentation, and liturgical music.
                </p>
              </div>

              <div className="w-full lg:w-72 shrink-0">
                <label htmlFor="forum-search" className="sr-only">
                  Search student forums
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="forum-search"
                    type="search"
                    value={forumSearch}
                    onChange={(e) => setForumSearch(e.target.value)}
                    placeholder="Filter forums or themes..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Segmented Category Filter */}
            <div
              role="tablist"
              aria-label="Filter student forums by discipline"
              className="mt-6 flex flex-wrap items-center gap-1.5"
            >
              {FORUM_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] ${
                      isActive
                        ? 'bg-[#1E3A5F] text-white'
                        : 'bg-[#F2EFE9] text-[#44403C] hover:bg-[#E7E2D8] hover:text-[#1C1917]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {filteredForums.length === 0 ? (
              <div className="mt-10 py-14 px-6 text-center bg-white border border-[#E5E0D8] rounded-sm">
                <p className="font-serif text-2xl text-[#1C1917]">
                  No forums match your current filter.
                </p>
                <p className="mt-2 text-sm text-[#57534E]">
                  Try clearing the search query or returning to all student societies.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setForumSearch('');
                  }}
                  className="mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#162C47] rounded-md transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredForums.map((forum) => (
                  <article
                    key={forum.id}
                    className="flex flex-col justify-between bg-white border border-[#E5E0D8] rounded-sm p-6 hover:border-[#C8BFB0] transition-colors duration-150"
                  >
                    <div>
                      <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-1.5">
                        <span className="font-medium text-[#855828]">
                          {forum.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{forum.meetingTime}</span>
                        <span aria-hidden="true">·</span>
                        <span>Students Only</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#1C1917] leading-snug">
                        <button
                          type="button"
                          onClick={() => setActiveForum(forum)}
                          className="text-left hover:text-[#1E3A5F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                        >
                          {forum.title}
                        </button>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                        {forum.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5E0D8] text-xs text-[#57534E]">
                      <span>{forum.convener}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{forum.memberCount} members</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Social Outreach & Field Programmes */}
        <section id="outreach" className="py-16 lg:py-20 bg-[#F2EFE9]/55 border-b border-[#E5E0D8]">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl pb-8">
              <p className="text-xs uppercase tracking-[0.15em] text-[#855828] font-medium">
                02. Faith &amp; Social Praxis
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
                Outreach &amp; Field Programmes
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#57534E]">
                Every student participates in sustained weekly accompaniment across four core wings: Pastoral Outreach, Social Outreach, Indigenous Outreach, and School Orientation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Programme Selector Rail */}
              <div
                role="tablist"
                aria-label="Outreach programmes"
                className="lg:col-span-4 flex flex-col gap-2"
              >
                {OUTREACH_PROGRAMMES.map((prog, index) => {
                  const isSelected = prog.id === activeOutreach.id;
                  return (
                    <button
                      key={prog.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveOutreachId(prog.id)}
                      className={`text-left p-4 rounded-sm border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] ${
                        isSelected
                          ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                          : 'bg-white text-[#1C1917] border-[#E5E0D8] hover:border-[#C8BFB0]'
                      }`}
                    >
                      <div
                        className={`text-[11px] uppercase tracking-wider tabular-nums ${
                          isSelected ? 'text-white/80' : 'text-[#855828]'
                        }`}
                      >
                        0{index + 1} · {prog.volunteersCount} Student Volunteers
                      </div>
                      <div className="mt-1 font-serif text-xl font-semibold leading-snug">
                        {prog.title}
                      </div>
                      <div
                        className={`mt-1 text-xs ${
                          isSelected ? 'text-white/80' : 'text-[#57534E]'
                        }`}
                      >
                        {prog.region}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Programme Featured Showcase */}
              <div className="lg:col-span-8 bg-white border border-[#E5E0D8] rounded-sm overflow-hidden">
                <figure className="p-6 pb-0">
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#E5E0D8] bg-[#F2EFE9]">
                    <ResilientImage
                      src={activeOutreach.image}
                      alt={activeOutreach.imageCaption}
                      fallbackTitle={activeOutreach.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                    {activeOutreach.imageCaption}
                  </figcaption>
                </figure>

                <div className="p-6 sm:p-8">
                  <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-2">
                    <span className="font-medium text-[#855828]">
                      {activeOutreach.region}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeOutreach.schedule}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] text-balance">
                    {activeOutreach.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#44403C]">
                    {activeOutreach.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#E5E0D8] text-sm">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#57534E]">
                        Community Reach
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#1C1917] tabular-nums">
                        {activeOutreach.beneficiaries}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#57534E]">
                        Active Team
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#1C1917] tabular-nums">
                        {activeOutreach.volunteersCount} Student Volunteers
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#57534E]">
                        Field Coordinator
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#1C1917]">
                        {activeOutreach.leadCoordinator}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <h4 className="text-xs uppercase tracking-widest text-[#57534E] font-semibold mb-3">
                      Core Field Commitments
                    </h4>
                    <ul className="space-y-2.5 text-sm text-[#292524]">
                      {activeOutreach.fieldObjectives.map((obj, idx) => (
                        <li key={obj} className="leading-relaxed">
                          <span className="font-serif italic text-[#855828] mr-2 tabular-nums">
                            0{idx + 1}.
                          </span>
                          {obj}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Campus Life Photo Gallery */}
        <section id="gallery" className="py-16 lg:py-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E0D8]">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.15em] text-[#855828] font-medium">
                  03. Visual Archive · Campus Life
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
                  Community Gatherings &amp; Event Gallery
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#57534E]">
                  Photographs from recent student festivals, choral vespers, manuscript exhibitions, and street theatre across our campus.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter photo gallery by event type"
                className="flex flex-wrap items-center gap-1.5"
              >
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = galleryCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setGalleryCategory(category)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] ${
                        isActive
                          ? 'bg-[#1E3A5F] text-white'
                          : 'bg-[#F2EFE9] text-[#44403C] hover:bg-[#E7E2D8] hover:text-[#1C1917]'
                      }`}
                    >
                      {category === 'All' ? 'All Plates' : category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
              {filteredGalleryPhotos.map((photo) => {
                const isWide = photo.aspectRatio === '16:9';
                const indexInFiltered = filteredGalleryPhotos.findIndex(
                  (p) => p.id === photo.id
                );
                return (
                  <figure
                    key={photo.id}
                    className={`group bg-white border border-[#E5E0D8] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#C8BFB0] transition-colors ${
                      isWide ? 'md:col-span-6 lg:col-span-8' : 'md:col-span-6 lg:col-span-4'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(indexInFiltered)}
                      className="text-left w-full flex flex-col h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E3A5F]"
                    >
                      <div
                        className={`relative w-full overflow-hidden bg-[#F2EFE9] border-b border-[#E5E0D8] ${
                          isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <ResilientImage
                          src={photo.image}
                          alt={photo.caption}
                          fallbackTitle={photo.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#1C1917]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                        >
                          <Expand className="w-4 h-4" />
                        </span>
                      </div>

                      <figcaption className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-1.5">
                            <span className="font-medium text-[#855828]">
                              {photo.plateNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{photo.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{photo.eventDate}</span>
                          </div>
                          <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] group-hover:text-[#1E3A5F] transition-colors leading-snug">
                            {photo.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                            {photo.caption}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#E5E0D8] flex items-center justify-between text-xs text-[#57534E]">
                          <span>{photo.location}</span>
                          <span className="font-semibold text-[#1E3A5F] group-hover:underline underline-offset-4">
                            View Plate
                          </span>
                        </div>
                      </figcaption>
                    </button>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Institutional Footer */}
      <footer className="bg-[#F2EFE9] border-t border-[#E5E0D8]">
        <div className="max-w-[1200px] mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-[#D6CEBE]">
            <div className="max-w-md">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                DNC Jesuits
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                Jesuit Philosophical &amp; Theological Institute fostering scholarship, cultural dialogue, and compassionate service.
              </p>
            </div>

            <div className="text-sm text-[#57534E]">
              <p className="text-xs uppercase tracking-widest text-[#1C1917] font-semibold mb-2.5">
                Sections
              </p>
              <ul className="flex flex-wrap items-center gap-6">
                <li>
                  <a href="#forums" className="hover:text-[#1C1917] hover:underline">
                    Student Forums
                  </a>
                </li>
                <li>
                  <a href="#outreach" className="hover:text-[#1C1917] hover:underline">
                    Outreach Programmes
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#1C1917] hover:underline">
                    Event Photo Gallery
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#57534E]">
            <p>© 2026 DNC Jesuits. All rights reserved.</p>
            <p>Student Forums &amp; Outreach Portal</p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ForumDetailModal
        forum={activeForum}
        onClose={() => setActiveForum(null)}
      />

      <GalleryLightboxModal
        photos={filteredGalleryPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
