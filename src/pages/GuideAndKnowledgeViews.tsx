import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Clock3,
  ExternalLink,
  Info,
  NotebookPen,
  Plus,
  RotateCcw,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  getManualInfo,
  GUIDES,
  GuideItem,
  IncidentEntry,
  PageRoute,
  SYMPTOMS,
  SymptomItem,
} from '../data/mvpData';

function EyebrowMotif({ label, onForest = false }: { label: string; onForest?: boolean }) {
  return (
    <span className={`eyebrow-motif ${onForest ? 'is-on-forest' : ''}`}>
      <span className="eyebrow-circles" aria-hidden="true">
        <span className="c-lime" />
        <span className="c-dark" />
      </span>
      <span>{label}</span>
    </span>
  );
}

interface HomeViewProps {
  savedIds: string[];
  incidents: IncidentEntry[];
  checkedMap: Record<string, Record<string, boolean>>;
  onNavigate: (route: PageRoute) => void;
}

export function HomeView({ savedIds, incidents, checkedMap, onNavigate }: HomeViewProps) {
  const g01 = GUIDES[0];
  const g01Checked = Object.values(checkedMap[g01.id] || {}).filter(Boolean).length;
  const trackingCount = incidents.filter((i) => i.status === 'tracking').length;

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-kicker-row">
          <EyebrowMotif label="Xe Ơi · Đồng hành cùng bạn" />
          <span className="splitbadge is-good">Sẵn sàng sử dụng</span>
        </div>
        <h1 className="pagetitle">Chào bạn đồng hành, hôm nay xe thế nào?</h1>
        <p className="pagesubtitle">
          Góc kiến thức, hướng dẫn quan sát an toàn và nhật ký sự cố xe máy — ngắn gọn, rõ ràng, không hướng dẫn tự tháo sửa.
        </p>

        <div style={{ marginTop: 'var(--space-5)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <button
            type="button"
            className="ww-cta"
            onClick={() => onNavigate({ view: 'guide', guideId: 'g01-engine' })}
          >
            <span>Xem hướng dẫn: Xe khó khởi động</span>
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="ghostbtn"
            style={{ minHeight: '44px' }}
            onClick={() => onNavigate({ view: 'incidents' })}
          >
            <NotebookPen size={14} />
            <span>Ghi nhật ký sự cố</span>
          </button>
          <button
            type="button"
            className="ghostbtn"
            style={{ minHeight: '44px' }}
            onClick={() => onNavigate({ view: 'assistant' })}
          >
            <Bot size={14} />
            <span>Hỏi Trợ lý AI</span>
          </button>
        </div>
      </section>

      <div className="forest-ribbon" aria-hidden="true">
        <span>Quan sát bên ngoài</span>
        <span className="ribbon-star">✳</span>
        <span>Không tự tháo máy</span>
        <span className="ribbon-star">✳</span>
        <span>Ghi nhận rõ ràng</span>
        <span className="ribbon-star">✳</span>
        <span>Ưu tiên an toàn</span>
      </div>

      <section className="three-col-grid" aria-label="Tổng quan nhanh">
        <button
          type="button"
          className="ref-card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate({ view: 'guide', guideId: g01.id })}
        >
          <h3>
            <CheckCircle2 size={16} color="var(--forest)" />
            <span>Quan sát động cơ</span>
          </h3>
          <p>
            Đã kiểm tra <strong>{g01Checked}/{g01.steps.length}</strong> bước.
          </p>
        </button>

        <button
          type="button"
          className="ref-card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate({ view: 'incidents' })}
        >
          <h3>
            <NotebookPen size={16} color="var(--forest)" />
            <span>Sự cố theo dõi</span>
          </h3>
          <p>
            Đang có <strong>{trackingCount}</strong> ghi nhận cần chú ý.
          </p>
        </button>

        <button
          type="button"
          className="ref-card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate({ view: 'saved' })}
        >
          <h3>
            <Bookmark size={16} color="var(--forest)" />
            <span>Nội dung đã lưu</span>
          </h3>
          <p>
            <strong>{savedIds.length}</strong> mục đã đánh dấu.
          </p>
        </button>
      </section>

      <section className="forest-matrix" aria-label="Nguyên tắc cốt lõi">
        <div className="forest-matrix-cell">
          <div className="lime-circle-icon">
            <ShieldCheck size={18} />
          </div>
          <h3>An toàn là trên hết</h3>
          <p>Dừng ngay khi thấy mùi xăng, khói hoặc tiếng kim loại bất thường.</p>
        </div>
        <div className="forest-matrix-cell">
          <div className="lime-circle-icon">
            <Wrench size={18} />
          </div>
          <h3>Không tự tháo lắp</h3>
          <p>Chỉ quan sát trực quan bên ngoài để mô tả đúng với thợ chuyên môn.</p>
        </div>
        <div className="forest-matrix-cell">
          <div className="lime-circle-icon">
            <NotebookPen size={18} />
          </div>
          <h3>Ghi nhận có hệ thống</h3>
          <p>Lưu tiếng đề, đèn báo và lịch sử sự cố để tránh bị sửa trùng lặp.</p>
        </div>
        <div className="forest-matrix-cell">
          <div className="lime-circle-icon">
            <Bot size={18} />
          </div>
          <h3>Hỏi đáp kịp thời</h3>
          <p>Chuẩn bị sẵn câu hỏi đúng trọng tâm trước khi mang xe ra tiệm.</p>
        </div>
      </section>

      <section className="paper-card">
        <div className="paper-card-head">
          <h2 className="mt-title">Hướng dẫn quan sát nổi bật</h2>
          <button
            type="button"
            className="ghostbtn"
            onClick={() => onNavigate({ view: 'knowledge' })}
          >
            <span>Xem tất cả</span>
            <ArrowRight size={13} />
          </button>
        </div>
        <div>
          {GUIDES.map((guide) => (
            <button
              key={guide.id}
              type="button"
              className="sub-row"
              onClick={() => onNavigate({ view: 'guide', guideId: guide.id })}
            >
              <div className="sub-row-left">
                <div className="sub-row-icon">
                  <Wrench size={15} />
                </div>
                <div>
                  <div className="sub-row-title">{guide.title}</div>
                  <div className="sub-row-desc">
                    {guide.topicLabel} · {guide.duration} · {guide.steps.length} bước
                  </div>
                </div>
              </div>
              <ArrowRight size={16} color="var(--ink-faint)" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

interface KnowledgeViewProps {
  savedIds: string[];
  onNavigate: (route: PageRoute) => void;
}

export function KnowledgeView({ savedIds, onNavigate }: KnowledgeViewProps) {
  const [filter, setFilter] = useState<'all' | 'guides' | 'symptoms'>('all');

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-kicker-row">
          <EyebrowMotif label="Thư viện kiến thức" />
          <span className="splitbadge">
            {GUIDES.length + SYMPTOMS.length} nội dung
          </span>
        </div>
        <h1 className="pagetitle">Thư viện quan sát &amp; tình huống</h1>
        <p className="pagesubtitle">
          Tổng hợp các bước kiểm tra an toàn bên ngoài và câu hỏi gợi ý khi mang xe ra tiệm.
        </p>

        <div className="filter-row" style={{ marginTop: 'var(--space-4)' }}>
          <button
            type="button"
            className={`filter-pill ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tất cả ({GUIDES.length + SYMPTOMS.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === 'guides' ? 'is-active' : ''}`}
            onClick={() => setFilter('guides')}
          >
            Hướng dẫn quan sát ({GUIDES.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === 'symptoms' ? 'is-active' : ''}`}
            onClick={() => setFilter('symptoms')}
          >
            Tình huống thường gặp ({SYMPTOMS.length})
          </button>
        </div>
      </section>

      {(filter === 'all' || filter === 'guides') && (
        <section className="paper-card">
          <div className="paper-card-head">
            <h2 className="mt-title">Hướng dẫn quan sát an toàn</h2>
            <span className="splitbadge">{GUIDES.length} bài</span>
          </div>
          <div>
            {GUIDES.map((guide) => (
              <button
                key={guide.id}
                type="button"
                className="sub-row"
                onClick={() => onNavigate({ view: 'guide', guideId: guide.id })}
              >
                <div className="sub-row-left">
                  <div className="sub-row-icon">
                    <Wrench size={15} />
                  </div>
                  <div>
                    <div className="sub-row-title">{guide.title}</div>
                    <div className="sub-row-desc">
                      {guide.category} · {guide.duration} · {guide.steps.length} bước
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {savedIds.includes(guide.id) && <span className="splitbadge is-good">Đã lưu</span>}
                  <ArrowRight size={16} color="var(--ink-faint)" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {(filter === 'all' || filter === 'symptoms') && (
        <section className="paper-card">
          <div className="paper-card-head">
            <h2 className="mt-title">Tình huống &amp; câu hỏi cho thợ</h2>
            <span className="splitbadge">{SYMPTOMS.length} tình huống</span>
          </div>
          <div>
            {SYMPTOMS.map((sym) => (
              <button
                key={sym.id}
                type="button"
                className="sub-row"
                onClick={() => onNavigate({ view: 'symptom', symptomId: sym.id })}
              >
                <div className="sub-row-left">
                  <div className={`sub-row-icon ${sym.accent === 'sage' ? 'is-sage' : ''}`}>
                    {sym.accent === 'amber' ? <Wrench size={15} /> : <Zap size={15} />}
                  </div>
                  <div>
                    <div className="sub-row-title">{sym.title}</div>
                    <div className="sub-row-desc">{sym.shortDesc}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {savedIds.includes(sym.id) && <span className="splitbadge is-good">Đã lưu</span>}
                  <ArrowRight size={16} color="var(--ink-faint)" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

interface GuideDetailViewProps {
  guide: GuideItem;
  bikeModel: string;
  checkedSteps: Record<string, boolean>;
  stepNotes: Record<string, string>;
  isSaved: boolean;
  onToggleStep: (stepId: string) => void;
  onResetSteps: () => void;
  onChangeNote: (stepId: string, text: string) => void;
  onToggleSave: () => void;
  onSaveToIncidents: (summary: string) => void;
  onNavigate: (route: PageRoute) => void;
  onAskAiWithContext: (prompt: string) => void;
  onShowToast: (msg: string) => void;
  onClipboardFallback: (text: string) => void;
}

export function GuideDetailView({
  guide,
  bikeModel,
  checkedSteps,
  stepNotes,
  isSaved,
  onToggleStep,
  onResetSteps,
  onChangeNote,
  onToggleSave,
  onSaveToIncidents,
  onNavigate,
  onAskAiWithContext,
  onShowToast,
  onClipboardFallback,
}: GuideDetailViewProps) {
  const [openNoteIds, setOpenNoteIds] = useState<Record<string, boolean>>({});
  const [prepExpanded, setPrepExpanded] = useState(true);

  const checkedCount = useMemo(
    () => guide.steps.filter((s) => Boolean(checkedSteps[s.id])).length,
    [guide.steps, checkedSteps],
  );
  const totalSteps = guide.steps.length;
  const percent = totalSteps > 0 ? Math.round((checkedCount / totalSteps) * 100) : 0;
  const allCompleted = checkedCount === totalSteps;

  const relatedSymptoms = SYMPTOMS.filter((s) => guide.relatedSymptomIds.includes(s.id));
  const manualInfo = getManualInfo(bikeModel);

  const buildSummaryText = () => {
    return [
      `[Xe Ơi · ${guide.topicLabel}] ${guide.title}`,
      `Tiến độ quan sát: ${checkedCount}/${totalSteps} bước`,
      ...guide.steps.map((s) => {
        const done = checkedSteps[s.id] ? 'Đã ghi nhận' : 'Chưa kiểm tra';
        const note = stepNotes[s.id]?.trim();
        return `- ${s.title} (${done})${note ? `\n  Ghi chú: ${note}` : ''}`;
      }),
    ].join('\n');
  };

  const handleCopy = async () => {
    const text = buildSummaryText();
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      onClipboardFallback(text);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      onShowToast('Đã sao chép ghi nhận gửi thợ');
    } catch {
      onClipboardFallback(text);
    }
  };

  return (
    <div className="guide-flow">
      {/* Compact Hero with Integrated Back & Save Actions */}
      <section className="hero-paper" aria-labelledby="guide-title">
        <div className="hero-top-bar">
          <button
            type="button"
            className="inline-back-btn"
            onClick={() => onNavigate({ view: 'knowledge' })}
          >
            <ArrowLeft size={14} />
            <span>Thư viện kiến thức</span>
          </button>

          <button
            type="button"
            className={`compact-save-btn ${isSaved ? 'is-saved' : ''}`}
            onClick={onToggleSave}
            aria-pressed={isSaved}
          >
            <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} />
            <span>{isSaved ? 'Đã lưu' : 'Lưu bài'}</span>
          </button>
        </div>

        <div className="hero-kicker-row">
          <EyebrowMotif label={`${guide.badge} · ${guide.topicLabel}`} />
          <div className="meta-row">
            <span className="splitbadge">
              <Clock3 size={11} />
              {guide.duration}
            </span>
            <span className="splitbadge">{totalSteps} bước</span>
          </div>
        </div>
        <h1 className="pagetitle" id="guide-title">
          {guide.title}
        </h1>
        <p className="pagesubtitle">{guide.subtitle}</p>
      </section>

      {/* Safety Alert */}
      <section className="safety-card" role="alert">
        <AlertCircle size={19} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h2>{guide.safetyNotice.title}</h2>
          <p>{guide.safetyNotice.body}</p>
        </div>
      </section>

      {/* Main Observation Sheet */}
      <section className="paper-card" aria-label="Quy trình quan sát">
        <div className="checklist-sheet-head">
          <div className="prep-toggle-row">
            <h2>{guide.prepTitle}</h2>
            <button
              type="button"
              className="ghostbtn"
              onClick={() => setPrepExpanded((v) => !v)}
              aria-expanded={prepExpanded}
            >
              <span>{prepExpanded ? 'Thu gọn' : 'Xem 3 lưu ý'}</span>
              {prepExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          </div>

          {prepExpanded && (
            <ul className="prep-bullets">
              {guide.prepBullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}

          <div className="inline-progress">
            <div
              className="bartrack"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalSteps}
              aria-valuenow={checkedCount}
              aria-label="Tiến độ quan sát"
            >
              <div
                className="barfill"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="bar-readout">
              {checkedCount}/{totalSteps} bước
            </span>
            {checkedCount > 0 && (
              <button type="button" className="ghostbtn" onClick={onResetSteps}>
                <RotateCcw size={11} />
                <span>Đặt lại</span>
              </button>
            )}
          </div>
        </div>

        <div className="steps-list" role="list">
          {guide.steps.map((step, index) => {
            const isChecked = Boolean(checkedSteps[step.id]);
            const noteOpen = Boolean(openNoteIds[step.id] || stepNotes[step.id]);

            return (
              <div
                key={step.id}
                role="listitem"
                className={`paper-step ${isChecked ? 'is-checked' : ''}`}
              >
                <button
                  type="button"
                  className="paper-step-btn"
                  onClick={() => onToggleStep(step.id)}
                  aria-pressed={isChecked}
                >
                  <span className="paper-step-check" aria-hidden="true">
                    {isChecked ? <Check size={14} strokeWidth={2.8} /> : index + 1}
                  </span>

                  <div className="paper-step-body">
                    <h3 className="paper-step-title">{step.title}</h3>
                    <p className="paper-step-desc">{step.description}</p>
                  </div>
                </button>

                <div className="paper-step-footer">
                  <button
                    type="button"
                    className="note-link-btn"
                    onClick={() =>
                      setOpenNoteIds((prev) => ({ ...prev, [step.id]: !noteOpen }))
                    }
                  >
                    <NotebookPen size={12} />
                    <span>{noteOpen ? 'Ẩn ghi chú' : '+ Thêm ghi chú'}</span>
                  </button>

                  {noteOpen && (
                    <textarea
                      className="paper-note-textarea"
                      value={stepNotes[step.id] || ''}
                      onChange={(e) => onChangeNote(step.id, e.target.value)}
                      placeholder={step.placeholderNote}
                      aria-label={`Ghi chú cho ${step.title}`}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {allCompleted && (
          <div className="completion-notice" role="status">
            <div className="completion-notice-top">
              <Info size={19} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--forest)' }} />
              <div>
                <h3>{guide.completionBanner.title}</h3>
                <p>{guide.completionBanner.body}</p>
              </div>
            </div>
            <div className="completion-actions">
              <button type="button" className="ww-cta" onClick={handleCopy}>
                <ClipboardCopy size={14} />
                <span>Sao chép ghi nhận gửi thợ</span>
              </button>
              <button
                type="button"
                className="ghostbtn"
                onClick={() => onSaveToIncidents(buildSummaryText())}
              >
                <Plus size={13} />
                <span>Lưu vào Sự cố của tôi</span>
              </button>
              <button
                type="button"
                className="ghostbtn"
                onClick={() =>
                  onAskAiWithContext(
                    `Mình vừa hoàn tất các bước quan sát "${guide.title}". Dữ liệu ghi nhận:\n${buildSummaryText()}\nNhờ Xe Ơi gợi ý câu hỏi trao đổi với thợ.`,
                  )
                }
              >
                <Bot size={13} />
                <span>Hỏi Trợ lý AI</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Signature Deep Forest Section Band ("Bước tiếp theo" matching Reference "Our Services") */}
      <section className="forest-band" aria-label="Bước tiếp theo">
        <div className="forest-band-head">
          <div>
            <EyebrowMotif label="Bước tiếp theo" onForest />
            <h2 className="forest-band-title">Chọn theo tình huống bạn đang gặp</h2>
            <p className="forest-band-sub">
              Mở tình huống khớp với dấu hiệu vừa thấy để xem câu hỏi dành cho thợ và phương án tham khảo.
            </p>
          </div>
          <button
            type="button"
            className="ww-cta is-lime"
            onClick={() => onNavigate({ view: 'knowledge' })}
          >
            <span>Xem thư viện</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="forest-cards-grid">
          {relatedSymptoms.map((symptom, idx) => (
            <button
              key={symptom.id}
              type="button"
              className={`forest-feature-card ${idx === 0 ? 'is-lime' : ''}`}
              onClick={() => onNavigate({ view: 'symptom', symptomId: symptom.id })}
            >
              <div>
                <div className="card-icon-badge" style={{ marginBottom: 'var(--space-4)' }}>
                  {symptom.accent === 'amber' ? <Wrench size={18} /> : <Zap size={18} />}
                </div>
                <h3>{symptom.title}</h3>
                <p>{symptom.shortDesc}</p>
              </div>
              <span className="forest-card-link">
                <span>Xem chi tiết</span>
                <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Brand-aware Manual Card */}
      <section className="ref-card manual-tip-card" aria-label="Sách hướng dẫn xe">
        <div style={{ flex: '1 1 260px' }}>
          <h3>
            <BookOpen size={16} color="var(--forest)" />
            <span>{guide.manualTip.title}</span>
          </h3>
          <p>
            {guide.manualTip.body} (Đang đối chiếu theo xe trong hồ sơ: <strong>{bikeModel}</strong>)
          </p>
        </div>
        <a
          href={manualInfo.url}
          target="_blank"
          rel="noreferrer"
          className="manual-link"
        >
          <span>{manualInfo.label}</span>
          <ExternalLink size={13} />
        </a>
      </section>
    </div>
  );
}

interface SymptomDetailViewProps {
  symptom: SymptomItem;
  isSaved: boolean;
  onToggleSave: () => void;
  onNavigate: (route: PageRoute) => void;
  onAskAi: (prompt: string) => void;
}

export function SymptomDetailView({
  symptom,
  isSaved,
  onToggleSave,
  onNavigate,
  onAskAi,
}: SymptomDetailViewProps) {
  const [tab, setTab] = useState<'questions' | 'options' | 'stop'>('questions');

  return (
    <div className="guide-flow">
      <section className="hero-paper">
        <div className="hero-top-bar">
          <button
            type="button"
            className="inline-back-btn"
            onClick={() => onNavigate({ view: 'guide', guideId: 'g01-engine' })}
          >
            <ArrowLeft size={14} />
            <span>Quay lại hướng dẫn</span>
          </button>

          <button
            type="button"
            className={`compact-save-btn ${isSaved ? 'is-saved' : ''}`}
            onClick={onToggleSave}
          >
            <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} />
            <span>{isSaved ? 'Đã lưu' : 'Lưu tình huống'}</span>
          </button>
        </div>

        <div className="hero-kicker-row">
          <EyebrowMotif label={`Tình huống · ${symptom.topicLabel}`} />
        </div>
        <h1 className="pagetitle">{symptom.title}</h1>
        <p className="pagesubtitle">{symptom.summary}</p>
      </section>

      <div className="filter-row">
        <button
          type="button"
          className={`filter-pill ${tab === 'questions' ? 'is-active' : ''}`}
          onClick={() => setTab('questions')}
        >
          Câu hỏi cho thợ ({symptom.questionsForMechanic.length})
        </button>
        <button
          type="button"
          className={`filter-pill ${tab === 'options' ? 'is-active' : ''}`}
          onClick={() => setTab('options')}
        >
          Phương án tham khảo ({symptom.referenceOptions.length})
        </button>
        <button
          type="button"
          className={`filter-pill ${tab === 'stop' ? 'is-active' : ''}`}
          onClick={() => setTab('stop')}
        >
          Dấu hiệu cần dừng ({symptom.stopSigns.length})
        </button>
      </div>

      {tab === 'questions' && (
        <section className="paper-card">
          <div className="paper-card-head">
            <h2 className="mt-title">Câu hỏi gợi ý khi trao đổi với thợ</h2>
            <span className="splitbadge is-good">Nên hỏi trước khi sửa</span>
          </div>
          <div className="steps-list">
            {symptom.questionsForMechanic.map((q, idx) => (
              <div
                key={idx}
                className="paper-step"
                style={{ padding: '14px 16px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}
              >
                <CheckCircle2 size={17} color="var(--forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '15px', color: 'var(--ink)' }}>{q}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'options' && (
        <section className="paper-card">
          <div className="paper-card-head">
            <h2 className="mt-title">Phương án &amp; chi phí tham khảo</h2>
            <span className="splitbadge">Ước lượng minh họa</span>
          </div>
          <div className="steps-list">
            {symptom.referenceOptions.map((opt, idx) => (
              <div key={idx} className="paper-step" style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '4px' }}>
                  <strong style={{ fontSize: '16px' }}>{opt.label}</strong>
                  <span className="splitbadge is-good">{opt.range}</span>
                </div>
                <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-soft)' }}>{opt.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'stop' && (
        <section className="safety-card" style={{ flexDirection: 'column', gap: '8px' }}>
          <h2>Dấu hiệu cần dừng ngay</h2>
          {symptom.stopSigns.map((sign, idx) => (
            <p key={idx}>• {sign}</p>
          ))}
        </section>
      )}

      <div>
        <button
          type="button"
          className="ww-cta"
          onClick={() =>
            onAskAi(`Mình đang gặp tình huống "${symptom.title}". Mình cần lưu ý gì trước khi mang xe ra tiệm?`)
          }
        >
          <Bot size={15} />
          <span>Hỏi Trợ lý Xe Ơi về tình huống này</span>
        </button>
      </div>
    </div>
  );
}

export function NotFoundState({ onBackToLibrary }: { onBackToLibrary: () => void }) {
  return (
    <section className="paper-card" style={{ padding: 'var(--space-8) var(--space-6)', textAlign: 'center' }}>
      <h1 className="pagetitle" style={{ fontSize: '22px' }}>
        Không tìm thấy nội dung này
      </h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 'var(--space-5)' }}>
        Đường dẫn có thể không tồn tại hoặc bài viết đã được cập nhật.
      </p>
      <button type="button" className="ww-cta" onClick={onBackToLibrary}>
        <BookOpen size={14} />
        <span>Về Thư viện kiến thức</span>
      </button>
    </section>
  );
}
