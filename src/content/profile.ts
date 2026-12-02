export type Profile = {
  name: string
  role: string
  location: string
  summary: string
  contact: {
    email: string
    linkedin: string
    github: string
  }
  photo: {
    src: string
    alt: string
  }
}

export const profile: Profile = {
  name: 'Syed Rafiul Kabir',
  role: 'Software Engineer (.NET | nopCommerce | AI-DLC)',
  location: 'Dhaka, Bangladesh',
  summary:
    'Software Engineer with 3+ years of experience engineering high-performance e-commerce platforms, enterprise CMS solutions, and scalable backend integrations in the .NET ecosystem. Core expertise in nopCommerce (4.60–4.90) plugin architecture, ERP & accounting integrations, and EPiServer/Optimizely CMS 11 platforms. An AI-native practitioner of AI-DLC (AI-Driven Software Development Life Cycle)—combining agentic coding workflows, Spec-Driven Development (SDD), structured codebase context, and automated Playwright QA pipelines to ship production features and security fixes significantly faster than traditional development without sacrificing architectural rigor.',
  contact: {
    email: 'mailto:rafiulkabir01.rucse@gmail.com',
    linkedin: 'https://www.linkedin.com/in/syedrafiulkabir/',
    github: 'https://github.com/SyedRafiulKabir',
  },
  photo: {
    src: `${import.meta.env.BASE_URL}${import.meta.env.VITE_PROFILE_PHOTO || 'shanto.png'}`,
    alt: 'Portrait of Syed Rafiul Kabir',
  },
}
