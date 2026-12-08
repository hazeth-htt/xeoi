import {
  Bookmark,
  Bot,
  CheckCircle2,
  MessageSquare,
  NotebookPen,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  ThumbsUp,
  Trash2,
  User,
  UsersRound,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  CommunityPost,
  GUIDES,
  IncidentEntry,
  PageRoute,
  RiderProfile,
  SYMPTOMS,
} from '../data/mvpData';

interface CommunityViewProps {
  posts: CommunityPost[];
  likedIds: string[];
  savedIds: string[];
  profile: RiderProfile;
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onAddPost: (title: string, category: string, bike: string, content: string) => void;
  onAddComment: (postId: string, text: string) => void;
}

export function CommunityView({
  posts,
  likedIds,
  savedIds,
  profile,
  onToggleLike,
  onToggleSave,
  onAddPost,
  onAddComment,
}: CommunityViewProps) {
  const [category, setCategory] = useState('Tất cả');
  const [composerOpen, setComposerOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Ắc quy & Đề');
  const [newBike, setNewBike] = useState(profile.bikeModel);
  const [newContent, setNewContent] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const categories = ['Tất cả', 'Ắc quy & Đề', 'Kinh nghiệm đi mưa', 'Bảo dưỡng định kỳ'];
  const visiblePosts =
    category === 'Tất cả' ? posts : posts.filter((p) => p.category === category);

  const handleSubmitPost = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    onAddPost(newTitle.trim(), newCategory, newBike.trim() || 'Xe máy cá nhân', newContent.trim());
    setNewTitle('');
    setNewContent('');
    setComposerOpen(false);
  };

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-kicker-row">
          <span className="sheet-kicker">
            <UsersRound size={13} />
            <span>CỘNG ĐỒNG SINH VIÊN</span>
          </span>
          <button type="button" className="ww-cta" onClick={() => setComposerOpen(true)}>
            <Plus size={14} />
            <span>Chia sẻ kinh nghiệm</span>
          </button>
        </div>
        <h1 className="pagetitle">Kinh nghiệm thực tế trên đường đi học</h1>
        <p className="pagesubtitle">
          Cùng chia sẻ những bài học nhỏ về cách nhận biết sự cố sớm và kinh nghiệm đi tiệm uy tín.
        </p>

        <div className="filter-row" style={{ marginTop: '14px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${category === cat ? 'is-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {visiblePosts.map((post) => {
        const liked = likedIds.includes(post.id);
        const saved = savedIds.includes(post.id);
        return (
          <article key={post.id} className="paper-card" style={{ padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="avatar-circle">{post.avatar}</div>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '15px' }}>{post.author}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--ink-faint)' }}>
                    {post.bike} · {post.createdAt}
                  </div>
                </div>
              </div>
              <span className="splitbadge">{post.category}</span>
            </div>

            <h2 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: '18.5px', fontWeight: 500 }}>
              {post.title}
            </h2>
            <p style={{ margin: '0 0 14px', color: 'var(--ink-soft)', fontSize: '15px', lineHeight: 1.62 }}>
              {post.content}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '12px', borderTop: '1px solid var(--line)' }}>
              <button
                type="button"
                className="ghostbtn"
                style={liked ? { borderColor: 'var(--forest)', color: 'var(--forest)', background: 'var(--lime-soft)' } : undefined}
                onClick={() => onToggleLike(post.id)}
              >
                <ThumbsUp size={13} />
                <span>Hữu ích ({post.likes + (liked ? 1 : 0)})</span>
              </button>

              <button
                type="button"
                className="ghostbtn"
                style={saved ? { borderColor: 'var(--lime)', color: 'var(--lime-ink)', background: 'var(--lime)' } : undefined}
                onClick={() => onToggleSave(post.id)}
              >
                <Bookmark size={13} fill={saved ? 'currentColor' : 'none'} />
                <span>{saved ? 'Đã lưu' : 'Lưu bài'}</span>
              </button>

              <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-faint)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <MessageSquare size={12} />
                <span>{post.comments.length} bình luận</span>
              </span>
            </div>

            {post.comments.length > 0 && (
              <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {post.comments.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--line)',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      fontSize: '14px',
                    }}
                  >
                    <strong style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>{c.author}</strong>{' '}
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--ink-faint)' }}>
                      · {c.time}
                    </span>
                    <div style={{ color: 'var(--ink-soft)', marginTop: '2px' }}>{c.text}</div>
                  </div>
                ))}
              </div>
            )}

            <form
              style={{ marginTop: '10px', display: 'flex', gap: '8px' }}
              onSubmit={(e) => {
                e.preventDefault();
                const txt = commentDrafts[post.id]?.trim();
                if (!txt) return;
                onAddComment(post.id, txt);
                setCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
              }}
            >
              <input
                type="text"
                className="paper-input"
                value={commentDrafts[post.id] || ''}
                onChange={(e) =>
                  setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                }
                placeholder="Viết bình luận chia sẻ thêm..."
              />
              <button type="submit" className="ghostbtn" style={{ minHeight: '44px' }}>
                Gửi
              </button>
            </form>
          </article>
        );
      })}

      {composerOpen && (
        <div className="modal-scrim" onClick={() => setComposerOpen(false)}>
          <div className="modal-paper" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <h2>Chia sẻ kinh nghiệm mới</h2>
              <button type="button" className="iconbtn" onClick={() => setComposerOpen(false)} aria-label="Đóng">
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmitPost} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label className="field-label">Tiêu đề ngắn gọn</label>
                <input
                  type="text"
                  className="paper-input"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ví dụ: Kinh nghiệm xử lý khi xe bị ngập nhẹ..."
                />
              </div>
              <div className="two-col-grid">
                <div>
                  <label className="field-label">Chủ đề</label>
                  <select
                    className="paper-select"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                  >
                    <option value="Ắc quy & Đề">Ắc quy &amp; Đề</option>
                    <option value="Kinh nghiệm đi mưa">Kinh nghiệm đi mưa</option>
                    <option value="Bảo dưỡng định kỳ">Bảo dưỡng định kỳ</option>
                  </select>
                </div>
                <div>
                  <label className="field-label">Mẫu xe của bạn</label>
                  <input
                    type="text"
                    className="paper-input"
                    value={newBike}
                    onChange={(e) => setNewBike(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="field-label">Nội dung bài học</label>
                <textarea
                  className="paper-textarea"
                  rows={4}
                  required
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Kể lại triệu chứng bạn gặp và cách xử lý an toàn..."
                />
              </div>
              <button type="submit" className="modal-primary-btn" style={{ marginTop: '4px' }}>
                Đăng lên cộng đồng
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

interface AiMsg {
  role: 'assistant' | 'user';
  text: string;
}

interface AssistantViewProps {
  initialPrompt?: string;
  isOnline: boolean;
  progressLabel: string;
}

function createAiReply(input: string, progressLabel: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('mùi xăng') || lower.includes('khói') || lower.includes('tiếng kim loại')) {
    return 'CẢNH BÁO AN TOÀN: Nếu ngửi thấy mùi xăng nồng, thấy khói hoặc nghe tiếng kim loại lạ, hãy TẮT KHÓA ĐIỆN NGAY, đưa xe ra nơi thông thoáng và không thử đề lại. Nhờ thợ chuyên môn kiểm tra trực tiếp.';
  }
  if (lower.includes('tiếng tạch') || lower.includes('đèn mờ') || lower.includes('ắc quy')) {
    return 'Tiếng rơ-le kêu "tạch tạch" kèm đèn đồng hồ yếu thường liên quan đến bình ắc quy yếu hoặc đầu cọc bình bị lỏng. Bạn nên ngừng bấm đề liên tục để tránh kiệt bình và báo đúng hiện tượng này cho thợ.';
  }
  if (lower.includes('chân chống') || lower.includes('phanh')) {
    return 'Nhiều mẫu xe tay ga có công tắc ngắt máy ở chân chống nghiêng và yêu cầu bóp chặt tay phanh khi đề. Bạn hãy đối chiếu theo sách hướng dẫn của đúng mẫu xe mình đang đi.';
  }
  return `Ghi nhận thông tin của bạn (tiến độ quan sát hiện tại: ${progressLabel}). Nguyên tắc của Xe Ơi là chỉ quan sát bên ngoài: hãy mô tả tiếng đề, trạng thái đèn báo và điều kiện thời tiết gần nhất để thợ khoanh vùng chính xác.`;
}

export function AssistantView({ initialPrompt, isOnline, progressLabel }: AssistantViewProps) {
  const [messages, setMessages] = useState<AiMsg[]>(() => {
    const base: AiMsg[] = [
      {
        role: 'assistant',
        text: 'Xin chào! Mình là Trợ lý AI Xe Ơi. Bạn hãy mô tả điều bạn vừa quan sát ở bên ngoài xe (tiếng đề, đèn mặt đồng hồ, mùi lạ...) để mình gợi ý hướng chuẩn bị an toàn trước khi ra tiệm nhé.',
      },
    ];
    if (initialPrompt) {
      base.push({ role: 'user', text: initialPrompt });
      base.push({ role: 'assistant', text: createAiReply(initialPrompt, progressLabel) });
    }
    return base;
  });
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setDraft('');
    setThinking(true);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: createAiReply(trimmed, progressLabel) },
      ]);
      setThinking(false);
    }, 260);
  };

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-kicker-row">
          <span className="sheet-kicker">
            <Bot size={13} />
            <span>TRỢ LÝ AI XE ƠI</span>
          </span>
          <span className={`splitbadge ${isOnline ? 'is-good' : 'is-danger'}`}>
            {isOnline ? 'Sẵn sàng hỗ trợ' : 'Chế độ ngoại tuyến'}
          </span>
        </div>
        <h1 className="pagetitle">Hỏi đáp quan sát &amp; chuẩn bị ra tiệm</h1>
        <p className="pagesubtitle">
          Trợ lý ưu tiên an toàn trước tiên — giúp bạn tổng hợp câu hỏi cho thợ và không khuyến khích tự tháo sửa.
        </p>

        <div className="filter-row" style={{ marginTop: '14px' }}>
          {[
            'Đề kêu tạch tạch và đèn mờ',
            'Gạt chân chống rồi nhưng vẫn không đề được',
            'Có mùi xăng nhẹ khi bấm đề',
          ].map((prompt) => (
            <button key={prompt} type="button" className="filter-pill" onClick={() => send(prompt)}>
              <Sparkles size={11} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
              {prompt}
            </button>
          ))}
        </div>
      </section>

      <section className="paper-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '340px' }}>
        <div style={{ flex: 1, padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '86%',
                padding: '11px 14px',
                borderRadius: '10px',
                fontSize: '14.5px',
                lineHeight: 1.6,
                whiteSpace: 'pre-line',
                background: m.role === 'user' ? 'var(--lime-soft)' : 'var(--bg)',
                border: `1px solid ${m.role === 'user' ? 'var(--lime)' : 'var(--line)'}`,
              }}
            >
              {m.text}
            </div>
          ))}
          {thinking && (
            <div style={{ alignSelf: 'flex-start', fontSize: '13.5px', fontStyle: 'italic', color: 'var(--ink-faint)' }}>
              Xe Ơi đang tổng hợp gợi ý an toàn...
            </div>
          )}
        </div>

        <form
          style={{ padding: '12px 18px', borderTop: '1px solid var(--line)', background: 'var(--bg)', display: 'flex', gap: '8px' }}
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <input
            type="text"
            className="paper-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Mô tả điều bạn quan sát thấy..."
          />
          <button type="submit" className="ww-cta" disabled={thinking}>
            <Send size={14} />
            <span>Gửi</span>
          </button>
        </form>
      </section>
    </div>
  );
}

interface IncidentsViewProps {
  incidents: IncidentEntry[];
  defaultBike: string;
  onAddIncident: (entry: Omit<IncidentEntry, 'id'>) => void;
  onToggleStatus: (id: string) => void;
  onDeleteIncident: (id: string) => void;
}

export function IncidentsView({
  incidents,
  defaultBike,
  onAddIncident,
  onToggleStatus,
  onDeleteIncident,
}: IncidentsViewProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [bike, setBike] = useState(defaultBike);
  const [symptomTag, setSymptomTag] = useState('Khó khởi động');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddIncident({
      date: new Date().toISOString().slice(0, 10),
      title: title.trim(),
      bike: bike.trim() || defaultBike,
      symptomTag,
      notes: notes.trim(),
      status: 'tracking',
    });
    setTitle('');
    setNotes('');
    setModalOpen(false);
  };

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-kicker-row">
          <span className="sheet-kicker">
            <NotebookPen size={13} />
            <span>SỰ CỐ CỦA TÔI</span>
          </span>
          <button type="button" className="ww-cta" onClick={() => setModalOpen(true)}>
            <Plus size={14} />
            <span>Ghi nhận sự cố mới</span>
          </button>
        </div>
        <h1 className="pagetitle">Nhật ký theo dõi tình trạng xe</h1>
        <p className="pagesubtitle">
          Lưu lại ngày giờ, triệu chứng và ghi chú quan sát để đối chiếu lịch sử bảo dưỡng hoặc gửi thợ.
        </p>
      </section>

      {incidents.length === 0 ? (
        <section className="paper-card" style={{ padding: '28px', textAlign: 'center', color: 'var(--ink-faint)' }}>
          Chưa có sự cố nào được ghi nhận. Hãy bấm “Ghi nhận sự cố mới” khi cần theo dõi xe.
        </section>
      ) : (
        incidents.map((inc) => (
          <article key={inc.id} className="paper-card" style={{ padding: '18px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className={`splitbadge ${inc.status === 'resolved' ? 'is-good' : 'is-danger'}`}>
                  {inc.status === 'resolved' ? 'Đã xử lý' : 'Đang theo dõi'}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-faint)' }}>
                  {inc.date} · {inc.bike} · {inc.symptomTag}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button type="button" className="ghostbtn" onClick={() => onToggleStatus(inc.id)}>
                  <CheckCircle2 size={12} />
                  <span>{inc.status === 'resolved' ? 'Mở lại' : 'Đánh dấu đã xong'}</span>
                </button>
                <button
                  type="button"
                  className="iconbtn"
                  onClick={() => onDeleteIncident(inc.id)}
                  aria-label="Xóa ghi nhận"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <h2 style={{ margin: '0 0 4px', fontFamily: 'var(--font-display)', fontSize: '17.5px', fontWeight: 500 }}>
              {inc.title}
            </h2>
            {inc.notes && (
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-soft)', whiteSpace: 'pre-line' }}>
                {inc.notes}
              </p>
            )}
          </article>
        ))
      )}

      {modalOpen && (
        <div className="modal-scrim" onClick={() => setModalOpen(false)}>
          <div className="modal-paper" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <h2>Ghi nhận sự cố mới</h2>
              <button type="button" className="iconbtn" onClick={() => setModalOpen(false)} aria-label="Đóng">
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label className="field-label">Hiện tượng gặp phải</label>
                <input
                  type="text"
                  className="paper-input"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Buổi sáng đề hơi yếu..."
                />
              </div>
              <div className="two-col-grid">
                <div>
                  <label className="field-label">Nhóm triệu chứng</label>
                  <select
                    className="paper-select"
                    value={symptomTag}
                    onChange={(e) => setSymptomTag(e.target.value)}
                  >
                    <option value="Khó khởi động">Khó khởi động</option>
                    <option value="Điện & Đèn báo">Điện &amp; Đèn báo</option>
                    <option value="Phanh & Lốp">Phanh &amp; Lốp</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>
                <div>
                  <label className="field-label">Mẫu xe</label>
                  <input
                    type="text"
                    className="paper-input"
                    value={bike}
                    onChange={(e) => setBike(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="field-label">Ghi chú quan sát</label>
                <textarea
                  className="paper-textarea"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tiếng đề, độ sáng đèn, thời điểm xảy ra..."
                />
              </div>
              <button type="submit" className="modal-primary-btn" style={{ marginTop: '4px' }}>
                Lưu vào nhật ký
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

interface SavedViewProps {
  savedIds: string[];
  posts: CommunityPost[];
  onToggleSave: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function SavedView({ savedIds, posts, onToggleSave, onNavigate }: SavedViewProps) {
  const savedGuides = GUIDES.filter((g) => savedIds.includes(g.id));
  const savedSymptoms = SYMPTOMS.filter((s) => savedIds.includes(s.id));
  const savedPosts = posts.filter((p) => savedIds.includes(p.id));
  const total = savedGuides.length + savedSymptoms.length + savedPosts.length;

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-kicker-row">
          <span className="sheet-kicker">
            <Bookmark size={13} />
            <span>NỘI DUNG ĐÃ LƯU</span>
          </span>
          <span className="splitbadge">{total} mục</span>
        </div>
        <h1 className="pagetitle">Sổ tay nội dung đã đánh dấu</h1>
        <p className="pagesubtitle">
          Mở nhanh lại các hướng dẫn quan sát, tình huống và bài viết cộng đồng bạn đã lưu.
        </p>
      </section>

      {total === 0 ? (
        <section className="paper-card" style={{ padding: '28px', textAlign: 'center', color: 'var(--ink-faint)' }}>
          Bạn chưa lưu nội dung nào. Hãy mở Thư viện kiến thức hoặc Cộng đồng và bấm “Lưu”.
        </section>
      ) : (
        <section className="paper-card">
          {savedGuides.map((g) => (
            <div key={g.id} className="sub-row">
              <button
                type="button"
                className="sub-row-left"
                style={{ background: 'none', border: 'none', textAlign: 'left', flex: 1 }}
                onClick={() => onNavigate({ view: 'guide', guideId: g.id })}
              >
                <div className="sub-row-icon">
                  <Bookmark size={15} />
                </div>
                <div>
                  <div className="sub-row-title">{g.title}</div>
                  <div className="sub-row-desc">Hướng dẫn · {g.topicLabel}</div>
                </div>
              </button>
              <button type="button" className="ghostbtn" onClick={() => onToggleSave(g.id)}>
                Bỏ lưu
              </button>
            </div>
          ))}

          {savedSymptoms.map((s) => (
            <div key={s.id} className="sub-row">
              <button
                type="button"
                className="sub-row-left"
                style={{ background: 'none', border: 'none', textAlign: 'left', flex: 1 }}
                onClick={() => onNavigate({ view: 'symptom', symptomId: s.id })}
              >
                <div className="sub-row-icon is-sage">
                  <Bookmark size={15} />
                </div>
                <div>
                  <div className="sub-row-title">{s.title}</div>
                  <div className="sub-row-desc">Tình huống · {s.topicLabel}</div>
                </div>
              </button>
              <button type="button" className="ghostbtn" onClick={() => onToggleSave(s.id)}>
                Bỏ lưu
              </button>
            </div>
          ))}

          {savedPosts.map((p) => (
            <div key={p.id} className="sub-row">
              <button
                type="button"
                className="sub-row-left"
                style={{ background: 'none', border: 'none', textAlign: 'left', flex: 1 }}
                onClick={() => onNavigate({ view: 'community' })}
              >
                <div className="sub-row-icon">
                  <UsersRound size={15} />
                </div>
                <div>
                  <div className="sub-row-title">{p.title}</div>
                  <div className="sub-row-desc">Cộng đồng · {p.author}</div>
                </div>
              </button>
              <button type="button" className="ghostbtn" onClick={() => onToggleSave(p.id)}>
                Bỏ lưu
              </button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

interface ProfileViewProps {
  profile: RiderProfile;
  savedCount: number;
  incidentCount: number;
  onUpdateProfile: (next: RiderProfile) => void;
  onResetAllData: () => void;
}

export function ProfileView({
  profile,
  savedCount,
  incidentCount,
  onUpdateProfile,
  onResetAllData,
}: ProfileViewProps) {
  const [name, setName] = useState(profile.name);
  const [bikeModel, setBikeModel] = useState(profile.bikeModel);
  const [bikeYear, setBikeYear] = useState(profile.bikeYear);
  const [odometerKm, setOdometerKm] = useState(profile.odometerKm);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      signedIn: true,
      name: name.trim() || 'Bạn đồng hành Xe Ơi',
      bikeModel: bikeModel.trim() || 'Xe máy cá nhân',
      bikeYear: bikeYear.trim(),
      odometerKm: odometerKm.trim(),
    });
  };

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-kicker-row">
          <span className="sheet-kicker">
            <User size={13} />
            <span>TRANG CÁ NHÂN</span>
          </span>
          <span className={`splitbadge ${profile.signedIn ? 'is-good' : ''}`}>
            {profile.signedIn ? 'Đã kích hoạt hồ sơ demo' : 'Chế độ khách · Lưu cục bộ'}
          </span>
        </div>
        <h1 className="pagetitle">{profile.name}</h1>
        <p className="pagesubtitle">
          Quản lý thông tin xe cơ bản và toàn bộ dữ liệu trải nghiệm lưu trên trình duyệt của bạn.
        </p>
      </section>

      <section className="two-col-grid">
        <div className="ref-card">
          <h3>Nội dung đã lưu</h3>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '26px', color: 'var(--ink)' }}>
            {savedCount}
          </p>
        </div>
        <div className="ref-card">
          <h3>Sự cố đã ghi</h3>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '26px', color: 'var(--ink)' }}>
            {incidentCount}
          </p>
        </div>
      </section>

      <section className="paper-card" style={{ padding: '22px 24px' }}>
        <h2 className="mt-title" style={{ marginBottom: '14px' }}>
          Thông tin xe đồng hành
        </h2>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label className="field-label">Tên hiển thị</label>
            <input
              type="text"
              className="paper-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="three-col-grid">
            <div>
              <label className="field-label">Mẫu xe</label>
              <input
                type="text"
                className="paper-input"
                value={bikeModel}
                onChange={(e) => setBikeModel(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label">Đời xe</label>
              <input
                type="text"
                className="paper-input"
                value={bikeYear}
                onChange={(e) => setBikeYear(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label">Số km hiện tại</label>
              <input
                type="text"
                className="paper-input"
                value={odometerKm}
                onChange={(e) => setOdometerKm(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginTop: '6px' }}>
            <button type="submit" className="ww-cta">
              <CheckCircle2 size={14} />
              <span>Lưu hồ sơ cục bộ</span>
            </button>

            <button type="button" className="ghostbtn" onClick={onResetAllData}>
              <RotateCcw size={12} />
              <span>Khôi phục dữ liệu mẫu</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
