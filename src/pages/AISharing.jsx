import { useEffect, useState } from 'react'
import { useLang } from '../hooks/useLang.jsx'

const copy = {
  zh: {
    meta: 'AI CAREER FIELD NOTES · 2026',
    title: ['从一门课开始，', '走进 AI 产品'],
    lead: '一条非 CS 背景的 AI PM 探索路径：看懂行业、找到切口，再把应用做深。',
    heroTags: ['3 段 AI 实习', '3 类产品层级', '1 条持续进化的路径'],
    nav: ['起点', '行业地图', '我的经历', '职业路径', '行动建议'],
    origin: {
      eyebrow: '01 · THE STARTING POINT', title: '为什么大二就选择 AI？',
      body: '两年前，AI 还没有今天这样普及，但新应用已经不断出现。对新事物的好奇，让我把职业方向提前押在 AI 上。',
      reasons: [
        ['进入行业', '为第一段 AI 实习补齐技术认知'],
        ['证明能力', '用一个真实项目替代“我对 AI 感兴趣”'],
        ['准备深造', '为未来申请 AI 相关硕士打下课程基础'],
      ],
      note: '当时的选择不需要完美，只需要让我开始积累。',
    },
    industry: {
      eyebrow: '02 · INDUSTRY INSIGHTS', title: 'AI PM 不是一种岗位，而是一张坐标系',
      intro: '判断一个岗位，至少要同时看三个维度：产品位于哪一层、服务谁、扎进哪个行业。',
      headers: ['产品层级', '核心问题', '典型工作', '适合的切入方式'],
      rows: [
        ['应用层', '如何把 AI 变成用户真正使用的产品', '需求、交互、Prompt、Agent、评测、商业化', '最适合新人；传统产品能力可迁移'],
        ['平台层', '如何让团队更高效地开发和迭代 AI', '模型接入、Prompt 平台、Agent 工作流、评测、MLOps', '需要更强的技术理解和开发者视角'],
        ['基础设施层', '如何让模型更快、更稳、更低成本地运行', 'GPU 调度、训练、推理优化、部署', '技术门槛最高，偏系统与工程'],
      ],
      axes: [
        ['关系', 'AI 增强型 / AI Native', '拿掉 AI 后，产品是否还成立？'],
        ['用户', 'ToC / ToB / 内部平台', '最终服务的是消费者、企业还是研发团队？'],
        ['行业', '医疗 / 法律 / 搜广推…', 'AI 进入了哪条真实业务链路？'],
      ],
      vertical: '通用模型越来越易得，真正稀缺的是把 AI 放进医疗、法律、金融、教育或搜广推的具体流程。',
    },
    experience: {
      eyebrow: '03 · MY EXPERIENCE', title: '三段经历，三个观察窗口',
      intro: '它们不是重复的“AI 实习”，而是分别让我看到应用、AI Native 与平台的不同产品逻辑。',
      items: [
        { no: '01', org: '美团医药健康', type: '应用层 × ToC × 医疗', title: '把 AI 放进真实服务闭环', desc: 'AI 的价值不止是回答健康问题，而是连接咨询、购药、问诊、预约和履约。', insight: '启示：单点功能的上限有限；行业流程、数据和服务闭环才构成壁垒。', tone: 'mint' },
        { no: '02', org: 'Lalamove', type: '应用层 × AI Native × Agent', title: '设计人和 AI 的协作方式', desc: '谈判 Agent 需要理解上下文、制定策略、推进任务，并明确什么时候由人接管。', insight: '启示：核心从“调用模型”变成任务设计、决策边界和信任机制。', tone: 'violet' },
        { no: '03', org: 'TikTok', type: '平台层 × 搜广推 × 内部团队', title: '让 AI 迭代成为可复用系统', desc: '搭建 Human RCA 平台与 Prompt Editor，统一模型输出、人工标注、多模态证据和错误分析。', insight: '启示：平台 PM 的价值，是把分散的模型、数据、反馈和实验组织成生产系统。', tone: 'blue' },
      ],
      ttSplit: ['搜索相关性审核 Agent', '应用型 AI 能力'],
      ttPlatform: ['Human RCA + Prompt Editor', '平台型 AI 产品'],
    },
    career: {
      eyebrow: '04 · CAREER PATH', title: '应用层是起点，不是能力边界',
      start: ['现实入口', '应用层 AI PM', '用户研究、需求分析和产品设计能力可以迁移，但门槛较低、竞争激烈，单点应用也容易触顶。'],
      paths: [
        ['做深', '垂直领域 + AI', 'AI + 搜广推 / 医疗', '用行业知识、业务指标、数据与流程建立壁垒。'],
        ['做新', '走向 AI Native', '定义人机交互范式', '设计信任、不确定性、记忆、工具调用与人机边界。'],
        ['做底', '转向平台型 AI PM', '技术能力 + 开发者体验', '理解模型、RAG、Agent、评测、部署、成本与稳定性。'],
      ],
      formula: ['我的方向', '应用层入口', '垂直领域壁垒', 'AI Native 产品方向', '平台能力延展'],
    },
    playbook: {
      eyebrow: '05 · FIRST INTERNSHIP PLAYBOOK', title: '第一段 AI 实习，如何找到切口？',
      steps: [
        ['01', '先匹配场景', '没有实习时，项目与岗位的场景匹配尤其重要。我的 AI+医疗课程项目，直接帮助我拿到美团医药健康 AIPM offer。'],
        ['02', '把项目讲立体', 'Personal website 可以展示简历放不下的流程、架构和判断，也能把零散经历串成一条故事线。'],
        ['03', '多渠道获取机会', '官网是基础，也关注微信 JD 群和小红书交接帖；关键是持续投递和快速迭代材料。'],
      ],
      cta: '查看我的 Personal Website',
    },
    advice: {
      eyebrow: '06 · NOTE TO MY YOUNGER SELF', title: '如果回到大二，我会先做两件事',
      cards: [
        ['能力上', '尽早补齐硬课', '如果计划申请更 hard-core 的 AI 项目，尽早修 Machine Learning、Data Structures、C / Java、Linear Algebra 等课程。'],
        ['心态上', '别用别人的时间表惩罚自己', '经历不多并不可怕。把一段经历做深、吃透，并形成自己的判断，同样可以获得很多机会。该享受生活的时候，就去享受生活。'],
      ],
      quote: '所有问题，最后都能 figure out。',
    },
    footer: 'AI Career Sharing · Kira Wang',
  },
  en: {
    meta: 'AI CAREER FIELD NOTES · 2026',
    title: ['One course led me', 'into AI product'],
    lead: 'A non-CS path into AI product management: map the industry, find an entry point, then build depth.',
    heroTags: ['3 AI internships', '3 product layers', '1 evolving path'],
    nav: ['Origin', 'Industry Map', 'Experience', 'Career Path', 'Playbook'],
    origin: {
      eyebrow: '01 · THE STARTING POINT', title: 'Why did I choose AI in my second year?',
      body: 'Two years ago, AI was far less widespread, but new applications were already emerging. Curiosity pushed me to commit early and start accumulating evidence.',
      reasons: [
        ['Enter the field', 'Build enough technical literacy for my first AI internship'],
        ['Prove capability', 'Replace “I like AI” with a working project'],
        ['Prepare for graduate study', 'Build an academic foundation for an AI-related master’s'],
      ],
      note: 'The choice did not have to be perfect. It only had to get me moving.',
    },
    industry: {
      eyebrow: '02 · INDUSTRY INSIGHTS', title: 'AI PM is a coordinate system, not one job',
      intro: 'Read every role through at least three lenses: product layer, target user, and vertical domain.',
      headers: ['Product layer', 'Core question', 'Typical work', 'Entry profile'],
      rows: [
        ['Application', 'How do we turn AI into a product people use?', 'Needs, interaction, prompts, agents, evaluation, monetization', 'Most accessible; classic PM skills transfer well'],
        ['Platform', 'How do teams build and improve AI more efficiently?', 'Model access, prompt platforms, agent workflows, evaluation, MLOps', 'Requires technical depth and a developer mindset'],
        ['Infrastructure', 'How do models run faster, safer, and cheaper?', 'GPU scheduling, training, inference optimization, deployment', 'Highest technical bar; systems and engineering heavy'],
      ],
      axes: [
        ['Relationship', 'AI-enhanced / AI-native', 'Would the product still exist without AI?'],
        ['User', 'B2C / B2B / Internal platform', 'Who ultimately uses the product?'],
        ['Domain', 'Healthcare / Legal / Search & Rec…', 'Which real workflow does AI enter?'],
      ],
      vertical: 'Foundation models are becoming easier to access. The scarce skill is embedding AI into real workflows in healthcare, legal, finance, education, or search and recommendation.',
    },
    experience: {
      eyebrow: '03 · MY EXPERIENCE', title: 'Three roles, three windows into AI product',
      intro: 'They were not three versions of the same internship. Each exposed a different product logic: application, AI-native, and platform.',
      items: [
        { no: '01', org: 'Meituan Healthcare', type: 'Application × B2C × Healthcare', title: 'Embed AI in a service loop', desc: 'The value is not just answering health questions, but connecting consultation, medication, appointments, and fulfillment.', insight: 'Lesson: single features hit ceilings; domain workflows, data, and delivery create defensibility.', tone: 'mint' },
        { no: '02', org: 'Lalamove', type: 'Application × AI-native × Agent', title: 'Design human–AI collaboration', desc: 'A negotiation agent must understand context, form strategies, advance the task, and know when a human should take over.', insight: 'Lesson: the core shifts from model access to task design, decision boundaries, and trust.', tone: 'violet' },
        { no: '03', org: 'TikTok', type: 'Platform × Search & Rec × Internal', title: 'Turn iteration into reusable infrastructure', desc: 'I built a Human RCA platform and Prompt Editor that unified model output, labels, multimodal evidence, and error analysis.', insight: 'Lesson: platform PMs turn fragmented models, data, feedback, and experiments into a production system.', tone: 'blue' },
      ],
      ttSplit: ['Search Relevance Review Agent', 'Application AI capability'],
      ttPlatform: ['Human RCA + Prompt Editor', 'Platform AI product'],
    },
    career: {
      eyebrow: '04 · CAREER PATH', title: 'Application is an entry point, not a ceiling',
      start: ['Practical entry', 'Application AI PM', 'Research, problem framing, and product design transfer well—but entry barriers are lower, competition is intense, and narrow applications can plateau.'],
      paths: [
        ['Go deep', 'Vertical domain + AI', 'Search & Rec / Healthcare', 'Build moats through domain knowledge, metrics, data, and workflows.'],
        ['Go native', 'Move toward AI-native', 'Define new interaction paradigms', 'Design trust, uncertainty, memory, tool use, and human–AI boundaries.'],
        ['Go foundational', 'Become a platform AI PM', 'Technical depth + developer experience', 'Understand models, RAG, agents, evaluation, deployment, cost, and reliability.'],
      ],
      formula: ['My direction', 'Application entry', 'Vertical moat', 'AI-native product direction', 'Platform capability'],
    },
    playbook: {
      eyebrow: '05 · FIRST INTERNSHIP PLAYBOOK', title: 'How do you find the first opening?',
      steps: [
        ['01', 'Match the scenario', 'Before your first internship, project-to-role fit matters most. My AI healthcare course project directly helped me win the Meituan Healthcare AIPM offer.'],
        ['02', 'Make projects tangible', 'A personal website shows flows, architecture, and judgment that a résumé cannot—and turns scattered work into a coherent story.'],
        ['03', 'Use multiple channels', 'Start with career sites, then monitor WeChat JD groups and handover posts on Xiaohongshu. Keep applying and iterating your materials.'],
      ],
      cta: 'View my personal website',
    },
    advice: {
      eyebrow: '06 · NOTE TO MY YOUNGER SELF', title: 'If I returned to year two, I would do two things first',
      cards: [
        ['Skills', 'Take quantitative courses early', 'For hard-core AI programs, take Machine Learning, Data Structures, C / Java, and Linear Algebra as early as possible.'],
        ['Mindset', 'Do not live by someone else’s timeline', 'Few experiences are not fatal. Go deep on what you have and form your own judgment. Opportunities still come—and life is worth enjoying along the way.'],
      ],
      quote: 'In the end, every problem can be figured out.',
    },
    footer: 'AI Career Sharing · Kira Wang',
  },
}

function SectionTitle({ section }) {
  return (
    <header className="share-section-heading">
      <p>{section.eyebrow}</p>
      <h2>{section.title}</h2>
      {section.intro && <div>{section.intro}</div>}
    </header>
  )
}

export default function AISharing() {
  const { lang, toggle } = useLang()
  const t = copy[lang]
  const [active, setActive] = useState('origin')

  useEffect(() => {
    document.title = lang === 'zh' ? 'AI 产品职业路径分享 · Kira Wang' : 'AI Product Career Path · Kira Wang'
    const ids = ['origin', 'industry-map', 'my-experience', 'career-path', 'playbook']
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%', threshold: 0 })
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [lang])

  const navIds = ['origin', 'industry-map', 'my-experience', 'career-path', 'playbook']
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="ai-share-page">
      <header className="share-nav">
        <a className="share-brand" href="#/ai-career" aria-label="AI Career Sharing home">
          <span className="share-brand-mark">K</span>
          <span>AI CAREER / FIELD NOTES</span>
        </a>
        <nav aria-label={lang === 'zh' ? '页面章节' : 'Page sections'}>
          {navIds.map((id, index) => (
            <button key={id} className={active === id ? 'active' : ''} onClick={() => go(id)}>{t.nav[index]}</button>
          ))}
        </nav>
        <button className="share-lang" onClick={toggle} aria-label={lang === 'zh' ? 'Switch to English' : '切换到中文'}>
          <span className={lang === 'zh' ? 'selected' : ''}>中</span><i /><span className={lang === 'en' ? 'selected' : ''}>EN</span>
        </button>
      </header>

      <main>
        <section className="share-hero">
          <div className="share-hero-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="share-hero-copy">
            <p className="share-meta"><span />{t.meta}</p>
            <h1>{t.title[0]}<br /><em>{t.title[1]}</em></h1>
            <p className="share-lead">{t.lead}</p>
            <div className="share-hero-tags">
              {t.heroTags.map((tag, i) => <span key={tag}><b>0{i + 1}</b>{tag}</span>)}
            </div>
          </div>
          <button className="scroll-cue" onClick={() => go('origin')}><span />SCROLL TO EXPLORE</button>
        </section>

        <section id="origin" className="share-section origin-section">
          <SectionTitle section={t.origin} />
          <div className="origin-grid">
            <div className="origin-statement"><span>“</span><p>{t.origin.body}</p><small>{t.origin.note}</small></div>
            <div className="reason-list">
              {t.origin.reasons.map(([title, desc], i) => (
                <article key={title}><b>0{i + 1}</b><div><h3>{title}</h3><p>{desc}</p></div></article>
              ))}
            </div>
          </div>
        </section>

        <section id="industry-map" className="share-section industry-section">
          <SectionTitle section={t.industry} />
          <div className="classification-wrap">
            <div className="classification-table" role="table" aria-label={lang === 'zh' ? 'AI 产品经理分类' : 'AI PM classification'}>
              <div className="classification-row header" role="row">
                {t.industry.headers.map(h => <span key={h} role="columnheader">{h}</span>)}
              </div>
              {t.industry.rows.map((row, i) => (
                <div className={`classification-row layer-${i + 1}`} role="row" key={row[0]}>
                  {row.map((cell, j) => <span key={j} role="cell">{j === 0 && <b>0{i + 1}</b>}{cell}</span>)}
                </div>
              ))}
            </div>
          </div>
          <div className="axis-grid">
            {t.industry.axes.map(([label, value, question], i) => (
              <article key={label}><span>AXIS 0{i + 1}</span><h3>{label}</h3><strong>{value}</strong><p>{question}</p></article>
            ))}
          </div>
          <div className="vertical-callout"><b>VERTICAL + AI</b><p>{t.industry.vertical}</p><div><span>HEALTHCARE</span><span>LEGAL</span><span>FINANCE</span><span>SEARCH & REC</span></div></div>
        </section>

        <section id="my-experience" className="share-section experience-section">
          <SectionTitle section={t.experience} />
          <div className="experience-track">
            {t.experience.items.map((item, i) => (
              <article className={`experience-panel ${item.tone}`} key={item.org}>
                <div className="experience-top"><span>{item.no}</span><small>{item.type}</small></div>
                <h3>{item.org}</h3><h4>{item.title}</h4><p>{item.desc}</p>
                {i === 2 && <div className="tt-split"><span><b>{t.experience.ttSplit[0]}</b>{t.experience.ttSplit[1]}</span><i>+</i><span><b>{t.experience.ttPlatform[0]}</b>{t.experience.ttPlatform[1]}</span></div>}
                <footer>{item.insight}</footer>
              </article>
            ))}
          </div>
        </section>

        <section id="career-path" className="share-section career-section">
          <SectionTitle section={t.career} />
          <div className="career-map">
            <article className="career-start"><small>{t.career.start[0]}</small><h3>{t.career.start[1]}</h3><p>{t.career.start[2]}</p></article>
            <div className="career-connector" aria-hidden="true"><span /><span /><span /></div>
            <div className="career-branches">
              {t.career.paths.map(([verb, title, example, desc], i) => (
                <article key={title}><b>0{i + 1} / {verb}</b><h3>{title}</h3><strong>{example}</strong><p>{desc}</p></article>
              ))}
            </div>
          </div>
          <div className="career-formula"><b>{t.career.formula[0]}</b>{t.career.formula.slice(1).map((item, i) => <span key={item}>{item}{i < 3 && <i>→</i>}</span>)}</div>
        </section>

        <section id="playbook" className="share-section playbook-section">
          <SectionTitle section={t.playbook} />
          <div className="playbook-grid">
            {t.playbook.steps.map(([no, title, desc]) => <article key={no}><span>{no}</span><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
          <a className="share-site-link" href="https://wangziqi77.github.io/personal-page/" target="_blank" rel="noreferrer">{t.playbook.cta}<span>↗</span></a>
        </section>

        <section className="share-section advice-section">
          <SectionTitle section={t.advice} />
          <div className="advice-grid">
            {t.advice.cards.map(([label, title, desc], i) => <article key={label}><span>0{i + 1} / {label}</span><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
          <blockquote>{t.advice.quote}</blockquote>
        </section>
      </main>
      <footer className="share-footer"><span>{t.footer}</span><span>APPLICATION → VERTICAL → NATIVE → PLATFORM</span></footer>
    </div>
  )
}
