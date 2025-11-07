import './assets/style.css'

type Locale = 'zh'

const translations: Record<string, Record<Locale, string>> = {
  tagline: {
    zh: '多轮 · 多任务智能体强化学习',
  },
  ctaArxiv: {
    zh: '阅读论文',
  },
  ctaGithub: {
    zh: '开源项目',
  },
  intro: {
    zh: '大模型 (LLM) 的快速进展激发了人们构建能够在线交互学习的通用智能体。然而，在多轮、多任务场景中使用强化学习训练 LLM 智能体依然困难，缺乏可扩展的基础设施与稳定算法。本文提出 AgentRL 框架，面向多轮多任务智能体强化学习。基础设施方面，AgentRL 设计全异步的生成-训练流水线；为适配异构任务环境，引入统一函数调用 API、容器化环境与集中式控制器。算法方面，引入跨策略采样以鼓励长程探索，并通过任务优势归一化稳定多任务训练。基于开源 LLM 在五项智能体任务上的实验表明，AgentRL 显著优于 GPT-5、Clause-Sonnet-4、DeepSeek-R1 及其他开源智能体；多任务训练性能可匹配最佳的任务专用模型。AgentRL 已在 GitHub 开源，并应用于 AutoGLM。'
  }
}

const prefersChinese = (): boolean => {
  if (typeof navigator === 'undefined') return false
  const languages = navigator.languages ?? []
  if (languages.some((lang) => lang?.toLowerCase().startsWith('zh'))) {
    return true
  }
  const primary = navigator.language ?? ''
  return primary.toLowerCase().startsWith('zh')
}

const enableChineseIfRequested = (shouldUseChinese: boolean) => {
  if (!shouldUseChinese) return

  document.documentElement.lang = 'zh'

  const elements = document.querySelectorAll<HTMLElement>('[data-i18n-key]')
  elements.forEach((element) => {
    const key = element.dataset.i18nKey
    if (!key) return
    const target = translations[key]?.zh
    if (target) {
      element.textContent = target
    }
  })
}

const renderRecordNumber = () => {
  const icpNumberElement = document.querySelector<HTMLAnchorElement>('#icp-number')
  if (!icpNumberElement) return

  const icpNumber = (import.meta.env.VITE_ICP_NUMBER as string | undefined)?.trim()
  if (!icpNumber) {
    icpNumberElement.classList.add('hidden')
    return
  }

  icpNumberElement.textContent = icpNumber
  icpNumberElement.classList.remove('hidden')
}

const shouldUseChinese = prefersChinese()
enableChineseIfRequested(shouldUseChinese)
renderRecordNumber()
