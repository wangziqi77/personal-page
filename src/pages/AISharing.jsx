import { useEffect, useState } from 'react'
import { useLang } from '../hooks/useLang.jsx'

const navIds = ['industry-map', 'ai-pm-skills', 'my-experience', 'career-path', 'playbook', 'resources']
const projectUrls = {
  '01': 'https://wangziqi77.github.io/personal-page/#/projects/meituan-tcm',
  '03': 'https://wangziqi77.github.io/personal-page/#/projects/search-rt',
}
const resources = [
  ['Hello-Agents', 'https://github.com/datawhalechina/hello-agents'],
  ['How-Agentic', 'https://github.com/datawhalechina/how-agentic'],
]

const copy = {
  zh: {
    meta: 'IMBA CAREER SHARING · 2026',
    title: ['从一门课开始，', '走进 AI 产品'],
    lead: '一条非 CS 背景的 AI PM 探索路径：看懂行业、找到切口，再把应用做深。',
    heroTags: ['3 段 AI 实习', '3 类产品层级', '1 条持续进化的路径'],
    nav: ['行业地图', '核心能力', '我的经历', '职业路径', '实习切入', '入门资源'],
    industry: {
      eyebrow: '01 · INDUSTRY INSIGHTS', title: 'AI 产品形态与岗位分层',
      forms: [
        ['AI 增强型', '给已有产品加上客服聊天机器人、摘要、Copilot 或流程自动化。转型机会通常更多，传统 PM 的业务和产品经验容易迁移。'],
        ['AI Native', '核心体验由模型支撑，例如 ChatGPT、Claude 和 Cursor。更考验对模型能力和局限的理解，也更接近以模型为核心的产品创新。'],
      ],
      layers: 'AI PM 分层',
      headers: ['产品层级', '核心职责', '典型工作', '能力侧重'],
      rows: [
        ['应用层', '负责用户直接接触的 AI 体验', 'AI 助手、Copilot、自动化工作流', '产品判断、用户体验设计'],
        ['平台层', '让团队更高效地构建和迭代 AI 产品', '模型平台、评测系统、开发者工具、可观测性', '技术理解、开发者体验'],
        ['基础设施层', '让模型和底层系统稳定、高效地运行', '向量数据库、GPU 调度、模型服务、推理降本', '系统与工程深度'],
      ],
      axes: [
        ['用户', 'ToC / ToB / 内部平台', '最终服务的是消费者、企业还是研发团队？'],
        ['行业', '医疗 / 法律 / 搜广推…', 'AI 进入了哪条真实业务链路？'],
      ],
      vertical: '通用模型越来越易得，真正稀缺的是把 AI 放进医疗、法律、金融、教育或搜广推的具体流程。',
      difference: [
        'AI PM 与传统 PM 有什么不同？',
        '传统软件多数按确定规则运行，生成式 AI 的同一输入可能产生不同输出。PM 要定义可接受的错误、识别会破坏信任的失败、设置兜底，并评估数据质量对体验的影响。',
        '上线后持续评测、校准和治理。更换模型或更新关键数据后，用代表性用例重新验证。',
      ],
    },
    skills: {
      eyebrow: '02 · CORE SKILLS', title: 'AI PM 的四项核心能力',
      cards: [
        ['技术决策', '先判断是否需要 AI。推荐、广告排序、内容分发和流失预测依赖历史数据中的模式或规模化个性化。规则明确、数据不足、可解释性要求高或只需快速验证 MVP 时，先考虑规则方案。根据任务选择传统机器学习、深度学习或生成式 AI，并权衡成本、延迟、幻觉和可解释性。'],
        ['AI 产品方案设计', '设计对话和任务链路。固定步骤用工作流，需动态选择步骤或工具时考虑 Agent。把 Prompt、异常处理和人工接管写进 PRD，并用原型验证。'],
        ['评测与实验', '用高质量的代表性评测集（Golden Dataset）做离线验证，上线后通过 A/B 实验观察任务完成率和用户满意度，结合失败案例定位问题。'],
        ['风险管控', '识别幻觉和内容安全风险，设置输出约束、拒答和人工升级机制，明确哪些场景需要人工审核。'],
      ],
      iteration: ['如何迭代大模型方案', '先优化 Prompt 和上下文。缺少企业知识时，用 RAG 检索相关资料。若评测仍暴露稳定、可训练的行为缺口，再考虑微调。'],
    },
    experience: {
      eyebrow: '03 · MY EXPERIENCE', title: '三段经历，三个观察窗口',
      intro: '从医疗应用、谈判 Agent 到搜索评测平台，我遇到的核心问题分别是服务衔接、人机分工和持续迭代。',
      projectLinks: { '01': '查看美团医疗项目', '03': '查看 TikTok Search RT 项目' },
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
    resources: {
      eyebrow: '06 · LEARNING RESOURCES', title: 'AI PM 入门资源',
      descriptions: ['从零理解智能体原理和常见架构，动手搭建第一个 Agent。', 'Datawhale 的后续开源教程，从上下文、工具和记忆入手，理解 Agent 的系统设计。'],
      cta: '在 GitHub 上阅读',
    },
    footer: 'AI Career Sharing · Kira Wang',
  },
  en: {
    meta: 'IMBA CAREER SHARING · 2026',
    title: ['One course led me', 'into AI product'],
    lead: 'A non-CS path into AI product management: map the industry, find an entry point, then build depth.',
    heroTags: ['3 AI internships', '3 product layers', '1 evolving path'],
    nav: ['Industry Map', 'Core Skills', 'Experience', 'Career Path', 'Playbook', 'Resources'],
    industry: {
      eyebrow: '01 · INDUSTRY INSIGHTS', title: 'AI product types and PM roles',
      forms: [
        ['AI-enhanced', 'Add features such as support chatbots, summaries, copilots, or automated workflows to an existing product. These roles tend to offer more entry points for PMs bringing domain and product experience.'],
        ['AI-native', 'The model powers the core experience, as in ChatGPT, Claude, and Cursor. These roles call for a deeper grasp of what models can do and where they fail, and give PMs more scope to design new experiences around them.'],
      ],
      layers: 'The three layers of AI product management',
      headers: ['Product layer', 'Core responsibility', 'Typical work', 'Skills that matter'],
      rows: [
        ['Application', 'Own the AI experience users interact with', 'AI assistants, copilots, automated workflows', 'Product judgment and UX design'],
        ['Platform', 'Help teams build and improve AI products efficiently', 'Model platforms, evaluation, developer tools, observability', 'Technical fluency and developer experience'],
        ['Infrastructure', 'Keep models and underlying systems fast, reliable, and cost-effective', 'Vector databases, GPU scheduling, model serving, inference optimization', 'Systems and engineering depth'],
      ],
      axes: [
        ['User', 'B2C / B2B / Internal platform', 'Who ultimately uses the product?'],
        ['Domain', 'Healthcare / Legal / Search & Rec…', 'Which real workflow does AI enter?'],
      ],
      vertical: 'Foundation models are becoming easier to access. The scarce skill is embedding AI into real workflows in healthcare, legal, finance, education, or search and recommendation.',
      difference: [
        'How does AI product management differ?',
        'Traditional software mostly runs on deterministic rules. Generative AI can produce different outputs for the same input. PMs have to decide which errors users can tolerate, which ones break trust, when to fall back, and how data quality affects the experience.',
        'Keep evaluating and calibrating after launch. Revalidate representative cases after model updates or changes to critical data.',
      ],
    },
    skills: {
      eyebrow: '02 · CORE SKILLS', title: 'Four skills AI PMs need',
      cards: [
        ['Technical judgment', 'Decide whether the problem needs AI. Recommendations, ad ranking, content distribution, and churn prediction use patterns in historical data or personalization at scale. Consider rules first when logic is clear, data is sparse, explainability matters, or the goal is a quick MVP. Choose among classical ML, deep learning, and generative AI based on the task, cost, latency, hallucination risk, and explainability.'],
        ['Product design', 'Design conversations and task flows. Use workflows for fixed steps and consider agents when the system needs to choose steps or tools dynamically. Specify prompts, error handling, and human handoffs in the PRD, then test them in a prototype.'],
        ['Evaluation and experimentation', 'Use a curated golden dataset for offline evaluation. Track task completion and user satisfaction in A/B tests, then inspect failed cases to find the cause.'],
        ['Risk management', 'Identify hallucination and content safety risks. Define output constraints, refusal and escalation paths, and cases that require human review.'],
      ],
      iteration: ['How to iterate on an LLM solution', 'Start with prompts and context. Use retrieval-augmented generation (RAG) when the model needs access to relevant company knowledge. Consider fine-tuning if evaluations still reveal a consistent behavior gap that training can address.'],
    },
    experience: {
      eyebrow: '03 · MY EXPERIENCE', title: 'Three roles, three windows into AI product',
      intro: 'My internships brought three different challenges into focus: connecting healthcare services, dividing work between people and agents, and making AI evaluation repeatable.',
      projectLinks: { '01': 'View the Meituan Healthcare project', '03': 'View the TikTok Search RT project' },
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
    resources: {
      eyebrow: '06 · LEARNING RESOURCES', title: 'Getting started with AI product management',
      descriptions: ['Learn agent fundamentals and common architectures, then build your first agent.', 'Datawhale’s open-source follow-up covers agent system design through context, tools, and memory.'],
      cta: 'Read on GitHub',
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
  const [active, setActive] = useState(navIds[0])

  useEffect(() => {
    document.title = lang === 'zh' ? 'AI 产品职业路径分享 · Kira Wang' : 'AI Product Career Path · Kira Wang'
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%', threshold: 0 })
    navIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [lang])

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
          <button className="scroll-cue" onClick={() => go(navIds[0])}><span />{lang === 'zh' ? '向下浏览' : 'SCROLL TO EXPLORE'}</button>
        </section>

        <section id="industry-map" className="share-section industry-section">
          <SectionTitle section={t.industry} />
          <div className="share-card-grid">
            {t.industry.forms.map(([title, desc]) => <article key={title}><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
          <h3 className="share-subheading">{t.industry.layers}</h3>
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
          <div className="share-card-grid">
            {t.industry.axes.map(([label, value, question]) => (
              <article key={label}><h3>{label} · {value}</h3><p>{question}</p></article>
            ))}
          </div>
          <div className="vertical-callout"><b>VERTICAL + AI</b><p>{t.industry.vertical}</p><div><span>HEALTHCARE</span><span>LEGAL</span><span>FINANCE</span><span>SEARCH & REC</span></div></div>
          <article className="share-topic">
            <h3>{t.industry.difference[0]}</h3>
            <p>{t.industry.difference[1]}</p>
            <p>{t.industry.difference[2]}</p>
          </article>
        </section>

        <section id="ai-pm-skills" className="share-section">
          <SectionTitle section={t.skills} />
          <div className="share-card-grid">
            {t.skills.cards.map(([title, desc]) => <article key={title}><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
          <article className="share-topic"><h3>{t.skills.iteration[0]}</h3><p>{t.skills.iteration[1]}</p></article>
        </section>

        <section id="my-experience" className="share-section experience-section">
          <SectionTitle section={t.experience} />
          <div className="experience-track">
            {t.experience.items.map((item, i) => (
              <article className={`experience-panel ${item.tone}`} key={item.org}>
                <div className="experience-top"><span>{item.no}</span><small>{item.type}</small></div>
                <h3>{item.org}</h3><h4>{item.title}</h4><p>{item.desc}</p>
                {i === 2 && <div className="tt-split"><span><b>{t.experience.ttSplit[0]}</b>{t.experience.ttSplit[1]}</span><i>+</i><span><b>{t.experience.ttPlatform[0]}</b>{t.experience.ttPlatform[1]}</span></div>}
                <footer>
                  {item.insight}
                  {projectUrls[item.no] && <div><a className="share-site-link" href={projectUrls[item.no]} target="_blank" rel="noreferrer">{t.experience.projectLinks[item.no]}</a></div>}
                </footer>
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

        <section id="resources" className="share-section">
          <SectionTitle section={t.resources} />
          <div className="share-card-grid">
            {resources.map(([name, url], index) => (
              <article key={url}>
                <h3>{name}</h3>
                <p>{t.resources.descriptions[index]}</p>
                <a className="share-site-link" href={url} target="_blank" rel="noreferrer" aria-label={`${t.resources.cta} · ${name}`}>{t.resources.cta}</a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="share-footer"><span>{t.footer}</span><span>APPLICATION → VERTICAL → NATIVE → PLATFORM</span></footer>
    </div>
  )
}
