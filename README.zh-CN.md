<div align="center">

# Floris UI · 花意色彩系统

**网页端与移动端 UI/UX 现代色彩系统**

*将自然美学配色工程化为通过 WCAG 对比度校验的明暗双模式前端与移动端设计令牌。*

[English](./README.md) · [简体中文](./README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-4A392E.svg?style=flat-square)](./LICENSE)
[![Themes](https://img.shields.io/badge/Themes-27%20套主题%20×%20明暗双模式-C96B85.svg?style=flat-square)](#配色画廊)
[![WCAG](https://img.shields.io/badge/Accessibility-WCAG%20AA%2FAAA-2B5421.svg?style=flat-square)](#设计架构)
[![Zero Dependencies](https://img.shields.io/badge/Build-零依赖一键构建-0F38B8.svg?style=flat-square)](#持续扩展新配色)

</div>

---

## 项目亮点

相比市面上千篇一律的霓虹渐变或纯蓝紫 AI 模板，**Floris UI** 聚焦于**东方禅意、法式复古与温润纸感**的前端界面表达：

- **温润高级的明暗底色**：摒弃刺眼的纯黑 `#000000` 与纯白 `#FFFFFF`，采用奶油白、象牙纸色、炭木黑、紫檀墨黑与曜石漆黑作为画布与文字基准。
- **WCAG AA / AAA 可访问性校准**：将低饱和粉/绿/金等视觉主色与高对比度交互文本解耦，确保每套主题在**亮色与暗色模式**下均具备优秀的阅读体验。
- **多生态开箱即用**：一份 `tokens/palettes.json` 单一数据源，一键生成 **CSS Variables**、**Tailwind CSS v4 (`@theme`)**、**shadcn/ui HSL 变量** 与 **Figma Variables JSON**。
- **网页端 + 移动端交互体验站**：内置 **Web 杂志排版**、**Web SaaS 看板**、**移动端 App 界面**、**组件实验室** 4 套真实 UI 模板，融合 *React Bits*、*Magic UI*、*Motion Primitives* 与 *Codrops* 风格的克制微交互动效。
- **100% 原创矢量资产**：仓库内所有色卡预览图均为代码自动生成的纯矢量 SVG，**绝不包含任何第三方参考图片**。

---

## 配色画廊

> 以下色卡预览图均由 [`scripts/build.mjs`](./scripts/build.mjs) 从 [`tokens/palettes.json`](./tokens/palettes.json) 自动生成。

<!-- FLORIS:PALETTES:START -->

### 芍药粉 · 奶油白 · Peony Blush & Ivory

> 法式复古 · 浪漫克制 · 静谧高级 — 粉白花瓣在冷灰壁面与深木色衬托下，呈现柔和克制的法式复古与静谧高级感。

![Peony Blush & Ivory](./assets/palettes/peony-blush-ivory.svg)

- **适用场景**：独立杂志 / 美妆香氛 / 个人博客　|　**正文对比度**：亮色 `15.31:1` · 暗色 `15.83:1` (WCAG AAA)
- **Tokens**: `#E99CB0` · `#F3F2E8` · `#F1D2DA` · `#C5C6C4` · `#CFC6B1` · `#4A392E` · `#201E1F`

### 青瓷绿 · 春日嫩芽 · Celadon & Spring Blossom

> 东方禅意 · 清雅通透 · 春日治愈 — 整体低饱和清雅通透，绿粉相映、光影温润，兼具东方禅意与春日治愈感。

![Celadon & Spring Blossom](./assets/palettes/celadon-spring-blossom.svg)

- **适用场景**：健康冥想 / 茶饮生活 / 沉浸笔记　|　**正文对比度**：亮色 `13.82:1` · 暗色 `15.81:1` (WCAG AAA)
- **Tokens**: `#B8D67C` · `#A6CCBA` · `#F5F4EE` · `#F0D3CE` · `#A89F6B` · `#5D6136` · `#E4BA57`

### 克莱因钴蓝 · 百合白 · Floral Blue & Lily

> 冷暖相生 · 静谧优雅 · 艺术张力 — 象牙白与迷雾灰奠定静谧底色，克莱因钴蓝与熟柿红点睛，极具现代艺术张力。

![Floral Blue & Lily](./assets/palettes/floral-blue-lily.svg)

- **适用场景**：创意 SaaS / 设计作品集 / 现代画廊　|　**正文对比度**：亮色 `15.48:1` · 暗色 `16.67:1` (WCAG AAA)
- **Tokens**: `#0F38B8` · `#8FA7E5` · `#F6F4EE` · `#B73D19` · `#E6DCBF` · `#C4C5C8` · `#1F1B1E`

### 芍药粉 · 蓝雪浅紫蓝 · Peony & Periwinkle Blue

> 梦幻柔美 · 法式复古 · 沉静力量 — 粉嫩芍药与清凉蓝紫交织梦幻意境，曜石漆黑压住底色、增添骨骼感。

![Peony & Periwinkle Blue](./assets/palettes/peony-periwinkle-blue.svg)

- **适用场景**：播客音乐 / 潮流社区 / 独立品牌站　|　**正文对比度**：亮色 `16.35:1` · 暗色 `16.62:1` (WCAG AAA)
- **Tokens**: `#EE99AF` · `#798CDC` · `#F7BAC7` · `#E2B7CE` · `#1A1719` · `#D6CDAE` · `#C7C5C2`

### 金盏向阳黄 · 暖棕 · Golden Sunflowers & Warm Earth

> 明朗复古 · 秋日丰盈 · 人间烟火 — 金黄与深褐极具秋日丰盈感，奶油白与灰绿柔和舒缓，温暖而富有层次。

![Golden Sunflowers & Warm Earth](./assets/palettes/golden-sunflowers-earth.svg)

- **适用场景**：烘焙餐饮 / 手作器物 / 深度阅读　|　**正文对比度**：亮色 `15.42:1` · 暗色 `16.37:1` (WCAG AAA)
- **Tokens**: `#E89E14` · `#451508` · `#855219` · `#697835` · `#F5F4EE` · `#939B93` · `#1D1C1D`

### 紫罗兰 · 纯白花瓣 · Lavender & White Blossom

> 低饱和淡雅 · 清逸出尘 · 舒展禅意 — 冷紫与纯白在暖调底色前清逸出尘，搭配灰青与枯木褐，尽显人文舒展。

![Lavender & White Blossom](./assets/palettes/lavender-white-blossom.svg)

- **适用场景**：极简写作 / 艺术展讯 / 香氛美学　|　**正文对比度**：亮色 `14.01:1` · 暗色 `16.78:1` (WCAG AAA)
- **Tokens**: `#A692C6` · `#FAF8F4` · `#8C9384` · `#A8B89C` · `#D4C992` · `#687A38` · `#43372B`

### 金阳玫瑰黄 · 橘染百合 · Sunlit Gold & Tangerine Lily

> 饱满明媚 · 热烈复古 · 生命张力 — 金黄与暖橘交织蓬勃生命力，浅紫蓝与雏菊白巧妙提亮，深褐沉稳压调。

![Sunlit Gold & Tangerine Lily](./assets/palettes/sunlit-gold-tangerine.svg)

- **适用场景**：活动落地页 / 社交社区 / 数据看板　|　**正文对比度**：亮色 `14.17:1` · 暗色 `16.75:1` (WCAG AAA)
- **Tokens**: `#F2B818` · `#E86310` · `#F7F7F5` · `#8294DC` · `#698330` · `#453935` · `#EAE4D2`

### 翠龙菊绿 · 冬青赤红 · Oriental Chrysanthemum & Pine

> 东方古典 · 红绿交映 · 禅意生机 — 浅绿与雪白清雅舒展，冬青赤红与松针苍翠经典交映，紫檀墨黑稳重托底。

![Oriental Chrysanthemum & Pine](./assets/palettes/oriental-chrysanthemum-pine.svg)

- **适用场景**：新中式文创 / 茶酒品牌 / 节气文化　|　**正文对比度**：亮色 `15.75:1` · 暗色 `17.08:1` (WCAG AAA)
- **Tokens**: `#D2E89F` · `#C8221B` · `#2B5421` · `#F6F8EF` · `#241B17` · `#9E8C76` · `#B8551E`

### 虞美人红 · 钴蓝 · Poppy Vermilion & Cobalt Blue

> 明媚野性 · 冷暖张力 · 现代艺术 — 热烈朱红与亮橘肆意舒展，与沉静钴蓝形成强烈冷暖张力，墨绿底色托出生机。

![Poppy Vermilion & Cobalt Blue](./assets/palettes/poppy-vermilion-cobalt.svg)

- **适用场景**：创意机构 / 品牌视觉 / 艺术专题　|　**正文对比度**：亮色 `16.03:1` · 暗色 `16.58:1` (WCAG AAA)
- **Tokens**: `#D93616` · `#E86315` · `#FAF7EE` · `#1D3E6B` · `#E29882` · `#657D29` · `#101E1A`

### 水墨青蓝 · 宣纸米 · Blue Peony & Ink Wash

> 东方水墨 · 清逸风骨 · 雅致沉静 — 冷雅青蓝与浓淡焦墨在温润宣纸上层叠晕染，点点藤黄提亮，尽显东方水墨清逸。

![Blue Peony & Ink Wash](./assets/palettes/blue-peony-ink-wash.svg)

- **适用场景**：深度阅读 / 极简 SaaS / 文化品牌　|　**正文对比度**：亮色 `14.08:1` · 暗色 `15.45:1` (WCAG AAA)
- **Tokens**: `#2E538E` · `#6892C5` · `#B5C7DB` · `#E2DEC9` · `#222320` · `#7F807A` · `#D9B63E`

### 绛红三角梅 · 宣纸白 · Bougainvillea & White Wall

> 白墙黛瓦 · 诗意生机 · 冷暖相生 — 白墙黛瓦奠定静谧古朴基调，繁茂绛红与浅桃粉如云霞倾泻，充满江南诗意生机。

![Bougainvillea & White Wall](./assets/palettes/bougainvillea-white-wall.svg)

- **适用场景**：时尚电商 / 生活方式 / 轻社交 App　|　**正文对比度**：亮色 `13.58:1` · 暗色 `15.03:1` (WCAG AAA)
- **Tokens**: `#C23062` · `#D8638C` · `#EFECE5` · `#565654` · `#2B2A28` · `#8B8579` · `#BD5A60`

### 朱砂梅红 · 焦墨 · Magpie & Red Plum

> 中式写意 · 雅致生机 · 朱墨相映 — 浓艳红梅与苍劲焦墨在留白宣纸上相映成趣，花蕊赭黄点缀其间，尽显中式雅致。

![Magpie & Red Plum](./assets/palettes/magpie-red-plum.svg)

- **适用场景**：国风品牌 / 文化阅读 / 精品零售　|　**正文对比度**：亮色 `14.09:1` · 暗色 `15.84:1` (WCAG AAA)
- **Tokens**: `#C93B2B` · `#E36F56` · `#F1CFC4` · `#F4F0E4` · `#23211E` · `#6B6862` · `#C7954B`

### 千里江山 · 青绿古金 · A Thousand Li of Rivers

> 青绿山水 · 璀璨古雅 · 东方极致 — 矿物石青与石绿层层敷设，古朴绢本古金与松烟墨平衡冷暖，尽显东方青绿美学。

![A Thousand Li of Rivers](./assets/palettes/thousand-li-rivers.svg)

- **适用场景**：数字展馆 / 数据大屏 / 高端官网　|　**正文对比度**：亮色 `14.17:1` · 暗色 `15.55:1` (WCAG AAA)
- **Tokens**: `#0B91C4` · `#2CA87E` · `#C5A05B` · `#728B45` · `#8A6436` · `#1B9FA0` · `#21211C`

### 落日珊瑚 · 碧海青蓝 · Coastal Sunset & Lighthouse

> 印象派浪漫 · 冷暖碰撞 · 治愈夕阳 — 炽热落日橘金与清透碧海青蓝形成绝美冷暖碰撞，暮云紫与奶油白柔和过渡。

![Coastal Sunset & Lighthouse](./assets/palettes/coastal-sunset-lighthouse.svg)

- **适用场景**：旅行应用 / 创作者主页 / 治愈社区　|　**正文对比度**：亮色 `14.4:1` · 暗色 `15.76:1` (WCAG AAA)
- **Tokens**: `#F48C59` · `#FCE28B` · `#E85A4F` · `#49959E` · `#8E7BA3` · `#F5EFE4` · `#4A332D`

### 鎏金月黄 · 钴蓝夜云 · Golden Moonfall & Cobalt Night

> 电影质感 · 梦幻史诗 · 极致冷暖 — 炽烈金黄如瀑布般倾泻入静谧钴蓝夜幕，极致冷暖补色碰撞，极具梦幻史诗张力。

![Golden Moonfall & Cobalt Night](./assets/palettes/golden-moonfall-cobalt.svg)

- **适用场景**：音乐媒体 / AI 产品官网 / 暗黑优先应用　|　**正文对比度**：亮色 `16.84:1` · 暗色 `17.23:1` (WCAG AAA)
- **Tokens**: `#F8C81E` · `#EF840B` · `#103784` · `#3E90DC` · `#FEF0A6` · `#091944` · `#0B0D0F`

### 深海青蓝 · 海雾青绿 · Coastal Sailboat & Seafoam

> 海风治愈 · 冷峻温润 · 清爽现代 — 深海青蓝与海雾青绿交织，搭配浪花暖白与帆船深褐，尽显清爽治愈与静谧质感。

![Coastal Sailboat & Seafoam](./assets/palettes/coastal-sailboat-seafoam.svg)

- **适用场景**：效率工具 / 健康天气 / 现代 SaaS　|　**正文对比度**：亮色 `13.77:1` · 暗色 `15.51:1` (WCAG AAA)
- **Tokens**: `#1A6470` · `#3E688A` · `#5F9991` · `#E8E4D8` · `#8FA2A9` · `#8A7C67` · `#5E3328`

### 印象日出 · 晨曦朱橙 · Impression, Sunrise

> 印象派诗意 · 朦胧水汽 · 冷暖共振 — 低饱和雾蓝与炽热朱橙形成经典冷暖共振，晕染出朦胧水汽与破晓微光。

![Impression, Sunrise](./assets/palettes/impression-sunrise.svg)

- **适用场景**：独立博客 / 设计工作室 / 日记 App　|　**正文对比度**：亮色 `12.02:1` · 暗色 `15.28:1` (WCAG AAA)
- **Tokens**: `#E9613D` · `#638BA7` · `#E0A07A` · `#426884` · `#94A9A4` · `#C0AB92` · `#1E3140`

### 星辉金黄 · 午夜普蓝 · Golden Dance & Midnight Blue

> 电影浪漫 · 深邃华贵 · 冷暖补色 — 炽烈金黄在深邃普蓝夜色中翩然绽放，冷暖补色形成极致的电影感与浪漫张力。

![Golden Dance & Midnight Blue](./assets/palettes/golden-dance-midnight.svg)

- **适用场景**：奢品应用 / 发布会页 / 影音流媒体　|　**正文对比度**：亮色 `16.4:1` · 暗色 `16.84:1` (WCAG AAA)
- **Tokens**: `#F6C844` · `#D68E22` · `#0D2C4A` · `#1E5580` · `#FBE8A6` · `#3F7694` · `#081829`

### 落日暖金 · 湖畔雾蓝 · Lakeside Serenity at Dusk

> 油画田园 · 温柔宁静 · 治愈日常 — 柔金余晖与湖畔雾蓝在静谧水面温柔交融，点缀晚霞橘杏与苔绿，尽显治愈宁静。

![Lakeside Serenity at Dusk](./assets/palettes/lakeside-serenity-dusk.svg)

- **适用场景**：笔记手账 / 生活工具 / 轻阅读 App　|　**正文对比度**：亮色 `13.07:1` · 暗色 `14.78:1` (WCAG AAA)
- **Tokens**: `#F0C67F` · `#8FA6C7` · `#7B8854` · `#EFEAE0` · `#686E89` · `#E39458` · `#4B4236`

### 深林群青 · 雾林天蓝 · Blue Forest & White Egrets

> 水彩晕染 · 空灵治愈 · 清新诗意 — 澄澈群青与柔和草绿在水彩晕染中静谧交融，白鹭羽白与微金轻盈点亮画面。

![Blue Forest & White Egrets](./assets/palettes/blue-forest-egrets.svg)

- **适用场景**：冥想专注 / 云端产品 / 知识教育　|　**正文对比度**：亮色 `14.23:1` · 暗色 `16.42:1` (WCAG AAA)
- **Tokens**: `#235296` · `#5F8EC9` · `#C4D7EC` · `#5F9268` · `#9CC69A` · `#F5F6F2` · `#E9D47C`

### 锈红玫瑰 · 古董鎏金 · Antique Gold & Rust Rose

> 古典油画 · 华丽深邃 · 复古奢感 — 浓郁炽热的锈红与古董鎏金尽显古典油画韵味，一抹松石碧绿与暮青灰蓝巧妙破局。

![Antique Gold & Rust Rose](./assets/palettes/antique-gold-rust-rose.svg)

- **适用场景**：艺术藏品 / 深度杂志 / 复古品牌　|　**正文对比度**：亮色 `14.5:1` · 暗色 `15.82:1` (WCAG AAA)
- **Tokens**: `#9C3D22` · `#C58E2B` · `#74311E` · `#DFB38A` · `#3F5B67` · `#289690` · `#2B1D16`

### 暮紫铁线莲 · 钴蓝 · Clematis & Cobalt Blue

> 复古油画 · 深邃丝绒 · 静谧典雅 — 浓郁深邃的紫红与钴蓝交相辉映，一抹暖阳菊黄点亮画面，尽显油画般的复古静谧。

![Clematis & Cobalt Blue](./assets/palettes/clematis-cobalt-blue.svg)

- **适用场景**：播客音频 / 独立工作室 / 夜间阅读　|　**正文对比度**：亮色 `16.16:1` · 暗色 `16.76:1` (WCAG AAA)
- **Tokens**: `#4A195A` · `#58111A` · `#1341A4` · `#ECCD61` · `#9477A8` · `#8A9FA9` · `#C4C7C8`

### 明艳金黄 · 蓝雪浅蓝 · Golden Trumpet & Plumbago

> 现代明快 · 冷暖撞色 · 金属雅致 — 高饱和亮黄与柔美蓝紫形成轻快冷暖撞色，金属灰与曜石漆黑稳住现代质感，明快雅致。

![Golden Trumpet & Plumbago](./assets/palettes/golden-trumpet-plumbago.svg)

- **适用场景**：消费级 App / 新品发布页 / 交互看板　|　**正文对比度**：亮色 `16.98:1` · 暗色 `16.84:1` (WCAG AAA)
- **Tokens**: `#F8C60C` · `#8391DC` · `#466275` · `#A59E94` · `#5D3F31` · `#C5C8C7` · `#151414`

### 青花靛蓝 · 冰蓝菊影 · Blue Chrysanthemum & Porcelain

> 东方雅韵 · 青花素瓷 · 温润木案 — 清冷雅致的蓝菊与苍翠蓬莱松在暖调灯光与深褐木案衬托下，青花瓷瓶温润古朴，尽显东方雅韵。

![Blue Chrysanthemum & Porcelain](./assets/palettes/blue-chrysanthemum-porcelain.svg)

- **适用场景**：国风品牌 / 茶器瓷艺 / 美学作品集　|　**正文对比度**：亮色 `15.5:1` · 暗色 `16.21:1` (WCAG AAA)
- **Tokens**: `#3D6FA6` · `#7BA5CE` · `#234224` · `#E8C9AE` · `#F0EBE1` · `#6B472E` · `#332118`

### 墨红丝绒 · 玉梅霜白 · Crimson Dahlia & White Plum

> 东方美学 · 浓烈深沉 · 古雅张力 — 浓烈深沉的墨红与绛红花朵在素雅米白底色上舒展，白梅轻盈点缀，古枝与玄铁花器稳重托底，尽显东方美学张力。

![Crimson Dahlia & White Plum](./assets/palettes/crimson-dahlia-white-plum.svg)

- **适用场景**：高定美学 / 艺术策展 / 酒饮私宴　|　**正文对比度**：亮色 `14.41:1` · 暗色 `15.9:1` (WCAG AAA)
- **Tokens**: `#4A0E17` · `#8F1D2C` · `#B23A48` · `#F3EFE0` · `#E6E3DC` · `#4E3C2D` · `#242220`

### 鹅黄花影 · 天青釉蓝 · Butterfly Ranunculus & Pond Vase

> 莫奈春日 · 清透轻盈 · 池塘釉彩 — 清透的霜白与嫩黄花瓣轻盈舒展，与釉面斑驳的蓝绿睡莲瓶相映，宛如莫奈笔下的春日池塘。

![Butterfly Ranunculus & Pond Vase](./assets/palettes/butterfly-ranunculus-pond.svg)

- **适用场景**：生活方式 App / 花艺工作室 / 轻盈博客　|　**正文对比度**：亮色 `13.83:1` · 暗色 `16.39:1` (WCAG AAA)
- **Tokens**: `#F7F7EB` · `#F2EA86` · `#6EBEDB` · `#3A6DC2` · `#87B0E0` · `#89B35C` · `#E8C138`

### 锦瑟 · 雾蓝月白 · Jinse · Fifty Strings

> 唐诗雅韵 · 沧海月明 · 古雅清冷 — 取意“锦瑟无端五十弦”，雾蓝与月白如沧海月明，玉青暖金衬以黛紫鹃红，清冷诗意、古雅隽永。

![Jinse · Fifty Strings](./assets/palettes/jinse-fifty-strings.svg)

- **适用场景**：国风音乐 / 诗词阅读 / 数字文博　|　**正文对比度**：亮色 `14.27:1` · 暗色 `15.53:1` (WCAG AAA)
- **Tokens**: `#6F8FA8` · `#E8EEF0` · `#A8C3B5` · `#C9A45C` · `#7A6B86` · `#8E3F45`

<!-- FLORIS:PALETTES:END -->

---

## 快速使用

### 1. 原生 CSS / HTML

引入 [`themes/css/floris-themes.css`](./themes/css/floris-themes.css)（或按需引入 `themes/css/<id>.css`），通过 `data-theme` 与 `data-mode` 随时切换主题：

```html
<html data-theme="floral-blue-lily" data-mode="light">
  <head>
    <link rel="stylesheet" href="./themes/css/floris-themes.css" />
  </head>
  <body style="background: var(--floris-bg); color: var(--floris-fg);">
    <button style="background: var(--floris-primary); color: var(--floris-primary-fg);">
      立即体验 Floris UI
    </button>
  </body>
</html>
```

### 2. Tailwind CSS v4

在全局样式入口中引入主题变量与 Tailwind v4 `@theme inline` 映射文件：

```css
@import "tailwindcss";
@import "./themes/css/floris-themes.css";
@import "./themes/tailwind/floris-v4.css";
```

即可直接使用 `bg-background`、`text-foreground`、`bg-primary`、`border-border` 等语义化工具类。

### 3. shadcn/ui

直接从 [`themes/shadcn/floris-shadcn.css`](./themes/shadcn/floris-shadcn.css) 复制任意主题的 `:root` 与 `.dark` 变量块到项目的 `app/globals.css` 即可生效。

### 4. Figma Variables

直接导入 [`themes/figma/floris-variables.json`](./themes/figma/floris-variables.json) 即可在设计稿中同步所有 Light / Dark 语义变量与原始色板。

---

## AI 提示词使用指南（Cursor / Antigravity / v0 / Claude）

想让 AI 直接套用 **Floris UI** 的配色与高级微交互帮你生成整个网页或移动端 App？你可以直接使用仓库内置的 [`prompts/`](./prompts/README.md) 提示词包，或在交互体验站的 **「03 · AI 提示词工作室」** 一键复制已自动填入精确色值的提示词：

- [`prompts/web-ui-prompt.md`](./prompts/web-ui-prompt.md) — 网页端 / 落地页 / SaaS 看板生成提示词
- [`prompts/mobile-ui-prompt.md`](./prompts/mobile-ui-prompt.md) — iOS / Android / Flutter / 小程序移动端提示词
- [`prompts/cursor-rules.md`](./prompts/cursor-rules.md) — 可直接放进项目的 `.cursorrules` / `AGENTS.md` 规则文件

---

## 本地预览、Docker 部署与 GitHub Pages

无需 `npm install`，只要本地有 Node.js 18+ 即可运行：

```bash
npm run build
npm run dev
# 访问 http://127.0.0.1:4173
```

或使用 **Docker** 一键容器化部署：

```bash
docker compose up -d --build
# 访问 http://127.0.0.1:8088
```

**部署到 GitHub Pages**：将仓库推送至 GitHub 后，在仓库 **Settings → Pages → Source** 中选择 **GitHub Actions**，内置的 [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) 会自动发布 `docs/` 交互体验站。

---

## 持续扩展新配色

本仓库专为持续扩充色库而设计。当你往本地文件夹里加入新的灵感配色图时：

1. **参考图自动隔离**：[`.gitignore`](./.gitignore) 已严格忽略所有 `.webp`、`.jpg`、`.jpeg`、`.png` 等本地参考图，确保开源仓库中不会混入任何外部图片素材。
2. **新增配置**：在 [`tokens/palettes.json`](./tokens/palettes.json) 中追加新配色的色值与明暗语义映射。
3. **一键全量同步**：
   ```bash
   npm run build
   ```
   脚本会在 1 秒内自动更新：
   - 所有 CSS / Tailwind v4 / shadcn/ui / Figma 主题产物
   - `assets/palettes/<id>.svg` 矢量色卡预览图
   - `docs/` 交互体验站数据源
   - 中英文两份 `README` 中的配色画廊展示区！

详细字段规范请参阅 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。

---

## 设计架构

每套主题将 7 个原始色彩映射为 **18 个前端语义 Token**：

| 层级 | Token 列表 | 职责说明 |
| :--- | :--- | :--- |
| **画布与容器** | `--floris-bg`, `--floris-surface`, `--floris-surface-alt`, `--floris-surface-tint` | 低眩光阅读底色、卡片层级与轻染色背景 |
| **文字层级** | `--floris-fg`, `--floris-fg-muted` | 温润深墨主文字与次级说明文字（通过 AAA 对比度） |
| **交互主色** | `--floris-primary`, `--floris-primary-fg`, `--floris-secondary`, `--floris-secondary-fg` | 主按钮、激活态与次级徽章 |
| **点睛与边框** | `--floris-accent`, `--floris-accent-soft`, `--floris-accent-fg`, `--floris-border`, `--floris-ring` | 焦点强调、环境光晕、柔和分割线与聚焦外环 |
| **状态反馈** | `--floris-success`, `--floris-warning`, `--floris-danger` | 与当前主题色调和谐统一的状态提示色 |

---

## 交互与动效致谢

`docs/` 体验站的微交互与组件设计汲取了以下优秀开源项目的灵感：

- [React Bits](https://github.com/DavidHDev/react-bits) — 光标追踪聚光灯卡片与 3D 视差卡片
- [Magic UI](https://github.com/magicuidesign/magicui) — 流光边框（Border Beam）、扫光按钮、数字滚动与无限跑马灯
- [Motion Primitives](https://github.com/ibelick/motion-primitives) — 弹簧滑动胶囊标签与模糊渐显文字入场
- [shadcn/ui](https://github.com/shadcn-ui/ui) — 语义化 Token 驱动的现代组件架构
- [Codrops](https://github.com/codrops) — 编辑排版节奏与触感美学

---

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源，可自由用于个人与商业项目。
