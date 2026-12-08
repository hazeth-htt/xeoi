import { Bot, HelpCircle, Menu, Moon, Search, Sun } from 'lucide-react';
import { PageRoute } from '../data/mvpData';

interface TopbarProps {
  currentRoute: PageRoute;
  theme: 'light' | 'dark';
  onNavigateHome: () => void;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenAssistant: () => void;
  onToggleTheme: () => void;
  onOpenInfo: () => void;
}

function getRouteLabel(route: PageRoute): string {
  switch (route.view) {
    case 'home':
      return 'Trang chủ';
    case 'knowledge':
      return 'Thư viện kiến thức';
    case 'guide':
      return 'Thư viện · Hướng dẫn kiểm tra';
    case 'symptom':
      return 'Thư viện · Tình huống liên quan';
    case 'community':
      return 'Cộng đồng sinh viên';
    case 'assistant':
      return 'Trợ lý AI Xe Ơi';
    case 'incidents':
      return 'Sự cố của tôi';
    case 'saved':
      return 'Nội dung đã lưu';
    case 'profile':
      return 'Trang cá nhân';
  }
}

export function Topbar({
  currentRoute,
  theme,
  onNavigateHome,
  onOpenMobileMenu,
  onOpenSearch,
  onOpenAssistant,
  onToggleTheme,
  onOpenInfo,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Mở menu điều hướng"
        >
          <Menu size={18} />
        </button>

        <button
          type="button"
          className="mobile-brand-chip"
          onClick={onNavigateHome}
          aria-label="Về trang chủ Xe Ơi"
        >
          xeơi<span className="dot" />
        </button>

        <span className="topbar-page-title">{getRouteLabel(currentRoute)}</span>
      </div>

      <button
        type="button"
        className="topbar-search-btn"
        onClick={onOpenSearch}
        aria-label="Tìm triệu chứng hoặc hướng dẫn"
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', minWidth: 0, flex: 1 }}>
          <Search size={15} style={{ flexShrink: 0 }} />
          <span
            className="topbar-hide-sm"
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            Tìm triệu chứng, hướng dẫn
          </span>
          <span className="topbar-show-sm">Tìm</span>
        </span>
        <span className="kbd-chip">⌘K</span>
      </button>

      <div className="topbar-right">
        <button
          type="button"
          className="toolbtn is-accent"
          onClick={onOpenAssistant}
          aria-label="Hỏi Trợ lý AI Xe Ơi"
        >
          <Bot size={14} />
          <span>HỎI AI</span>
        </button>

        <button
          type="button"
          className="iconbtn"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Chuyển sang chế độ giấy tối' : 'Chuyển sang chế độ giấy sáng'}
          title={theme === 'light' ? 'Chế độ giấy tối' : 'Chế độ giấy sáng'}
        >
          {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        <button
          type="button"
          className="iconbtn topbar-hide-sm"
          onClick={onOpenInfo}
          aria-label="Thông tin bản trải nghiệm"
          title="Thông tin bản trải nghiệm"
        >
          <HelpCircle size={15} />
        </button>
      </div>
    </header>
  );
}
