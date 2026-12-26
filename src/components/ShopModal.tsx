import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import {
  BUILD_PROJECTS,
  CREATIVE_PROJECTS,
  EXPERIENCES,
  FAQS,
  PROFILE,
  SHOPS,
  UIUX_PROJECTS,
} from '../data/portfolioData';
import type { ProjectItem, SaveData, ShopId } from '../types/game';

interface ShopModalProps {
  shopId: ShopId | null;
  visitedShops: ShopId[];
  draft: SaveData['savedNoteDraft'];
  onUpdateDraft: (patch: Partial<SaveData['savedNoteDraft']>) => void;
  onSelectShop: (id: ShopId) => void;
  onClose: () => void;
}

/** Editorial, unboxed project entry — clean hierarchy, hairline rule, zero card soup */
const EditorialProjectRow: React.FC<{ project: ProjectItem; index: number }> = ({
  project,
  index,
}) => (
  <article className="border-t border-slate-900/12 py-7 first:border-t-0 first:pt-0 last:pb-0 dark:border-white/12">
    <div className="flex items-baseline justify-between gap-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-slate-400 tabular-nums dark:text-slate-500">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
          {project.title}
        </h3>
      </div>
      <span className="hidden shrink-0 text-xs text-slate-500 sm:inline dark:text-slate-400">
        {project.category}
      </span>
    </div>

    <div className="mt-1 pl-7 text-xs text-slate-500 dark:text-slate-400">
      <span>{project.role}</span>
      <span className="mx-1.5" aria-hidden="true">
        —
      </span>
      <span>{project.tools.join(', ')}</span>
    </div>

    <p className="mt-3 max-w-[60ch] pl-7 text-[14.5px] leading-[1.68] text-slate-700 dark:text-slate-300">
      {project.summary}
    </p>

    <ul className="mt-3.5 max-w-[58ch] space-y-1.5 pl-7 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300/90">
      {project.highlights.map((item, i) => (
        <li key={i} className="grid grid-cols-[14px_1fr] gap-2">
          <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">
            –
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>

    {project.note && (
      <p className="mt-3 pl-7 text-xs italic text-slate-500 dark:text-slate-400">
        Note: {project.note}
      </p>
    )}

    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 pl-7">
      {project.links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-[13px] font-medium text-slate-950 underline decoration-slate-900/25 underline-offset-4 transition-colors hover:decoration-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-white dark:decoration-white/25 dark:hover:decoration-white"
        >
          <span>{link.label}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-950 dark:group-hover:text-white" />
        </a>
      ))}
    </div>
  </article>
);

const EditorialFilterLink: React.FC<{
  active: boolean;
  label: string;
  count?: number;
  onClick: () => void;
}> = ({ active, label, count, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex items-baseline justify-between gap-3 py-1 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
      active
        ? 'font-semibold text-slate-950 underline decoration-2 underline-offset-4 dark:text-white'
        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
    }`}
  >
    <span>{label}</span>
    {typeof count === 'number' && (
      <span className="font-mono text-[11px] tabular-nums opacity-70">{count}</span>
    )}
  </button>
);

export const ShopModal: React.FC<ShopModalProps> = ({
  shopId,
  visitedShops,
  draft,
  onUpdateDraft,
  onSelectShop,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [uiuxFilter, setUiuxFilter] = useState<'All' | 'UI/UX' | 'Mobile'>('All');
  const [expFilter, setExpFilter] = useState<'All' | 'Work' | 'Client' | 'Training' | 'Academic'>('All');
  const [creativeFilter, setCreativeFilter] = useState<'All' | 'Illustration' | 'Print' | 'Video'>('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!shopId) return;
    const prev = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowLeft') {
        const idx = SHOPS.findIndex((s) => s.id === shopId);
        onSelectShop(SHOPS[(idx - 1 + SHOPS.length) % SHOPS.length].id);
      } else if (e.key === 'ArrowRight') {
        const idx = SHOPS.findIndex((s) => s.id === shopId);
        onSelectShop(SHOPS[(idx + 1) % SHOPS.length].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prev?.focus?.();
    };
  }, [shopId, onClose, onSelectShop]);

  if (!shopId) return null;

  const shopIndex = SHOPS.findIndex((s) => s.id === shopId);
  const shop = SHOPS[shopIndex];
  const prevShop = SHOPS[(shopIndex - 1 + SHOPS.length) % SHOPS.length];
  const nextShop = SHOPS[(shopIndex + 1) % SHOPS.length];

  const handleCopyDraft = async () => {
    const formatted = [
      `Hi Nur Liyana,`,
      ``,
      `Name: ${draft.name || 'Visitor'}`,
      `Email: ${draft.email || 'Not provided'}`,
      `Topic: ${draft.service}`,
      ``,
      draft.message || 'Would love to connect about an opportunity!',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const filteredUiux = UIUX_PROJECTS.filter((p) => uiuxFilter === 'All' || p.category === uiuxFilter);
  const filteredExp = EXPERIENCES.filter((e) => expFilter === 'All' || e.category === expFilter);
  const filteredCreative = CREATIVE_PROJECTS.filter(
    (p) => creativeFilter === 'All' || p.category === creativeFilter
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-[2px] sm:p-6"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="shop-modal-title"
        className="animate-modal-in pixel-popup relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden bg-[#fbfaf6] text-slate-900 dark:bg-[#111424] dark:text-slate-100"
      >
        {/* Crisp Editorial Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b-2 border-slate-900/15 px-5 py-3.5 sm:px-8 dark:border-[#3b4475]/65">
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span
              className="inline-block h-2.5 w-2.5"
              style={{ backgroundColor: shop.accentHex }}
              aria-hidden="true"
            />
            <span className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
              {shop.code} / 06
            </span>
            <span aria-hidden="true">·</span>
            <span>{shop.level === 'sky' ? 'Upper Sky Island' : 'Main Street'}</span>
            {visitedShops.includes(shop.id) && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 dark:text-emerald-400">Visited</span>
              </>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-900/8 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" strokeWidth={2.25} />
          </button>
        </div>

        {/* Two-Column Editorial Content Area */}
        <div className="modal-scroll flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-8">
          <div className="grid gap-8 md:grid-cols-[200px_1fr] md:gap-10">
            {/* Left Index Rail */}
            <aside className="flex flex-col gap-6 md:sticky md:top-0 md:self-start">
              <div>
                <h2
                  id="shop-modal-title"
                  className="font-display text-3xl font-bold leading-none tracking-tight text-slate-950 dark:text-white"
                >
                  {shop.name}
                </h2>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {shop.subtitle}
                </p>
              </div>

              {/* Filter navigation (clean underlined text links, zero pill capsules!) */}
              {shopId === 'uiux' && (
                <nav className="flex flex-row gap-4 border-t border-slate-900/12 pt-4 md:flex-col md:gap-1 dark:border-white/12" aria-label="Filter UI/UX projects">
                  {(['All', 'UI/UX', 'Mobile'] as const).map((tab) => (
                    <EditorialFilterLink
                      key={tab}
                      active={uiuxFilter === tab}
                      label={tab}
                      count={
                        tab === 'All'
                          ? UIUX_PROJECTS.length
                          : UIUX_PROJECTS.filter((p) => p.category === tab).length
                      }
                      onClick={() => setUiuxFilter(tab)}
                    />
                  ))}
                </nav>
              )}

              {shopId === 'experience' && (
                <nav className="flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-900/12 pt-4 md:flex-col dark:border-white/12" aria-label="Filter experience">
                  {(['All', 'Work', 'Client', 'Training', 'Academic'] as const).map((tab) => (
                    <EditorialFilterLink
                      key={tab}
                      active={expFilter === tab}
                      label={tab}
                      count={
                        tab === 'All'
                          ? EXPERIENCES.length
                          : EXPERIENCES.filter((e) => e.category === tab).length
                      }
                      onClick={() => setExpFilter(tab)}
                    />
                  ))}
                </nav>
              )}

              {shopId === 'creative' && (
                <nav className="flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-900/12 pt-4 md:flex-col dark:border-white/12" aria-label="Filter creative work">
                  {(['All', 'Illustration', 'Print', 'Video'] as const).map((tab) => (
                    <EditorialFilterLink
                      key={tab}
                      active={creativeFilter === tab}
                      label={tab}
                      count={
                        tab === 'All'
                          ? CREATIVE_PROJECTS.length
                          : CREATIVE_PROJECTS.filter((p) => p.category === tab).length
                      }
                      onClick={() => setCreativeFilter(tab)}
                    />
                  ))}
                </nav>
              )}

              {shopId === 'about' && (
                <div className="space-y-3 border-t border-slate-900/12 pt-4 text-xs dark:border-white/12">
                  <div>
                    <span className="block text-slate-400 dark:text-slate-500">Based in</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">{PROFILE.location}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 dark:text-slate-500">Open to</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">
                      UI/UX Design, UAT & Testing
                    </span>
                  </div>
                </div>
              )}

              {shopId === 'build' && (
                <div className="border-t border-slate-900/12 pt-4 text-xs leading-relaxed text-slate-600 dark:border-white/12 dark:text-slate-400">
                  <p>{BUILD_PROJECTS.length} documented builds across Laravel, Tailwind CSS, and Python.</p>
                </div>
              )}

              {shopId === 'contact' && (
                <div className="border-t border-slate-900/12 pt-4 text-xs leading-relaxed text-slate-600 dark:border-white/12 dark:text-slate-400">
                  <p>Remote-friendly opportunities in Malaysia &amp; worldwide.</p>
                </div>
              )}
            </aside>

            {/* Right Main Editorial Reading Pane */}
            <div className="min-w-0 md:border-l md:border-slate-900/12 md:pl-10 dark:md:border-white/12">
              {shopId === 'about' && (
                <div className="space-y-10">
                  <div>
                    <h3 className="text-2xl font-semibold leading-snug tracking-tight text-slate-950 sm:text-[26px] dark:text-white" style={{ textWrap: 'balance' }}>
                      {PROFILE.name} — bridging user-centered design and careful software testing.
                    </h3>
                    <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.7] text-slate-700 dark:text-slate-300">
                      {PROFILE.bio}
                    </p>
                  </div>

                  {/* Services spec list */}
                  <section className="border-t border-slate-900/12 pt-7 dark:border-white/12">
                    <h4 className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Services &amp; Focus
                    </h4>
                    <div className="mt-4 divide-y divide-slate-900/10 dark:divide-white/10">
                      {PROFILE.services.map((svc, idx) => (
                        <div
                          key={svc.title}
                          className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[190px_1fr] sm:gap-6"
                        >
                          <h5 className="text-sm font-semibold text-slate-950 dark:text-white">
                            <span className="mr-2 font-mono text-[11px] font-normal text-slate-400">
                              0{idx + 1}
                            </span>
                            {svc.title}
                          </h5>
                          <p className="text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                            {svc.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Toolkit ledger */}
                  <section className="border-t border-slate-900/12 pt-7 dark:border-white/12">
                    <h4 className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Toolkit
                    </h4>
                    <dl className="mt-4 space-y-3 text-[13.5px]">
                      <div className="grid gap-1 sm:grid-cols-[140px_1fr]">
                        <dt className="font-medium text-slate-950 dark:text-white">Design &amp; Art</dt>
                        <dd className="text-slate-600 dark:text-slate-300">{PROFILE.skills.design.join(', ')}</dd>
                      </div>
                      <div className="grid gap-1 sm:grid-cols-[140px_1fr]">
                        <dt className="font-medium text-slate-950 dark:text-white">Testing &amp; QA</dt>
                        <dd className="text-slate-600 dark:text-slate-300">{PROFILE.skills.testing.join(', ')}</dd>
                      </div>
                      <div className="grid gap-1 sm:grid-cols-[140px_1fr]">
                        <dt className="font-medium text-slate-950 dark:text-white">Development</dt>
                        <dd className="text-slate-600 dark:text-slate-300">{PROFILE.skills.dev.join(', ')}</dd>
                      </div>
                    </dl>
                  </section>

                  {/* Minimal FAQ Accordion */}
                  <section className="border-t border-slate-900/12 pt-7 dark:border-white/12">
                    <h4 className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Common Questions
                    </h4>
                    <div className="mt-3 divide-y divide-slate-900/10 dark:divide-white/10">
                      {FAQS.map((faq, idx) => {
                        const isOpen = openFaqIdx === idx;
                        return (
                          <div key={faq.question} className="py-3.5">
                            <button
                              type="button"
                              onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                              className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-slate-950 focus-visible:outline-none dark:text-white"
                            >
                              <span>{faq.question}</span>
                              {isOpen ? (
                                <Minus className="h-4 w-4 shrink-0 text-slate-400" />
                              ) : (
                                <Plus className="h-4 w-4 shrink-0 text-slate-400" />
                              )}
                            </button>
                            {isOpen && (
                              <p className="mt-2 max-w-[58ch] text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                                {faq.answer}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* Links */}
                  <section className="flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-900/12 pt-6 dark:border-white/12">
                    {PROFILE.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-[13px] font-medium text-slate-900 underline decoration-slate-900/25 underline-offset-4 hover:decoration-slate-950 dark:text-slate-100 dark:decoration-white/25 dark:hover:decoration-white"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ))}
                  </section>
                </div>
              )}

              {shopId === 'experience' && (
                <div className="divide-y divide-slate-900/12 dark:divide-white/12">
                  {filteredExp.map((exp) => (
                    <article
                      key={exp.id}
                      className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[130px_1fr] sm:gap-6"
                    >
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="block font-medium text-slate-700 dark:text-slate-300">
                          {exp.category}
                        </span>
                        <span className="mt-0.5 block">{exp.timeframe}</span>
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                          {exp.role}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {exp.organization}
                        </p>
                        <p className="mt-2.5 text-[14px] leading-[1.68] text-slate-700 dark:text-slate-300">
                          {exp.summary}
                        </p>
                        <ul className="mt-3 space-y-1 text-[13px] text-slate-600 dark:text-slate-300/90">
                          {exp.deliverables.map((d, i) => (
                            <li key={i} className="grid grid-cols-[14px_1fr] gap-2">
                              <span className="text-slate-400" aria-hidden="true">–</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {shopId === 'uiux' && (
                <div>
                  {filteredUiux.map((project, idx) => (
                    <EditorialProjectRow key={project.id} project={project} index={idx} />
                  ))}
                </div>
              )}

              {shopId === 'build' && (
                <div>
                  {BUILD_PROJECTS.map((project, idx) => (
                    <EditorialProjectRow key={project.id} project={project} index={idx} />
                  ))}
                </div>
              )}

              {shopId === 'creative' && (
                <div>
                  {filteredCreative.map((project, idx) => (
                    <EditorialProjectRow key={project.id} project={project} index={idx} />
                  ))}
                </div>
              )}

              {shopId === 'contact' && (
                <div className="space-y-9">
                  <div>
                    <h3 className="text-2xl font-semibold leading-snug tracking-tight text-slate-950 dark:text-white" style={{ textWrap: 'balance' }}>
                      Let’s build or test something thoughtful together.
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-[14.5px] leading-[1.68] text-slate-600 dark:text-slate-300">
                      Open to full-time roles in UI/UX Design, UAT, and Manual or Automation Testing — plus freelance web design, illustration, and video projects.
                    </p>
                  </div>

                  {/* Direct typographic links ledger */}
                  <div className="divide-y divide-slate-900/10 border-y border-slate-900/12 dark:divide-white/10 dark:border-white/12">
                    {PROFILE.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-3 text-sm font-medium text-slate-900 transition-colors hover:text-slate-600 dark:text-slate-100 dark:hover:text-emerald-300"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ))}
                  </div>

                  {/* Minimal underline-input message composer */}
                  <div>
                    <h4 className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Quick Note Draft
                    </h4>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Saved locally in your browser — copy it to send on LinkedIn or email.
                    </p>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <label className="block text-xs text-slate-500 dark:text-slate-400">
                        Your name
                        <input
                          type="text"
                          value={draft.name}
                          onChange={(e) => onUpdateDraft({ name: e.target.value })}
                          placeholder="Aina Rahman"
                          className="mt-1 w-full border-b border-slate-900/25 bg-transparent py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none dark:border-white/25 dark:text-white dark:focus:border-emerald-400"
                        />
                      </label>
                      <label className="block text-xs text-slate-500 dark:text-slate-400">
                        Your email
                        <input
                          type="email"
                          value={draft.email}
                          onChange={(e) => onUpdateDraft({ email: e.target.value })}
                          placeholder="you@company.com"
                          className="mt-1 w-full border-b border-slate-900/25 bg-transparent py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none dark:border-white/25 dark:text-white dark:focus:border-emerald-400"
                        />
                      </label>
                    </div>
                    <label className="mt-5 block text-xs text-slate-500 dark:text-slate-400">
                      Topic
                      <select
                        value={draft.service}
                        onChange={(e) => onUpdateDraft({ service: e.target.value })}
                        className="mt-1 w-full border-b border-slate-900/25 bg-[#fbfaf6] py-2 text-sm text-slate-950 focus:border-slate-950 focus:outline-none dark:border-white/25 dark:bg-[#111424] dark:text-white dark:focus:border-emerald-400"
                      >
                        <option>UI/UX Design</option>
                        <option>UAT / Software Testing Role</option>
                        <option>Website Design</option>
                        <option>Illustration / Print Design</option>
                        <option>Video Editing</option>
                        <option>Just saying hello</option>
                      </select>
                    </label>
                    <label className="mt-5 block text-xs text-slate-500 dark:text-slate-400">
                      Message
                      <textarea
                        rows={3}
                        value={draft.message}
                        onChange={(e) => onUpdateDraft({ message: e.target.value })}
                        placeholder="Write a brief note..."
                        className="mt-1 w-full resize-none border-b border-slate-900/25 bg-transparent py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none dark:border-white/25 dark:text-white dark:focus:border-emerald-400"
                      />
                    </label>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border-2 border-slate-950 bg-slate-950 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy message'}</span>
                      </button>
                      <a
                        href="https://www.linkedin.com/in/nur-liyana-aris/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 underline underline-offset-4 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                      >
                        <span>Message on LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Minimal Footer Shop Stepper */}
        <div className="flex items-center justify-between gap-4 border-t border-slate-900/12 px-5 py-3 text-xs sm:px-8 dark:border-white/12">
          <button
            type="button"
            onClick={() => onSelectShop(prevShop.id)}
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{prevShop.name}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectShop(nextShop.id)}
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <span>{nextShop.name}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
