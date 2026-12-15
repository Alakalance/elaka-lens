import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  SiteDataState,
  NewsPost,
  LocalInfoItem,
  Language,
  CommentItem,
  AdProposalItem,
  CommunityRequestCategory,
  CommunityRequestItem,
  ThemeMode
} from './types';
import { loadSiteData, saveSiteData, loadSiteDataFromSupabase, saveSiteDataToSupabase } from './data/store';
import { isSupabaseConfigured } from './lib/supabase';
import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { CategoryNav, CATEGORIES_LIST } from './components/CategoryNav';
import { articlePath, slugFromPathname, applyArticleSeo, resetSeo } from './utils/seo';
import { AreaSelectorBar, AreaFilterState } from './components/AreaSelectorBar';
import { BreakingTicker } from './components/BreakingTicker';
import { FeaturedNewsSection } from './components/FeaturedNewsSection';
import { LocalInfoCenter } from './components/LocalInfoCenter';
import { LatestNewsGrid } from './components/LatestNewsGrid';
import { CategorySections } from './components/CategorySections';
import { BusinessDirectorySection } from './components/BusinessDirectorySection';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { NewsDetailModal } from './components/NewsDetailModal';
import { LocalInfoDetailModal } from './components/LocalInfoDetailModal';
import { ExtraPagesModal } from './components/ExtraPagesModal';
import { AdminPanel } from './components/admin/AdminPanel';
import { isAreaMatch } from './data/bangladeshAreas';
import { AdBanner } from './components/ads/AdBanner';
import { SmartlinkButton } from './components/ads/SmartlinkButton';
import { FloatingAdsLayer } from './components/ads/FloatingAdsLayer';
import {
  CommunityRequestSection,
  CommunityRequestModal
} from './components/CommunityRequestPortal';

export default function App() {
  // 1. Central Site Data State (persisted via localStorage)
  const [data, setData] = useState<SiteDataState>(() => loadSiteData());

  // Supabase backend (when configured): load the shared site data once on
  // mount. If Supabase is not configured or unreachable, the localStorage
  // copy above stays in use — the site keeps working either way.
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let cancelled = false;
    loadSiteDataFromSupabase()
      .then((remote) => {
        if (!cancelled && remote) setData(remote);
      })
      .catch((err) => console.error('Supabase load failed, using local data:', err));
    return () => {
      cancelled = true;
    };
  }, []);

  // 2. Language State (default BN, with English switch; ?lang=en from hreflang)
  const [lang, setLang] = useState<Language>(() =>
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('lang') === 'en'
      ? 'en'
      : 'bn'
  );

  // 3. Theme State (Dark / Light) with localStorage & system preference detection
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('elakalens_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (e) {}
    return 'light';
  });

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
      }
      localStorage.setItem('elakalens_theme', theme);
    } catch (e) {}
  }, [theme]);

  // 4. Search and Filtering
  const [searchQuery, setSearchQuery] = useState<string>('');
  // Category pages are shareable/indexable as /?category=<name>
  // (sitemap links); old English aliases from the first sitemap also work.
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    if (typeof window === 'undefined') return 'all';
    const param = new URLSearchParams(window.location.search).get('category');
    if (!param) return 'all';
    const aliases: Record<string, string> = {
      local: 'স্থানীয় সংবাদ',
      national: 'জাতীয়',
      notice: 'সরকারি নোটিশ',
      jobs: 'চাকরি',
      doctor: 'ডাক্তার/হাসপাতাল',
      market: 'বাজার দর',
      business: 'ব্যবসা প্রতিষ্ঠান'
    };
    const wanted = (aliases[param] || param).normalize('NFC');
    const match = CATEGORIES_LIST.find((c) => c.id.normalize('NFC') === wanted);
    return match ? match.id : 'all';
  });
  const [areaFilter, setAreaFilter] = useState<AreaFilterState>({
    division: '',
    district: '',
    upazila: '',
    union: ''
  });

  // 4. Modal / Detail Navigation States
  const [activeNewsPost, setActiveNewsPost] = useState<NewsPost | null>(null);
  const [activeLocalInfo, setActiveLocalInfo] = useState<LocalInfoItem | null>(null);
  const [activeExtraPage, setActiveExtraPage] = useState<string | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState<boolean>(false);
  const [requestDefaultCategory, setRequestDefaultCategory] = useState<CommunityRequestCategory>('blood');

  // Sync state changes to localStorage (always), and to Supabase too when
  // it is configured. The Supabase sync is fire-and-forget so the UI never
  // waits on the network; localStorage always has the latest data.
  const updateData = (updater: (prev: SiteDataState) => SiteDataState) => {
    setData((prev) => {
      const updated = updater(prev);
      saveSiteData(updated);
      if (isSupabaseConfigured()) {
        void saveSiteDataToSupabase(updated).catch((err) =>
          console.error('Supabase sync failed, local data kept:', err)
        );
      }
      return updated;
    });
  };

  // Add Comment Handler
  const handleAddComment = (postId: string, authorName: string, commentText: string) => {
    const newComment: CommentItem = {
      id: `comm-${Date.now()}`,
      post_id: postId,
      author_name: authorName,
      comment: commentText,
      created_at: new Date().toISOString(),
      status: 'pending' // Admin approval required
    };

    updateData((prev) => ({
      ...prev,
      comments: [newComment, ...prev.comments]
    }));
  };

  // Add Ad Proposal Handler
  const handleAddAdProposal = (proposal: {
    advertiser_name: string;
    phone: string;
    ad_type: string;
    notes?: string;
  }) => {
    const newProposal: AdProposalItem = {
      id: `adprop-${Date.now()}`,
      advertiser_name: proposal.advertiser_name,
      phone: proposal.phone,
      ad_type: proposal.ad_type,
      notes: proposal.notes,
      status: 'pending',
      created_at: new Date().toISOString()
    };

    updateData((prev) => ({
      ...prev,
      ad_proposals: [newProposal, ...(prev.ad_proposals || [])]
    }));
  };

  // Add Community Request Handler
  const handleAddCommunityRequest = (
    payload: Omit<CommunityRequestItem, 'id' | 'status' | 'created_at' | 'reviewed_at'>
  ) => {
    const newReq: CommunityRequestItem = {
      ...payload,
      id: `creq-${Date.now()}`,
      status: 'pending',
      created_at: new Date().toISOString()
    };

    updateData((prev) => ({
      ...prev,
      community_requests: [newReq, ...(prev.community_requests || [])]
    }));
  };

  const handleOpenRequestModal = (defaultCat: CommunityRequestCategory = 'blood') => {
    setRequestDefaultCategory(defaultCat);
    setIsRequestModalOpen(true);
  };

  // All posts helper
  const allNewsPosts = data.posts || data.news_posts || [];

  // Filtered News calculation
  const filteredNews = useMemo(() => {
    return allNewsPosts.filter((post) => {
      // Must be published
      if (post.status !== 'published') return false;

      // Category filter (NFC-normalized: Bengali য় is spelled two ways,
      // U+09DF or য + nukta, and both spellings must match the same filter)
      if (selectedCategory !== 'all') {
        if ((post.category || '').normalize('NFC') !== selectedCategory.normalize('NFC')) return false;
      }

      // Area Filter
      if (!isAreaMatch(post.location, areaFilter)) {
        return false;
      }

      // Search Query Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const titleBn = post.title_bn.toLowerCase();
        const titleEn = (post.title_en || '').toLowerCase();
        const excerptBn = post.excerpt_bn.toLowerCase();
        const locDist = (post.location.district || '').toLowerCase();
        const locUpa = (post.location.upazila || '').toLowerCase();

        return (
          titleBn.includes(q) ||
          titleEn.includes(q) ||
          excerptBn.includes(q) ||
          locDist.includes(q) ||
          locUpa.includes(q)
        );
      }

      return true;
    });
  }, [allNewsPosts, selectedCategory, areaFilter, searchQuery]);

  // Filtered Local Info calculation
  const filteredLocalInfo = useMemo(() => {
    const localInfoList = data.local_info || [];
    return localInfoList.filter((item) => {
      if (item.status !== 'published') return false;

      if (!isAreaMatch(item.location, areaFilter)) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title_bn.toLowerCase().includes(q) ||
          (item.title_en && item.title_en.toLowerCase().includes(q)) ||
          item.details_bn.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [data.local_info, areaFilter, searchQuery]);

  // Filtered Community Requests (for public portal)
  const filteredCommunityRequests = useMemo(() => {
    const list = data.community_requests || [];
    return list.filter((item) => {
      if (item.status !== 'approved') return false;
      if (!isAreaMatch(item.location, areaFilter)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.details.toLowerCase().includes(q) ||
          item.applicant_name.toLowerCase().includes(q) ||
          (item.blood_group && item.blood_group.toLowerCase().includes(q)) ||
          (item.service_type && item.service_type.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [data.community_requests, areaFilter, searchQuery]);

  const syncedCommunityFilter: CommunityRequestCategory | 'all' | undefined = useMemo(() => {
    if (selectedCategory === 'রক্তদাতা') return 'blood';
    if (selectedCategory === 'হারানো-পাওয়া') return 'lost_found';
    if (selectedCategory === 'ভাড়া বাসা/জমি/সার্ভিস') return 'house_rent';
    if (selectedCategory === 'পেইড প্রমোশন') return 'paid_promotion';
    return undefined;
  }, [selectedCategory]);

  // Featured News (curated or top views)
  const featuredPosts = useMemo(() => {
    return filteredNews.filter((p) => p.is_featured);
  }, [filteredNews]);

  // Popular news (sorted by views)
  const popularPosts = useMemo(() => {
    return [...allNewsPosts]
      .filter((p) => p.status === 'published')
      .sort((a, b) => b.views - a.views);
  }, [allNewsPosts]);

  // Total filtered count for Area Bar
  const totalFilteredCount = filteredNews.length + filteredLocalInfo.length;

  // Track page view increment
  const incrementViews = useCallback((post: NewsPost) => {
    updateData((prev) => {
      const currentList = prev.posts || prev.news_posts || [];
      const updated = currentList.map((p) =>
        p.id === post.id ? { ...p, views: p.views + 1 } : p
      );
      return {
        ...prev,
        posts: updated,
        news_posts: updated
      };
    });
    // updateData is stable in practice (setState-based); deps intentionally empty
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Article deep links: opening a story moves the URL to /news/<slug>
  // so it can be shared/indexed; back button returns to the list.
  const countedViewSlugs = useRef<Set<string>>(new Set());
  const allNewsPostsRef = useRef<NewsPost[]>([]);
  allNewsPostsRef.current = allNewsPosts;

  const openPost = useCallback(
    (post: NewsPost, push: boolean) => {
      setActiveNewsPost(post);
      const slug = post.slug || post.id;
      if (!countedViewSlugs.current.has(slug)) {
        countedViewSlugs.current.add(slug);
        incrementViews(post);
      }
      if (push && typeof window !== 'undefined') {
        const path = articlePath(post);
        if (window.location.pathname !== path) {
          window.history.pushState({ elakaNews: slug }, '', path);
        }
      }
    },
    [incrementViews]
  );

  const handleOpenNewsPost = (post: NewsPost) => openPost(post, true);

  const handleCloseNewsPost = useCallback(() => {
    setActiveNewsPost(null);
    if (typeof window === 'undefined') return;
    if (slugFromPathname(window.location.pathname)) {
      // We pushed this article onto history: back returns to the list.
      // A direct landing on the article has no marker: go home instead.
      if ((window.history.state as { elakaNews?: string } | null)?.elakaNews) {
        window.history.back();
      } else {
        window.history.pushState(null, '', '/');
      }
    }
  }, []);

  // Open the article named in the URL once its data has loaded
  // (local copy first, then Supabase), and follow back/forward.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const slug = slugFromPathname(window.location.pathname);
    if (!slug) return;
    if (activeNewsPost && (activeNewsPost.slug === slug || activeNewsPost.id === slug)) return;
    const post = allNewsPosts.find(
      (p) => p.status === 'published' && (p.slug === slug || p.id === slug)
    );
    if (post) openPost(post, false);
  }, [allNewsPosts, activeNewsPost, openPost]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const slug = slugFromPathname(window.location.pathname);
      if (!slug) {
        setActiveNewsPost(null);
        return;
      }
      const post = allNewsPostsRef.current.find(
        (p) => p.status === 'published' && (p.slug === slug || p.id === slug)
      );
      if (post) openPost(post, false);
      else setActiveNewsPost(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [openPost]);

  // Per-article title/meta/canonical/JSON-LD while a story is open.
  useEffect(() => {
    if (activeNewsPost) applyArticleSeo(activeNewsPost, lang);
    else resetSeo();
  }, [activeNewsPost, lang]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setActiveNewsPost(null);
    if (typeof window !== 'undefined') {
      const path = cat === 'all' ? '/' : `/?category=${encodeURIComponent(cat)}`;
      if (window.location.pathname + window.location.search !== path) {
        window.history.pushState(null, '', path);
      }
    }
  };

  const handleOpenLocalInfo = (item: LocalInfoItem) => {
    setActiveLocalInfo(item);
    updateData((prev) => ({
      ...prev,
      local_info: prev.local_info.map((i) =>
        i.id === item.id ? { ...i, views: i.views + 1 } : i
      )
    }));
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setAreaFilter({ division: '', district: '', upazila: '', union: '' });
    setActiveNewsPost(null);
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
  };

  // Dedicated admin address: visiting /admin shows only the admin
  // login/dashboard — a separate admin page, not a popup on the public site.
  const isAdminRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/admin';

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <AdminPanel
          data={data}
          onUpdateData={updateData}
          onClose={() => {
            window.location.href = '/';
          }}
          lang={lang}
          onLanguageChange={setLang}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen site-bg text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased selection:bg-sky-200 dark:selection:bg-sky-900 selection:text-sky-900 dark:selection:text-sky-100 transition-colors duration-200">
      {/* 1. Top Bar */}
      <TopBar
        lang={lang}
        theme={theme}
        onThemeToggle={handleToggleTheme}
        onLanguageChange={setLang}
        onOpenPage={(page) => setActiveExtraPage(page)}
        onOpenRequestPortal={() => handleOpenRequestModal('blood')}
        settings={data.settings}
      />

      {/* 2. Main Header with 728x90 Banner Slot & Search */}
      <Header
        lang={lang}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        ads={data.ads}
        onHomeClick={handleResetFilters}
        onOpenAdvertise={() => setActiveExtraPage('advertise')}
      />

      {/* 3. Sticky Category Navigation */}
      <CategoryNav
        lang={lang}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* 4. Area Selector Bar (Division -> District -> Upazila -> Union) */}
      <AreaSelectorBar
        lang={lang}
        filter={areaFilter}
        onFilterChange={setAreaFilter}
        totalFilteredCount={totalFilteredCount}
      />

      {/* 5. Breaking News Ticker Bar */}
      <BreakingTicker
        posts={allNewsPosts}
        lang={lang}
        onPostClick={handleOpenNewsPost}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Active Search / Category Notification */}
        {(selectedCategory !== 'all' || searchQuery) && (
          <div className="mb-4 p-3 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl flex items-center justify-between text-xs sm:text-sm">
            <span className="text-sky-950 dark:text-sky-200 font-semibold">
              {searchQuery ? `অনুসন্ধান: "${searchQuery}"` : `বিভাগ: ${selectedCategory}`}
              {' • '}
              <span className="text-slate-600 dark:text-slate-400 font-normal">
                {filteredNews.length} টি সংবাদ প্রদর্শিত হচ্ছে
              </span>
            </span>
            <button
              onClick={handleResetFilters}
              className="text-sky-700 dark:text-sky-400 font-bold hover:underline cursor-pointer"
            >
              সকল খবরের তালিকায় ফিরুন ✕
            </button>
          </div>
        )}

        {/* Featured News Section (Shown when on 'all' category and no search) */}
        {selectedCategory === 'all' && !searchQuery && featuredPosts.length > 0 && (
          <>
            <FeaturedNewsSection
              posts={featuredPosts}
              lang={lang}
              onPostClick={handleOpenNewsPost}
            />

            {/* Below Featured News Banner Slot */}
            {data.ads?.featured_bottom?.enabled && (
              <div className="my-5">
                <AdBanner
                  slot={data.ads.featured_bottom}
                  googleConfig={data.ads.google_adsense}
                  placementName={lang === 'bn' ? 'প্রধান খবরের নিচে ব্যানার' : 'Below Featured News Banner'}
                  size="billboard"
                  lang={lang}
                  onOpenAdvertise={() => setActiveExtraPage('advertise')}
                />
              </div>
            )}
          </>
        )}

        {/* Main Grid + Sidebar Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-start">
          {/* Main Column: Latest News Grid (8 cols) */}
          <div className="lg:col-span-8">
            <LatestNewsGrid
              posts={filteredNews}
              lang={lang}
              ads={data.ads}
              onPostClick={handleOpenNewsPost}
              onOpenAdvertise={() => setActiveExtraPage('advertise')}
              title={
                selectedCategory !== 'all'
                  ? `${selectedCategory} এর সংবাদ`
                  : lang === 'bn'
                  ? 'সাম্প্রতিক স্থানীয় ও জাতীয় সংবাদ'
                  : 'Latest Regional & National News'
              }
            />
          </div>

          {/* Sidebar Column: Popular stories, 300x250 Banner, Facebook Box (4 cols) */}
          <div className="lg:col-span-4">
            <Sidebar
              popularPosts={popularPosts}
              lang={lang}
              ads={data.ads}
              onPostClick={handleOpenNewsPost}
              onOpenPage={(page) => setActiveExtraPage(page)}
            />
          </div>
        </div>

        {/* Smartlink below the news list on category pages (চাকরি, সরকারি নোটিশ, শিক্ষা, …) */}
        {selectedCategory !== 'all' && (
          <SmartlinkButton smartlink={data.ads?.smartlink} lang={lang} className="my-6" />
        )}

        {/* Newspaper-style category sections (Prothom Alo / Daily Star style):
            one block per category with its own stories, only on the
            unfiltered homepage so category filtering stays clean. */}
        {selectedCategory === 'all' && !searchQuery && (
          <CategorySections
            posts={allNewsPosts}
            lang={lang}
            onPostClick={handleOpenNewsPost}
            onSelectCategory={(cat) => {
              handleSelectCategory(cat);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Homepage Middle / Between-Sections Ad Banner Slot */}
        {data.ads?.home_middle && data.ads.home_middle.enabled && (
          <div className="my-8">
            <AdBanner
              slot={data.ads.home_middle}
              googleConfig={data.ads.google_adsense}
              placementName={lang === 'bn' ? 'হোমপেজ মিডল ব্যানার' : 'Homepage Middle Banner'}
              size="billboard"
              lang={lang}
              onOpenAdvertise={() => setActiveExtraPage('advertise')}
            />
          </div>
        )}


        {/* Local Information Center Sponsor Banner Slot */}
        {data.ads?.local_info_top && data.ads.local_info_top.enabled && (
          <div className="my-5">
            <AdBanner
              slot={data.ads.local_info_top}
              googleConfig={data.ads.google_adsense}
              placementName={lang === 'bn' ? 'নাগরিক তথ্য সেবা ব্যানার' : 'Civic Service Sponsor Banner'}
              size="billboard"
              lang={lang}
              onOpenAdvertise={() => setActiveExtraPage('advertise')}
            />
          </div>
        )}

        {/* Local Information Center (The central civic hub requested by user) */}
        <LocalInfoCenter
          items={filteredLocalInfo}
          lang={lang}
          onItemClick={handleOpenLocalInfo}
        />

        {/* Community Service & Public Request Portal */}
        <CommunityRequestSection
          items={filteredCommunityRequests}
          lang={lang}
          activeCategoryFilter={syncedCommunityFilter}
          onOpenRequestModal={(cat) => handleOpenRequestModal(cat || 'blood')}
        />

        {/* Native Banner / Between Civic Hub & News Grid */}
        {data.ads?.native_banner?.enabled && (
          <div className="my-5">
            <AdBanner
              slot={{ ...data.ads.native_banner, ad_provider: data.ads.native_banner.ad_provider || 'adsterra' }}
              googleConfig={data.ads.google_adsense}
              placementName={lang === 'bn' ? 'নেটিভ অ্যাড ব্যানার' : 'Native Banner'}
              size="fluid"
              lang={lang}
              onOpenAdvertise={() => setActiveExtraPage('advertise')}
            />
          </div>
        )}

        {/* Local Business Directory Showcase */}
        <BusinessDirectorySection
          businesses={data.businesses}
          lang={lang}
          onOpenPage={(page) => setActiveExtraPage(page)}
        />

        {/* Footer Top Banner Slot */}
        {data.ads?.footer_banner && data.ads.footer_banner.enabled && (
          <div className="mt-10 mb-4">
            <AdBanner
              slot={data.ads.footer_banner}
              googleConfig={data.ads.google_adsense}
              placementName={lang === 'bn' ? 'ফুটার টপ ব্যানার' : 'Footer Banner'}
              size="billboard"
              lang={lang}
              onOpenAdvertise={() => setActiveExtraPage('advertise')}
            />
          </div>
        )}
      </main>

      {/* 6. Footer */}
      <Footer
        lang={lang}
        onOpenPage={(pageId) => setActiveExtraPage(pageId)}
        onSelectCategory={(cat) => {
          handleSelectCategory(cat);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        settings={data.settings}
      />

      {/* 7. MODALS */}
      {/* A: News Detail Modal */}
      {activeNewsPost && (
        <NewsDetailModal
          post={activeNewsPost}
          allPosts={allNewsPosts}
          comments={data.comments}
          lang={lang}
          ads={data.ads}
          onClose={handleCloseNewsPost}
          onSelectRelated={(p) => handleOpenNewsPost(p)}
          onAddComment={handleAddComment}
          onOpenAdvertise={() => {
            setActiveNewsPost(null);
            if (typeof window !== 'undefined' && slugFromPathname(window.location.pathname)) {
              window.history.pushState(null, '', '/');
            }
            setActiveExtraPage('advertise');
          }}
        />
      )}

      {/* B: Local Info Detail Modal */}
      {activeLocalInfo && (
        <LocalInfoDetailModal
          item={activeLocalInfo}
          lang={lang}
          onClose={() => setActiveLocalInfo(null)}
        />
      )}

      {/* C: Extra Static Pages Modal (About, Contact, Advertise, Privacy, etc.) */}
      {activeExtraPage && (
        <ExtraPagesModal
          pageId={activeExtraPage}
          lang={lang}
          onClose={() => setActiveExtraPage(null)}
          settings={data.settings}
          onSubmitAdProposal={handleAddAdProposal}
        />
      )}

      {/* E: Community Request Submission Modal */}
      <CommunityRequestModal
        isOpen={isRequestModalOpen}
        initialCategory={requestDefaultCategory}
        lang={lang}
        onClose={() => setIsRequestModalOpen(false)}
        onSubmitRequest={handleAddCommunityRequest}
      />

      {/* F: Portal Sidebars (Left/Right), Bottom Slide-Up Ad, Popunder & Social Bar */}
      <FloatingAdsLayer
        ads={data.ads}
        lang={lang}
        onOpenAdvertise={() => setActiveExtraPage('advertise')}
      />
    </div>
  );
}
