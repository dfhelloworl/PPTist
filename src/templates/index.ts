import type { Slide, SlideTheme, SlideTemplate } from '@/types/slides'

export interface TemplateConfig extends SlideTemplate {
  data: () => Promise<{
    title: string
    width: number
    height: number
    theme: SlideTheme
    slides: Slide[]
  }>
}

const templates: Map<string, TemplateConfig> = new Map()

export function registerTemplate(config: TemplateConfig) {
  templates.set(config.id, config)
}

export function getTemplate(id: string): TemplateConfig | undefined {
  return templates.get(id)
}

export function getAllTemplates(): TemplateConfig[] {
  return Array.from(templates.values())
}

export async function getTemplateData(id: string) {
  const template = getTemplate(id)
  if (!template) {
    throw new Error(`Template not found: ${id}`)
  }
  return template.data()
}

registerTemplate({
  name: '山河映红',
  id: 'template_1',
  cover: './imgs/template_1.webp',
  origin: '官方制作',
  data: () => import('@/../public/mocks/template_1.json').then(m => m.default || m),
})

registerTemplate({
  name: '都市蓝调',
  id: 'template_2',
  cover: './imgs/template_2.webp',
  origin: '官方制作',
  data: () => import('@/../public/mocks/template_2.json').then(m => m.default || m),
})

registerTemplate({
  name: '智感几何',
  id: 'template_3',
  cover: './imgs/template_3.webp',
  origin: '官方制作',
  data: () => import('@/../public/mocks/template_3.json').then(m => m.default || m),
})

registerTemplate({
  name: '柔光莫兰迪',
  id: 'template_4',
  cover: './imgs/template_4.webp',
  origin: '官方制作',
  data: () => import('@/../public/mocks/template_4.json').then(m => m.default || m),
})

registerTemplate({
  name: '简约绿意',
  id: 'template_5',
  cover: './imgs/template_5.webp',
  origin: '社区贡献+官方深度完善优化',
  data: () => import('@/../public/mocks/template_5.json').then(m => m.default || m),
})

registerTemplate({
  name: '暖色复古',
  id: 'template_6',
  cover: './imgs/template_6.webp',
  origin: '社区贡献+官方深度完善优化',
  data: () => import('@/../public/mocks/template_6.json').then(m => m.default || m),
})

registerTemplate({
  name: '深邃沉稳',
  id: 'template_7',
  cover: './imgs/template_7.webp',
  origin: '社区贡献+官方深度完善优化',
  data: () => import('@/../public/mocks/template_7.json').then(m => m.default || m),
})

registerTemplate({
  name: '浅蓝小清新',
  id: 'template_8',
  cover: './imgs/template_8.webp',
  origin: '社区贡献+官方深度完善优化',
  data: () => import('@/../public/mocks/template_8.json').then(m => m.default || m),
})

registerTemplate({
  name: '季度复盘',
  id: 'template_9',
  cover: './imgs/template_9.webp',
  origin: '官方制作',
  data: () => import('@/../public/mocks/template_9.json').then(m => m.default || m),
})

export {
  templates,
}
