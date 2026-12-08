import { ArrowUpRight, Search, X } from 'lucide-react';
import { useMemo } from 'react';
import { CommunityPost, GUIDES, PageRoute, SYMPTOMS } from '../data/mvpData';

interface InfoModalProps {
  open: boolean;
  onClose: () => void;
  onOpenProfile: () => void;
}

export function ExperienceInfoModal({ open, onClose, onOpenProfile }: InfoModalProps) {
  if (!open) return null;

  return (
    <div
      className="modal-scrim"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div className="modal-paper" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top">
          <h2 id="info-modal-title">Chào bạn đến với Xe Ơi</h2>
          <button type="button" className="iconbtn" onClick={onClose} aria-label="Đóng hộp thoại">
            <X size={16} />
          </button>
        </div>
        <div className="modal-copy">
          <p style={{ margin: 0 }}>
            Đây là bản trải nghiệm hoạt động cục bộ trên trình duyệt (không cần kết nối máy chủ), giúp bạn tra cứu cách quan sát xe máy an toàn và lưu nhật ký sự cố.
          </p>
          <p style={{ margin: 0 }}>
            Tiến độ, ghi chú, bài viết và mục đã lưu được lưu trực tiếp trên thiết bị của bạn.
          </p>
          <p style={{ margin: 0 }}>
            Nội dung hướng dẫn tập trung vào quan sát bên ngoài an toàn và chuẩn bị câu hỏi cho thợ, tuyệt đối không hướng dẫn tự tháo sửa máy.
          </p>
        </div>
        <button
          type="button"
          className="modal-primary-btn"
          onClick={() => {
            onClose();
            onOpenProfile();
          }}
        >
          <span>Mở Trang cá nhân &amp; Hồ sơ xe</span>
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}

interface SearchPaletteProps {
  open: boolean;
  query: string;
  posts: CommunityPost[];
  onQueryChange: (val: string) => void;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function SearchPaletteModal({
  open,
  query,
  posts,
  onQueryChange,
  onClose,
  onNavigate,
}: SearchPaletteProps) {
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allItems: { id: string; type: string; title: string; desc: string; route: PageRoute }[] = [
      ...GUIDES.map((g) => ({
        id: g.id,
        type: `Hướng dẫn · ${g.topicLabel}`,
        title: g.title,
        desc: g.subtitle,
        route: { view: 'guide', guideId: g.id } as PageRoute,
      })),
      ...SYMPTOMS.map((s) => ({
        id: s.id,
        type: `Tình huống · ${s.topicLabel}`,
        title: s.title,
        desc: s.shortDesc,
        route: { view: 'symptom', symptomId: s.id } as PageRoute,
      })),
      ...posts.map((p) => ({
        id: p.id,
        type: `Cộng đồng · ${p.category}`,
        title: p.title,
        desc: `${p.author} (${p.bike})`,
        route: { view: 'community' } as PageRoute,
      })),
    ];

    if (!q) return allItems.slice(0, 6);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q),
    );
  }, [query, posts]);

  if (!open) return null;

  return (
    <div className="modal-scrim" onClick={onClose} role="dialog" aria-modal="true" aria-label="Tìm kiếm nội dung">
      <div className="modal-paper" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-top" style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
            <Search size={16} color="var(--forest)" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Tìm hướng dẫn, triệu chứng, bài viết..."
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '15px',
                color: 'var(--ink)',
              }}
            />
          </div>
          <button type="button" className="iconbtn" onClick={onClose} aria-label="Đóng tìm kiếm">
            <X size={16} />
          </button>
        </div>

        <div className="search-list">
          {results.length === 0 ? (
            <div style={{ padding: '18px', textAlign: 'center', color: 'var(--ink-faint)', fontStyle: 'italic' }}>
              Không tìm thấy nội dung phù hợp với “{query}”.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                className="search-item"
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--forest)', fontWeight: 600 }}>
                    {item.type}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 500,
                      fontSize: '15.5px',
                      color: 'var(--ink)',
                      marginTop: '2px',
                    }}
                  >
                    {item.title}
                  </div>
                  <div style={{ fontSize: '13.5px', color: 'var(--ink-soft)', marginTop: '2px' }}>{item.desc}</div>
                </div>
                <ArrowUpRight size={15} color="var(--ink-faint)" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface ClipboardFallbackProps {
  text: string | null;
  onClose: () => void;
}

export function ClipboardFallbackModal({ text, onClose }: ClipboardFallbackProps) {
  if (!text) return null;

  return (
    <div
      className="modal-scrim"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="copy-fallback-title"
    >
      <div className="modal-paper" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top">
          <h2 id="copy-fallback-title">Sao chép ghi nhận thủ công</h2>
          <button type="button" className="iconbtn" onClick={onClose} aria-label="Đóng hộp thoại sao chép">
            <X size={16} />
          </button>
        </div>
        <p style={{ margin: '0 0 10px', fontSize: '14.5px', color: 'var(--ink-soft)' }}>
          Trình duyệt chưa cấp quyền tự động sao chép. Bạn hãy chọn và sao chép nội dung bên dưới để gửi cho thợ:
        </p>
        <textarea
          className="paper-textarea"
          rows={6}
          readOnly
          value={text}
          onFocus={(e) => e.currentTarget.select()}
        />
        <button type="button" className="modal-primary-btn" onClick={onClose}>
          Đóng
        </button>
      </div>
    </div>
  );
}
