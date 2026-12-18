# 图片放这里

把图片文件放进这个文件夹（`public/images/`），然后在 `src/data/content.ts` 里填写路径。

- 路径以 `/images/` 开头，例如文件 `hero.jpg` → `'/images/hero.jpg'`
- 支持 jpg / png / webp / svg / gif
- 建议：卡片图 16:10 横图，宽度 ≥ 1200px；首屏主视觉 16:10；个人照 4:3
- 不填或留空 `''` → 继续显示蓝色格子占位块（方便你分批补图）

## 各图片对应位置

| 显示位置 | 在哪里填 |
|---|---|
| 首页首屏主视觉 | `SITE_IMAGES.hero` |
| 首页 About / 关于页 个人照 | `SITE_IMAGES.portrait` |
| 研究项目卡片 + 详情 | 每个 `RESEARCH_PROJECTS` 条目的 `image` |
| 数字作品卡片 + 详情 + 灯箱 | 每个 `WORKS` 条目的 `image` |
| 策展项目 | 每个 `CURATORIAL_PROJECTS` 条目的 `image` |
