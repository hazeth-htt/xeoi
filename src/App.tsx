import { CheckCircle2, WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ClipboardFallbackModal,
  ExperienceInfoModal,
  SearchPaletteModal,
} from './components/SearchAndInfoModals';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import {
  CommunityPost,
  DEFAULT_PROFILE,
  GUIDES,
  IncidentEntry,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_INCIDENTS,
  PageRoute,
  RiderProfile,
  SYMPTOMS,
} from './data/mvpData';
import {
  AssistantView,
  CommunityView,
  IncidentsView,
  ProfileView,
  SavedView,
} from './pages/CommunityAndToolsViews';
import {
  GuideDetailView,
  HomeView,
  KnowledgeView,
  NotFoundState,
  SymptomDetailView,
} from './pages/GuideAndKnowledgeViews';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface ToastState {
  message: string;
  undoLabel?: string;
  onUndo?: () => void;
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    readStorage<'light' | 'dark'>('xeoi_mvp_theme', 'light'),
  );
  const [route, setRoute] = useState<PageRoute>({ view: 'guide', guideId: 'g01-engine' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  const [checkedMap, setCheckedMap] = useState<Record<string, Record<string, boolean>>>(() =>
    readStorage('xeoi_mvp_checked', {}),
  );
  const [notesMap, setNotesMap] = useState<Record<string, Record<string, string>>>(() =>
    readStorage('xeoi_mvp_notes', {}),
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage('xeoi_mvp_saved', []),
  );
  const [posts, setPosts] = useState<CommunityPost[]>(() =>
    readStorage('xeoi_mvp_posts', INITIAL_COMMUNITY_POSTS),
  );
  const [likedPostIds, setLikedPostIds] = useState<string[]>(() =>
    readStorage('xeoi_mvp_liked_posts', []),
  );
  const [incidents, setIncidents] = useState<IncidentEntry[]>(() =>
    readStorage('xeoi_mvp_incidents', INITIAL_INCIDENTS),
  );
  const [profile, setProfile] = useState<RiderProfile>(() =>
    readStorage('xeoi_mvp_profile', DEFAULT_PROFILE),
  );

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [infoOpen, setInfoOpen] = useState(false);
  const [clipboardFallbackText, setClipboardFallbackText] = useState<string | null>(null);
  const [aiPrompt, setAiPrompt] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('xeoi_mvp_theme', JSON.stringify(theme));
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem('xeoi_mvp_checked', JSON.stringify(checkedMap));
      window.localStorage.setItem('xeoi_mvp_notes', JSON.stringify(notesMap));
      window.localStorage.setItem('xeoi_mvp_saved', JSON.stringify(savedIds));
      window.localStorage.setItem('xeoi_mvp_posts', JSON.stringify(posts));
      window.localStorage.setItem('xeoi_mvp_liked_posts', JSON.stringify(likedPostIds));
      window.localStorage.setItem('xeoi_mvp_incidents', JSON.stringify(incidents));
      window.localStorage.setItem('xeoi_mvp_profile', JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [checkedMap, notesMap, savedIds, posts, likedPostIds, incidents, profile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setInfoOpen(false);
        setMobileMenuOpen(false);
        setClipboardFallbackText(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = (msg: string, undoAction?: { label: string; handler: () => void }) => {
    const next: ToastState = {
      message: msg,
      undoLabel: undoAction?.label,
      onUndo: undoAction?.handler,
    };
    setToast(next);
    window.setTimeout(() => {
      setToast((curr) => (curr === next ? null : curr));
    }, undoAction ? 5000 : 2800);
  };

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Đã bỏ lưu nội dung' : 'Đã lưu vào Nội dung đã lưu');
      return next;
    });
  };

  const toggleStep = (guideId: string, stepId: string) => {
    setCheckedMap((prev) => ({
      ...prev,
      [guideId]: {
        ...(prev[guideId] || {}),
        [stepId]: !prev[guideId]?.[stepId],
      },
    }));
  };

  const resetGuideSteps = (guideId: string) => {
    const previousSnapshot = checkedMap[guideId] || {};
    setCheckedMap((prev) => ({ ...prev, [guideId]: {} }));
    showToast('Đã đặt lại tiến độ quan sát', {
      label: 'Hoàn tác',
      handler: () => {
        setCheckedMap((prev) => ({ ...prev, [guideId]: previousSnapshot }));
        setToast(null);
      },
    });
  };

  const changeStepNote = (guideId: string, stepId: string, text: string) => {
    setNotesMap((prev) => ({
      ...prev,
      [guideId]: {
        ...(prev[guideId] || {}),
        [stepId]: text,
      },
    }));
  };

  const handleSaveGuideToIncidents = (guideTitle: string, summary: string) => {
    const newEntry: IncidentEntry = {
      id: `inc-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      title: `Ghi nhận từ ${guideTitle}`,
      bike: profile.bikeModel,
      symptomTag: 'Quan sát an toàn',
      notes: summary,
      status: 'tracking',
    };
    setIncidents((prev) => [newEntry, ...prev]);
    showToast('Đã lưu vào nhật ký Sự cố của tôi');
  };

  const handleAddCommunityPost = (
    title: string,
    category: string,
    bike: string,
    content: string,
  ) => {
    const initials = profile.name
      .split(' ')
      .map((w) => w[0])
      .slice(-2)
      .join('')
      .toUpperCase();
    const created: CommunityPost = {
      id: `post-${Date.now()}`,
      author: profile.name,
      avatar: initials || 'BM',
      bike,
      category,
      createdAt: 'Vừa xong',
      title,
      content,
      likes: 0,
      comments: [],
    };
    setPosts((prev) => [created, ...prev]);
    showToast('Đã đăng chia sẻ lên Cộng đồng');
  };

  const handleAddComment = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  author: profile.name,
                  text,
                  time: 'Vừa xong',
                },
              ],
            }
          : p,
      ),
    );
    showToast('Đã thêm bình luận');
  };

  const handleResetAllDemoData = () => {
    setCheckedMap({});
    setNotesMap({});
    setSavedIds([]);
    setPosts(INITIAL_COMMUNITY_POSTS);
    setLikedPostIds([]);
    setIncidents(INITIAL_INCIDENTS);
    setProfile(DEFAULT_PROFILE);
    showToast('Đã khôi phục toàn bộ dữ liệu mẫu ban đầu');
  };

  const g01CheckedCount = Object.values(checkedMap['g01-engine'] || {}).filter(Boolean).length;
  const g01ProgressLabel = `${g01CheckedCount}/${GUIDES[0].steps.length} bước`;

  const matchedGuide =
    route.view === 'guide' ? GUIDES.find((g) => g.id === route.guideId) : undefined;
  const matchedSymptom =
    route.view === 'symptom' ? SYMPTOMS.find((s) => s.id === route.symptomId) : undefined;

  return (
    <div className="app-shell">
      <Sidebar
        currentRoute={route}
        mobileOpen={mobileMenuOpen}
        savedCount={savedIds.length}
        incidentCount={incidents.filter((i) => i.status === 'tracking').length}
        profile={profile}
        onNavigate={navigate}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="app-body">
        <Topbar
          currentRoute={route}
          theme={theme}
          onNavigateHome={() => navigate({ view: 'home' })}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenAssistant={() => {
            setAiPrompt(undefined);
            navigate({ view: 'assistant' });
          }}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onOpenInfo={() => setInfoOpen(true)}
        />

        {!isOnline && (
          <div className="offline-banner" role="status">
            <WifiOff size={14} />
            <span>Đang ngoại tuyến — Hướng dẫn và ghi chú vẫn dùng bình thường; liên kết ngoài tạm ngưng.</span>
          </div>
        )}

        <main className="workspace-main">
          {route.view === 'home' && (
            <HomeView
              savedIds={savedIds}
              incidents={incidents}
              checkedMap={checkedMap}
              onNavigate={navigate}
            />
          )}

          {route.view === 'knowledge' && (
            <KnowledgeView savedIds={savedIds} onNavigate={navigate} />
          )}

          {route.view === 'guide' &&
            (matchedGuide ? (
              <GuideDetailView
                guide={matchedGuide}
                bikeModel={profile.bikeModel}
                checkedSteps={checkedMap[matchedGuide.id] || {}}
                stepNotes={notesMap[matchedGuide.id] || {}}
                isSaved={savedIds.includes(matchedGuide.id)}
                onToggleStep={(stepId) => toggleStep(matchedGuide.id, stepId)}
                onResetSteps={() => resetGuideSteps(matchedGuide.id)}
                onChangeNote={(stepId, text) => changeStepNote(matchedGuide.id, stepId, text)}
                onToggleSave={() => toggleSave(matchedGuide.id)}
                onSaveToIncidents={(summary) =>
                  handleSaveGuideToIncidents(matchedGuide.title, summary)
                }
                onNavigate={navigate}
                onAskAiWithContext={(prompt) => {
                  setAiPrompt(prompt);
                  navigate({ view: 'assistant' });
                }}
                onShowToast={(msg) => showToast(msg)}
                onClipboardFallback={(text) => setClipboardFallbackText(text)}
              />
            ) : (
              <NotFoundState onBackToLibrary={() => navigate({ view: 'knowledge' })} />
            ))}

          {route.view === 'symptom' &&
            (matchedSymptom ? (
              <SymptomDetailView
                symptom={matchedSymptom}
                isSaved={savedIds.includes(matchedSymptom.id)}
                onToggleSave={() => toggleSave(matchedSymptom.id)}
                onNavigate={navigate}
                onAskAi={(prompt) => {
                  setAiPrompt(prompt);
                  navigate({ view: 'assistant' });
                }}
              />
            ) : (
              <NotFoundState onBackToLibrary={() => navigate({ view: 'knowledge' })} />
            ))}

          {route.view === 'community' && (
            <CommunityView
              posts={posts}
              likedIds={likedPostIds}
              savedIds={savedIds}
              profile={profile}
              onToggleLike={(id) =>
                setLikedPostIds((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
                )
              }
              onToggleSave={toggleSave}
              onAddPost={handleAddCommunityPost}
              onAddComment={handleAddComment}
            />
          )}

          {route.view === 'assistant' && (
            <AssistantView
              initialPrompt={aiPrompt}
              isOnline={isOnline}
              progressLabel={g01ProgressLabel}
            />
          )}

          {route.view === 'incidents' && (
            <IncidentsView
              incidents={incidents}
              defaultBike={profile.bikeModel}
              onAddIncident={(entry) => {
                setIncidents((prev) => [{ ...entry, id: `inc-${Date.now()}` }, ...prev]);
                showToast('Đã thêm sự cố vào nhật ký');
              }}
              onToggleStatus={(id) => {
                setIncidents((prev) =>
                  prev.map((item) =>
                    item.id === id
                      ? { ...item, status: item.status === 'resolved' ? 'tracking' : 'resolved' }
                      : item,
                  ),
                );
              }}
              onDeleteIncident={(id) => {
                setIncidents((prev) => prev.filter((item) => item.id !== id));
                showToast('Đã xóa ghi nhận sự cố');
              }}
            />
          )}

          {route.view === 'saved' && (
            <SavedView
              savedIds={savedIds}
              posts={posts}
              onToggleSave={toggleSave}
              onNavigate={navigate}
            />
          )}

          {route.view === 'profile' && (
            <ProfileView
              profile={profile}
              savedCount={savedIds.length}
              incidentCount={incidents.length}
              onUpdateProfile={(next) => {
                setProfile(next);
                showToast('Đã lưu hồ sơ cá nhân');
              }}
              onResetAllData={handleResetAllDemoData}
            />
          )}

          <footer className="editorial-colophon">
            <div>
              <strong>xeơi.</strong> · Một chút kiến thức, nhiều hơn an tâm.
            </div>
            <div style={{ fontStyle: 'italic' }}>Nội dung tham khảo · Cùng học, cùng chia sẻ</div>
          </footer>
        </main>
      </div>

      <ExperienceInfoModal
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        onOpenProfile={() => navigate({ view: 'profile' })}
      />

      <SearchPaletteModal
        open={searchOpen}
        query={searchQuery}
        posts={posts}
        onQueryChange={setSearchQuery}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      <ClipboardFallbackModal
        text={clipboardFallbackText}
        onClose={() => setClipboardFallbackText(null)}
      />

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          <CheckCircle2 size={14} />
          <span>{toast.message}</span>
          {toast.undoLabel && toast.onUndo && (
            <button type="button" className="toast-undo-btn" onClick={toast.onUndo}>
              {toast.undoLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
