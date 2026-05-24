# Design System — 百战程序员

## Product Context
- **What this is:** 百战程序员 — 中国 IT 培训机构官网
- **Who it's for:** 想学习编程的学员，18-35 岁，中国用户
- **Space/industry:** IT 培训 / 在线教育（同行：黑马程序员、尚硅谷、达内教育、千锋教育）
- **Project type:** Marketing website + learning platform

## Aesthetic Direction
- **Direction:** Modern Tech Education — 专业、现代、值得信赖
- **Decoration level:** intentional — 细微的渐变和阴影，不过度
- **Mood:** 专业但不严肃，现代但不花哨
- **Reference:** 黑马程序员 (itheima.com), 尚硅谷 (atguigu.com)

## Typography
- **Display/Hero:** Inter — 现代无衬线字体，英文和数字表现优秀
- **Body:** Noto Sans SC (思源黑体) — 支持中文，清晰易读
- **UI/Labels:** Inter (same as display)
- **Data/Tables:** Inter (tabular-nums)
- **Code:** JetBrains Mono — 程序员熟悉的等宽字体
- **Loading:** Google Fonts CDN (Inter, Noto Sans SC, JetBrains Mono)
- **Scale:**
  - h1: 48px / 56px (hero)
  - h2: 36px / 44px
  - h3: 24px / 32px
  - h4: 20px / 28px
  - body: 16px / 24px
  - small: 14px / 20px
  - xs: 12px / 16px

## Color
- **Approach:** restrained — 主色只用于关键元素
- **Primary:** #3B82F6 — 按钮、链接、高亮元素（行业通用蓝色，建立信任感）
- **Primary Dark:** #2563EB — hover 状态
- **Primary Light:** #60A5FA — 背景装饰
- **Dark:** #0F172A — 英雄区背景、页脚
- **Surface:** #F9FAFB — 卡片背景、页面背景
- **Surface 2:** #F3F4F6 — 分割线、次要背景
- **Text:** #111827 — 正文
- **Text Secondary:** #6B7280 — 次要文字
- **Text Muted:** #9CA3AF — 占位符、禁用
- **White:** #FFFFFF — 卡片内容区
- **Semantic:**
  - success: #10B981
  - warning: #F59E0B
  - error: #EF4444
  - info: #3B82F6
- **Dark mode:** not implemented (future)

## Spacing
- **Base unit:** 8px
- **Density:** comfortable — 不拥挤也不过于松散
- **Scale:** 2xs(2) xs(4) sm(8) md(16) lg(24) xl(32) 2xl(48) 3xl(64)

## Layout
- **Approach:** grid-disciplined — 严格的 12 列网格
- **Grid:** 12 columns (desktop), 4 columns (tablet), 1 column (mobile)
- **Max content width:** 1200px
- **Border radius:**
  - sm: 4px (tags, small elements)
  - md: 8px (buttons, inputs)
  - lg: 16px (cards)
  - full: 9999px (badges, pills)

## Motion
- **Approach:** intentional — 有意义的过渡动画
- **Easing:** enter(ease-out) exit(ease-in) move(ease-in-out)
- **Duration:** micro(50-100ms) short(150-250ms) medium(250-400ms)

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-05-24 | Initial design system created | Created by /design-consultation based on research of Chinese IT training websites (黑马, 尚硅谷, 达内, 千锋) |
| 2026-05-24 | Blue primary color (#3B82F6) | Industry standard for tech education, signals trust and professionalism |
| 2026-05-24 | Inter + Noto Sans SC | Inter for English/numbers, Noto Sans SC for Chinese — both from Google Fonts |
