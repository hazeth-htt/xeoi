import {
  Bookmark,
  BookOpen,
  Bot,
  LayoutDashboard,
  NotebookPen,
  Sparkles,
  User,
  UsersRound,
  Wrench,
  X,
} from 'lucide-react';
import { PageRoute, RiderProfile } from '../data/mvpData';

interface SidebarProps {
  currentRoute: PageRoute;
  mobileOpen: boolean;
  savedCount: number;
  incidentCount: number;
  profile: RiderProfile;
  onNavigate: (route: PageRoute) => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  currentRoute,
  mobileOpen,
  savedCount,
  incidentCount,
  profile,
  onNavigate,
  onCloseMobile,
}: SidebarProps) {
  const isKnowledgeActive =
    currentRoute.view === 'knowledge' ||
    currentRoute.view === 'guide' ||
    currentRoute.view === 'symptom';

  const initials = profile.signedIn
    ? profile.name
        .split(' ')
        .map((w) => w[0])
        .slice(-2)
        .join('')
        .toUpperCase()
    : 'BM';

  const go = (route: PageRoute) => {
    onNavigate(route);
    onCloseMobile();
  };

  return (
    <>
      <div
        className={`mobile-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside className={`sidebar ${mobileOpen ? 'is-mobile-open' : ''}`} aria-label="Điều hướng chính">
        <div className="sidebar-head">
          <button type="button" className="brand-link" onClick={() => go({ view: 'home' })}>
            <span className="brand-mark-circle">
              <Wrench size={17} />
            </span>
            <span>
              <span className="brand-wordmark">
                xeơi<span className="dot" />
              </span>
              <span className="brand-sub">HIỂU XE, AN TÂM ĐI</span>
            </span>
          </button>
          <button
            type="button"
            className="iconbtn sidebar-close-btn"
            onClick={onCloseMobile}
            aria-label="Đóng menu"
          >
            <X size={16} />
          </button>
        </div>

        <div className="sidebar-scroll">
          <div className="sidebar-eyebrow">Đồng hành cùng bạn</div>

          <button
            type="button"
            className={`nav-item ${currentRoute.view === 'home' ? 'is-active' : ''}`}
            onClick={() => go({ view: 'home' })}
          >
            <LayoutDashboard size={17} />
            <span>Trang chủ</span>
          </button>

          <button
            type="button"
            className={`nav-item ${isKnowledgeActive ? 'is-active' : ''}`}
            onClick={() => go({ view: 'knowledge' })}
          >
            <BookOpen size={17} />
            <span>Thư viện kiến thức</span>
          </button>

          <button
            type="button"
            className={`nav-item ${currentRoute.view === 'community' ? 'is-active' : ''}`}
            onClick={() => go({ view: 'community' })}
          >
            <UsersRound size={17} />
            <span>Cộng đồng</span>
          </button>

          <button
            type="button"
            className={`nav-item ${currentRoute.view === 'assistant' ? 'is-active' : ''}`}
            onClick={() => go({ view: 'assistant' })}
          >
            <Bot size={17} />
            <span>Trợ lý AI</span>
          </button>

          <div className="sidebar-divider" />

          <button
            type="button"
            className={`nav-item ${currentRoute.view === 'incidents' ? 'is-active' : ''}`}
            onClick={() => go({ view: 'incidents' })}
          >
            <NotebookPen size={17} />
            <span>Sự cố của tôi</span>
            {incidentCount > 0 && <span className="nav-count-badge">{incidentCount}</span>}
          </button>

          <button
            type="button"
            className={`nav-item ${currentRoute.view === 'saved' ? 'is-active' : ''}`}
            onClick={() => go({ view: 'saved' })}
          >
            <Bookmark size={17} />
            <span>Nội dung đã lưu</span>
            {savedCount > 0 && <span className="nav-count-badge">{savedCount}</span>}
          </button>

          <button
            type="button"
            className={`nav-item ${currentRoute.view === 'profile' ? 'is-active' : ''}`}
            onClick={() => go({ view: 'profile' })}
          >
            <User size={17} />
            <span>Trang cá nhân</span>
          </button>

          <div className="sidebar-note">
            <span className="sidebar-note-tag">
              <Sparkles size={11} />
              <span>GÓC NHẮC NHỞ</span>
            </span>
            <h4>Đi một chặng đường, hiểu xe thêm một chút.</h4>
            <p>Kiến thức nhỏ, tự tin lớn. Bắt đầu từ quan sát an toàn.</p>
          </div>
        </div>

        <div className="sidebar-footer">
          <button type="button" className="profile-chip-btn" onClick={() => go({ view: 'profile' })}>
            <div className="avatar-circle">{initials}</div>
            <div className="profile-meta">
              <div className="profile-name">{profile.name}</div>
              <div className="profile-sub">
                {profile.signedIn ? profile.bikeModel : 'Bản trải nghiệm · Lưu cục bộ'}
              </div>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
