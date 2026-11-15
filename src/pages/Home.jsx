import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../hooks/useLang.jsx'
import { experiences } from '../data/experience'
import { projects } from '../data/projects'
import { scrollToSection } from '../utils/scroll'

// ─── Section header ───────────────────────────────────────────────────────────
function SectionHeader({ number, title, subtitle }) {
  return (
    <div className="mb-12 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <FadeIn>
        <div>
          <span className="pixel-index">SECTION / {number}</span>
          <h2 className="text-3xl md:text-4xl font-semibold text-navy-700 mt-4 tracking-[-0.04em]">{title}</h2>
        </div>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={72}>
          <p className="text-navy-400 text-sm md:text-right max-w-sm">{subtitle}</p>
        </FadeIn>
      )}
    </div>
  )
}

// ─── Fade-in wrapper ──────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const location = useLocation()
  const targetSection = location.state?.scrollTo
  const revealDelay = Math.min(delay, 80)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (targetSection && el.closest('section')?.id === targetSection) {
      el.style.opacity = 1
      el.style.transform = 'translateY(0)'
      return
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) {
      el.style.opacity = 1
      el.style.transform = 'translateY(0)'
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.style.opacity = 1; el.style.transform = 'translateY(0)'; obs.disconnect() } },
      { threshold: 0.01, rootMargin: '60% 0px 60% 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [targetSection])
  return (
    <div ref={ref} className={className}
      style={{
        opacity: targetSection ? 1 : 0.72,
        transform: targetSection ? 'translateY(0)' : 'translateY(10px)',
        transition: targetSection
          ? 'none'
          : `opacity 0.3s ease ${revealDelay}ms, transform 0.3s ease ${revealDelay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────
function AboutSection({ lang }) {
  const base = import.meta.env.BASE_URL
  const isZh = lang === 'zh'
  return (
    <section id="about" className="mission-hero flex items-center py-14 md:py-20">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1.06fr_.94fr] items-center gap-10 lg:gap-14">
        <div className="min-w-0 relative z-10">
          <FadeIn>
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <span className="mission-kicker">AI PRODUCT MANAGER</span>
              <span className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.12em] text-navy-400/70">
                <span className="status-dot" /> OPEN TO OPPORTUNITIES
              </span>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="hero-title text-[clamp(4rem,9vw,7.6rem)] font-semibold text-navy-700 leading-[0.82] mb-8">
              KIRA<br /><span className="electric">WANG</span><span className="text-[#2672ff]">.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-navy-600 text-lg md:text-xl font-medium max-w-2xl mb-5 leading-relaxed tracking-[-0.02em]">
              {isZh
                ? '设计 Agent 系统，也设计让系统真正创造价值的产品闭环。'
                : 'I design agent systems—and the product loops that make them create real value.'}
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="text-navy-400 text-sm md:text-base max-w-2xl leading-relaxed mb-9">
              {isZh
                ? '习惯用产品思维发现问题、拆解路径，再借助 AI 工具把想法做成真实可用的产品——从 0 到 1 的过程本身，就是我最享受的事。随时欢迎实习机会，也期待各种有趣的合作。'
                : 'I think in product frameworks and build with AI. From spotting the right problem to shipping something real, I use AI as a co-builder to collapse the distance between idea and product — fast. Always open to internships and cool collabs.'}
            </p>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <button
                onClick={() => scrollToSection('projects')}
                className="electric-button px-6 py-3 rounded-md text-xs font-semibold transition-all duration-200 tracking-[0.08em]"
              >
                {isZh ? '查看项目系统 →' : 'EXPLORE SYSTEMS →'}
              </button>
              <a
                href={`${base}resume.pdf`}
                download
                className="ghost-button px-6 py-3 rounded-md text-navy-600 text-xs font-semibold
                           hover:border-[#2c78ff] hover:text-white transition-colors duration-200 tracking-[0.08em]"
              >
                {isZh ? '下载简历 ↓' : 'DOWNLOAD CV ↓'}
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={500}>
            <div className="grid grid-cols-3 max-w-xl border-y border-cream-300/80">
              {[
                ['0→1', isZh ? '产品落地' : 'Product Builder'],
                ['AI × PM', isZh ? '复合能力' : 'Hybrid Practice'],
                ['GLOBAL', isZh ? '跨市场视角' : 'Market Mindset'],
              ].map(([value, label]) => (
                <div key={label} className="py-4 pr-3 border-r last:border-r-0 border-cream-300/80">
                  <p className="text-navy-700 font-mono text-sm md:text-base font-semibold">{value}</p>
                  <p className="text-navy-400 text-[10px] uppercase tracking-[0.1em] mt-1">{label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={180} className="relative z-10">
          <div className="mission-panel rounded-xl overflow-hidden">
            <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-cream-300/70">
              <div className="flex items-center gap-2">
                <span className="status-dot" />
                <span className="font-mono text-[10px] tracking-[0.14em] text-navy-500">OPERATOR PROFILE</span>
              </div>
              <span className="font-mono text-[10px] text-navy-400">KIRA / AI PM</span>
            </div>

            <div className="relative z-10 p-4 md:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-[1.08fr_.92fr] gap-4 mb-5">
                <div className="console-photo profile-photo rounded-lg h-[280px] sm:h-[340px] border border-cream-300/70">
                  <img src={`${base}images/ProfilePhoto.jpg`} alt="Kira Wang" />
                  <div className="absolute bottom-3 left-3 z-10 font-mono text-[10px] tracking-[0.12em] text-white/85">KIRA WANG / 01</div>
                </div>
                <div className="flex flex-col justify-between py-1 min-w-0">
                  <div>
                    <p className="font-mono text-[10px] text-[#a9c2ff] tracking-[0.14em] mb-2">PRODUCT × AGENT × EVALUATION</p>
                    <h2 className="text-navy-700 text-lg sm:text-xl font-semibold tracking-[-0.03em] leading-tight">
                      {isZh ? '把复杂 AI 能力变成可用产品' : 'Turning complex AI into usable products'}
                    </h2>
                    <p className="text-navy-400 text-xs leading-relaxed mt-3">
                      {isZh
                        ? '从问题定义、Agent 架构与评测体系，到跨团队协作和最终上线。'
                        : 'From problem framing and agent architecture to evaluation, collaboration, and launch.'}
                    </p>
                  </div>
                  <div className="space-y-2 mt-5">
                    {[
                      ['01', isZh ? 'Agent 系统设计' : 'Agent Systems'],
                      ['02', isZh ? '评测与 RCA' : 'Evaluation & RCA'],
                      ['03', isZh ? '产品交付与上线' : 'Product Delivery'],
                    ].map(([step, label]) => (
                      <div key={step} className="capability-row">
                        <span>{step}</span>
                        <strong>{label}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="tech-stack-block">
                <p className="font-mono text-[10px] tracking-[0.16em] text-navy-400 mb-3">
                  {isZh ? '技术栈 / 方法论' : 'STACK / METHODS'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'MULTIMODAL LLM', 'AGENT WORKFLOW', 'PROMPT ENGINEERING',
                    'MULTILINGUAL RAG', 'WEB SEARCH', 'OFFLINE EVAL', 'HUMAN RCA', 'AUTO RCA LOOP',
                  ].map(tag => (
                    <span key={tag} className="tech-chip">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ─── Experience ───────────────────────────────────────────────────────────────
function ExperienceSection({ t, lang }) {
  const items = experiences.filter(e => e.typeEn !== 'Education')

  return (
    <section id="experience" className="py-24">
      <SectionHeader
        number="01"
        title={t.experience.title}
        subtitle={lang === 'zh' ? '工作与实习经历' : 'Work & Internship'}
      />
      <div className="space-y-5">
        {items.map((exp, i) => (
          <FadeIn key={exp.id} delay={216 + i * 120}>
            <ExperienceCard exp={exp} lang={lang} />
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function ExperienceCard({ exp, lang }) {
  const isZh = lang === 'zh'
  const bullets = isZh ? exp.bulletsZh : exp.bulletsEn
  const tags = isZh ? exp.tagsZh : exp.tagsEn
  const location = isZh ? exp.locationZh : exp.locationEn
  const showTags = exp.typeEn !== 'Education' && tags?.length > 0
  return (
    <div className="mission-card group rounded-xl border bg-cream-50
                    hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
      <div className="flex">
        <div
          className="w-1 flex-shrink-0 transition-colors duration-300"
          style={{
            background: `linear-gradient(180deg, ${exp.color}, color-mix(in srgb, ${exp.color} 64%, #4b63d8))`,
            boxShadow: `0 0 18px color-mix(in srgb, ${exp.color} 34%, transparent)`,
          }}
        />
        <div className="p-6 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-sm border border-[#2c78ff]/25 bg-[#143779]/20 text-[#84a8ff]">
                  {isZh ? exp.typeZh : exp.typeEn}
                </span>
                <span className="text-navy-400/60 text-xs font-mono">{exp.period}</span>
              </div>
              <h3 className="text-navy-700 font-bold text-lg">{isZh ? exp.orgZh : exp.orgEn}</h3>
              <p className="text-navy-500 text-sm mt-0.5">{isZh ? exp.roleZh : exp.roleEn}</p>
            </div>
            {location && <span className="text-navy-400 text-xs mt-1">📍 {location}</span>}
          </div>
          {bullets?.length > 0 && (
            <ul className="space-y-2 mb-4">
              {bullets.map((b, i) => (
                <li key={i} className="flex gap-2 text-sm text-navy-500 leading-relaxed">
                  <span
                    className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2"
                    style={{
                      backgroundColor: exp.color,
                      boxShadow: `0 0 8px color-mix(in srgb, ${exp.color} 48%, transparent)`,
                    }}
                  />
                  <span>
                    {typeof b === 'string' ? b : (
                      <><strong className="text-navy-700 font-semibold">{b.title}{isZh ? '：' : ': '}</strong>{b.desc}</>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {showTags && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-1 rounded-sm border border-[#7594ff]/35 bg-[#2947ad]/35 text-[#d9e4ff]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Education ────────────────────────────────────────────────────────────────
function EducationSection({ lang }) {
  const items = experiences.filter(e => e.typeEn === 'Education')
  return (
    <section id="education" className="py-24">
      <SectionHeader
        number="02"
        title={lang === 'zh' ? '教育背景' : 'Education'}
        subtitle={lang === 'zh' ? '学术经历与成就' : 'Academic background & achievements'}
      />
      <div className="space-y-5">
        {items.map((exp, i) => (
          <FadeIn key={exp.id} delay={216 + i * 120}>
            <ExperienceCard exp={exp} lang={lang} />
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function ProjectsSection({ t, lang }) {
  const isZh = lang === 'zh'
  return (
    <section id="projects" className="py-24">
      <SectionHeader number="03" title={t.projects.title} subtitle={isZh ? '将创意转化为真实产品' : 'Turning ideas into real products'} />
      <div className="space-y-5">
        {projects.map((p, i) => (
          <FadeIn key={p.id} delay={216 + i * 120}>
            <ProjectCard p={p} isZh={isZh} index={i} />
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ p, isZh, index }) {
  const base = import.meta.env.BASE_URL
  const metrics = (isZh
    ? (p.cardMetricsZh || p.metricsZh)
    : (p.cardMetricsEn || p.metricsEn))?.slice(0, 2) || []
  const btnCls = "inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-[10px] font-mono tracking-wider border border-navy-400/30 text-navy-600 hover:border-[#2c78ff] hover:text-white hover:bg-[#1a67ff]/10 transition-colors"

  return (
    <div className="mission-card group rounded-xl border
                     hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
      <div className="flex flex-col sm:flex-row items-stretch">

        {/* Left: text content */}
        <div className="flex-1 p-6 md:p-8 min-w-0 relative z-10">
          <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[11px] text-[#9bb9ff]">CASE / {String(index + 1).padStart(2, '0')}</span>
            <span className="w-8 h-px bg-cream-300" />
            <span className="text-[11px] font-mono text-navy-400">{p.year}</span>
          </div>
          <h3 className="text-xl md:text-2xl font-semibold text-navy-700 mb-2 leading-snug tracking-[-0.03em]">
            {isZh ? p.titleZh : p.titleEn}
          </h3>
          <p className="text-navy-500 text-sm mb-4 leading-relaxed">
            {isZh ? p.taglineZh : p.taglineEn}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {(isZh ? p.tagsZh : p.tagsEn).map(tag => (
              <span key={tag} className="text-[10px] px-2.5 py-1 rounded-sm font-mono tracking-wide border border-[#9bb2ff]/30 bg-[#4a67db]/22 text-[#d7e1ff]">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={`/projects/${p.id}`} className={btnCls}>
              {isZh ? '查看项目 →' : 'View Project →'}
            </Link>
            {p.prdPath && (
              <a href={`${base}${p.prdPath}`} target="_blank" rel="noopener noreferrer" className={btnCls}>
                {isZh ? '查看 PRD ↗' : 'View PRD ↗'}
              </a>
            )}
            {p.promoVideo && (
              <a href={p.promoVideo} target="_blank" rel="noopener noreferrer" className={btnCls}>
                ▶ {isZh ? '观看推广视频' : 'View Promotion Video'}
              </a>
            )}
          </div>
        </div>

        {/* Right: compact key outcomes */}
        {metrics.length > 0 && <Link to={`/projects/${p.id}`}
          className="project-outcomes flex w-full sm:w-44 flex-col flex-shrink-0 p-5 border-t sm:border-t-0 sm:border-l border-cream-300/80 bg-[#1d39b0]/45 relative z-10">
          <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6">
            <span className="font-mono text-[10px] tracking-[0.12em] text-navy-400">{isZh ? '关键成果' : 'OUTCOMES'}</span>
            {p.iconImage ? (
              <img src={`${base}${p.iconImage}`} alt=""
                className="object-contain opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                style={{ height: 42, width: 42 }} />
            ) : (
              <span className="text-3xl opacity-70 group-hover:scale-105 transition-transform duration-500">{p.emoji}</span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:block sm:space-y-4">
            {metrics.map(metric => (
              <div key={metric.label} className="border-t border-cream-300/70 pt-3">
                <p className="font-mono text-lg text-navy-700 font-medium leading-none">{metric.value}</p>
                <p className="text-[11px] uppercase tracking-[0.06em] text-navy-400 mt-2 leading-snug">{metric.label}</p>
              </div>
            ))}
          </div>
        </Link>}

      </div>
    </div>
  )
}

// ─── Explore Me ───────────────────────────────────────────────────────────────
function ExploreMeSection({ t, lang }) {
  const isZh = lang === 'zh'
  const strengths = t.explore.strengths.items
  const strengthIcons = ['🔗', '🎯', '⚡', '✨']

  return (
    <section id="explore" className="py-24 pb-32">
      <SectionHeader
        number="04"
        title={t.explore.title}
        subtitle={isZh ? '多维度的我' : 'A multidimensional portrait'}
      />

      {/* Strengths grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {strengths.map((s, i) => (
          <FadeIn key={i} delay={216 + i * 120}>
            <div className="mission-card p-5 rounded-xl border bg-cream-50
                            hover:-translate-y-0.5 transition-all duration-300">
              <span className="text-xl mb-3 block">{strengthIcons[i]}</span>
              <h4 className="text-navy-700 font-semibold mb-1.5 text-sm">{s.title}</h4>
              <p className="text-navy-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Sub-page links */}
      <FadeIn delay={200}>
        <p className="text-navy-400/70 text-sm mb-5">
          {isZh ? '深入了解' : 'Dive deeper'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/explore/hobbies"
            className="mission-card group flex items-center gap-4 p-5 rounded-xl border bg-cream-50
                       hover:-translate-y-0.5 transition-all duration-300"
          >
            <span className="text-3xl">🎸</span>
            <div className="flex-1">
              <h4 className="text-navy-700 font-semibold mb-0.5">
                {isZh ? '兴趣爱好' : 'Hobbies'}
              </h4>
              <p className="text-navy-400 text-xs">
                {isZh ? '篮球、滑雪、电吉他、摄影...' : 'Basketball, skiing, guitar, photography...'}
              </p>
            </div>
            <span className="text-navy-400/40 group-hover:text-navy-600 group-hover:translate-x-1 transition-all duration-200">→</span>
          </Link>

          <Link to="/explore/world"
            className="mission-card group flex items-center gap-4 p-5 rounded-xl border bg-cream-50
                       hover:-translate-y-0.5 transition-all duration-300"
          >
            <span className="text-3xl">🌍</span>
            <div className="flex-1">
              <h4 className="text-navy-700 font-semibold mb-0.5">
                {isZh ? '环游世界足迹' : 'World Footprint'}
              </h4>
              <p className="text-navy-400 text-xs">
                {isZh ? '17 个国家 / 地区的故事' : '17 countries & territories'}
              </p>
            </div>
            <span className="text-navy-400/40 group-hover:text-navy-600 group-hover:translate-x-1 transition-all duration-200">→</span>
          </Link>
        </div>
      </FadeIn>
    </section>
  )
}

// ─── Home ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const { t, lang } = useLang()

  return (
    <div className="max-w-6xl mx-auto px-6">
      <AboutSection lang={lang} />
      <div className="section-rule" />
      <ExperienceSection t={t} lang={lang} />
      <div className="section-rule" />
      <EducationSection lang={lang} />
      <div className="section-rule" />
      <ProjectsSection t={t} lang={lang} />
      <div className="section-rule" />
      <ExploreMeSection t={t} lang={lang} />
    </div>
  )
}
