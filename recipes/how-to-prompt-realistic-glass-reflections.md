# How to Prompt Realistic Glass Reflections：真实玻璃反射提示词公式与可复现模板

> 主关键词：`how to prompt realistic glass reflections` · 质检评分：92 · 在线专题：[Atelier Gallery](https://ai8a.cn/gallery/how-to-prompt-realistic-glass-reflections/) · [一键打开 Atelier 复刻](https://ai8a.cn/?prompt=%E9%80%8F%E6%98%8E%E7%8E%BB%E7%92%83%E9%A6%99%E6%B0%B4%E7%93%B6%E7%9A%84%E5%86%99%E5%AE%9E%E5%95%86%E6%8B%8D%E4%BA%A7%E5%93%81%E5%9B%BE%EF%BC%8C%E7%BD%AE%E4%BA%8E%E5%93%91%E5%85%89%E6%B5%85%E7%81%B0%E5%8F%B0%E9%9D%A2%EF%BC%8C%E5%B9%B2%E5%87%80%E7%9A%84%E6%B5%85%E7%81%B0%E8%83%8C%E6%99%AF%E5%B9%B6%E4%BF%9D%E7%95%99%E5%85%85%E8%B6%B3%E7%95%99%E7%99%BD%EF%BC%9B%E4%B8%A4%E6%9D%A1%E7%AA%84%E8%80%8C%E8%BF%9E%E7%BB%AD%E7%9A%84%E7%AB%96%E5%90%91%E6%9D%A1%E5%BD%A2%E6%9F%94%E5%85%89%E7%AE%B1%E5%8F%8D%E5%B0%84%E6%B2%BF%E7%93%B6%E8%BA%AB%E5%B7%A6%E5%8F%B3%E8%BE%B9%E7%BC%98%E5%87%BA%E7%8E%B0%EF%BC%8C%E7%93%B6%E8%82%A9%E4%B8%8A%E6%9C%89%E4%B8%80%E5%A4%84%E5%85%8B%E5%88%B6%E7%9A%84%E6%9F%94%E5%92%8C%E7%9F%A9%E5%BD%A2%E7%AA%97%E6%A1%86%E5%8F%8D%E5%B0%84%EF%BC%9B%E5%8F%8D%E5%B0%84%E9%9A%8F%E7%8E%BB%E7%92%83%E6%9B%B2%E9%9D%A2%E8%87%AA%E7%84%B6%E5%BC%AF%E6%9B%B2%E5%92%8C%E5%8E%8B%E7%BC%A9%EF%BC%8C%E7%8E%BB%E7%92%83%E8%BE%B9%E7%BC%98%E6%B8%85%E6%99%B0%EF%BC%8C%E9%AB%98%E5%85%89%E8%BF%87%E6%B8%A1%E5%8F%97%E6%8E%A7%E4%B8%94%E4%B8%8D%E8%BF%87%E6%9B%9D%EF%BC%9B%E5%8E%9A%E7%93%B6%E5%BA%95%E4%BA%A7%E7%94%9F%E8%BD%BB%E5%BE%AE%E6%8A%98%E5%B0%84%EF%BC%8C%E5%8F%B0%E9%9D%A2%E6%9C%89%E8%BD%BB%E5%BE%AE%E5%80%92%E5%BD%B1%EF%BC%8C%E7%93%B6%E5%BA%95%E4%B8%8B%E6%96%B9%E6%9C%89%E6%9F%94%E5%92%8C%E8%87%AA%E7%84%B6%E7%9A%84%E6%8E%A5%E8%A7%A6%E9%98%B4%E5%BD%B1%EF%BC%9B%E9%80%8F%E6%98%8E%E5%BA%A6%E7%9C%9F%E5%AE%9E%EF%BC%8C%E8%89%B2%E5%BD%A9%E4%B8%AD%E6%80%A7%EF%BC%8C%E6%97%A0%E6%96%87%E5%AD%97%E3%80%81%E6%97%A0%E5%93%81%E7%89%8C%E6%A0%87%E8%AF%86%E3%80%81%E6%97%A0%E4%BA%BA%E7%89%A9%E3%80%81%E6%97%A0%E5%BD%A9%E8%99%B9%E8%89%B2%E6%95%A3%E3%80%81%E6%97%A0%E5%8F%8C%E9%87%8D%E9%95%9C%E5%83%8F%E3%80%81%E6%97%A0%E6%BC%82%E6%B5%AE%E9%AB%98%E5%85%89%E3%80%81%E6%97%A0%E5%A1%91%E6%96%99%E6%84%9F)

要写出真实的玻璃反射提示词，核心不是堆叠“photorealistic、8K、ultra detailed”，而是把反射拆成八个可控制变量：反射来源、反射形状、出现位置、边缘锐度、亮度层级、曲面形变、折射偏移和负面约束。先指定被反射的对象，例如条形柔光箱、窗框或桌面，再说明它落在瓶身的哪个部位、边缘是锐利还是柔和、亮度是否低于主体高光、是否随曲面弯曲，最后排除随机彩虹光、镜面复制、漂浮高光和塑料感，这样生成的反射才有来源、有位置、有形变，而不是随机贴在玻璃表面的白色光斑。

![AI 生成示例 · AI生成视觉示例：透明玻璃香水瓶的静态商拍样图，瓶身呈现连续的条形柔光箱反射与克制的窗框形高光，反射随曲面自然弯曲，浅灰台面带轻微倒影和自然接触阴影，背景干净留白，无文字和品牌标识。](https://5mov.com/v/AewI5GZisp0ujdxWu8gWDTWzJJhUCLP7cSAR-5XrbxzMLczsIEiUvGEKEBcaGYpPv-edWz1cVO8LEUVSqoYYwXEGu3XnEMYmD1uuP9b2SwHKuNoG-f3pPJgEOIBst6mPPsk214K-hbPGyl8dTdVAmeSJBKmjuwrpm43kA1TWxkRY2TUk0ESVIim-_3LGplHsN6miODdQTIMRJZ9EaGBMngqkh7_2XOQ.webp)

*注：以上样图为 AI 生成示例（由 Atelier 5mov.com 静态直链托管）。*

## 可复制提示词（中文）

```text
透明玻璃香水瓶的写实商拍产品图，置于哑光浅灰台面，干净的浅灰背景并保留充足留白；两条窄而连续的竖向条形柔光箱反射沿瓶身左右边缘出现，瓶肩上有一处克制的柔和矩形窗框反射；反射随玻璃曲面自然弯曲和压缩，玻璃边缘清晰，高光过渡受控且不过曝；厚瓶底产生轻微折射，台面有轻微倒影，瓶底下方有柔和自然的接触阴影；透明度真实，色彩中性，无文字、无品牌标识、无人物、无彩虹色散、无双重镜像、无漂浮高光、无塑料感
```

## Copyable Prompt (English)

```text
Photorealistic commercial product photo of a clear glass perfume bottle on a matte light gray surface, clean pale gray background with generous negative space, two narrow vertical strip softbox reflections running continuously along the left and right edges of the bottle, one restrained soft rectangular window-frame reflection on the upper shoulder, reflections gently bending and compressing with the curved glass surface, crisp glass edges with controlled highlight roll-off, subtle refraction through the thick glass base, faint tabletop reflection, soft natural contact shadow beneath the bottle, realistic transparency, neutral color, no text, no logo, no people, no blown highlights, no rainbow dispersion, no duplicated mirror image, no floating highlights, no plastic look
```

## 实操详解与对比

要写出真实的玻璃反射提示词，核心不是堆叠“photorealistic、8K、ultra detailed”，而是把反射拆成八个可控制变量：反射来源、反射形状、出现位置、边缘锐度、亮度层级、曲面形变、折射偏移和负面约束。先指定被反射的对象，例如条形柔光箱、窗框或桌面，再说明它落在瓶身的哪个部位、边缘是锐利还是柔和、亮度是否低于主体高光、是否随曲面弯曲，最后排除随机彩虹光、镜面复制、漂浮高光和塑料感，这样生成的反射才有来源、有位置、有形变，而不是随机贴在玻璃表面的白色光斑。

## 适用场景与样图说明

这套写法适用于香水瓶、饮料杯、玻璃器皿和橱窗场景。本专题所说的样图为 AI 生成视觉示例：透明玻璃香水瓶置于浅灰台面，瓶身呈现连续的条形柔光箱反射与克制的窗框形高光，反射随曲面自然弯曲，台面带轻微倒影和自然接触阴影，背景干净留白，无文字和品牌标识。它不是相机实拍，也不是商家客户案例。

它与另外两类教程的区别是：透明玻璃瓶轮廓光教程主要解决瓶体边缘如何从背景中分离；editorial perfume lighting AI prompt 主要解决杂志感布光、氛围和构图；本文只解决“玻璃表面到底反射了什么，以及反射为什么看起来真实”。

## 材料与参数

- 主体：透明玻璃香水瓶、饮料杯、玻璃杯或玻璃器皿，优先选择轮廓清楚、瓶壁或杯壁厚度可描述的对象。
- 台面：浅灰、白色或低反光哑光台面；需要桌面倒影时，再明确写 faint tabletop reflection，不要同时要求镜面台面和哑光台面。
- 背景：干净浅色背景并保留留白，避免背景线条与瓶身反射互相干扰。
- 反射来源：条形柔光箱、窗框、建筑线条、桌面倒影四选一作为主反射，至多再加一个弱反射。
- 建议画幅：横版商拍可尝试 4:3 或 3:2；竖版电商图可尝试 4:5。以上只是构图建议，不是已验证的固定参数。
- 建议镜头感：产品图可写 eye-level product photography、85mm lens look 作为视觉建议；这不代表真实相机曝光参数已被验证。
- 建议生成批次：同一提示词先生成 4 张，只比较反射形状是否连续、位置是否稳定，再改一个变量，不要一次同时改光源、背景和材质。

## 八个反射变量

1. **反射来源**：写清反射来自什么，例如 two vertical strip softboxes、a rectangular window frame、the light gray tabletop。没有来源的 highlight 容易变成漂浮白斑。
2. **反射形状**：写 narrow vertical strips、soft rectangular frame、thin horizontal line，不要只写 beautiful reflections。
3. **出现位置**：写 along both vertical edges、on the upper shoulder、across the lower third，避免反射随机出现在瓶盖、标签和背景上。
4. **边缘锐度**：条形柔光箱可用 crisp but softly rolled-off edges；窗框可用 soft edges；桌面倒影可用 blurred and fading edges。
5. **亮度层级**：主反射最亮，次反射更弱，桌面倒影最弱。可写 controlled highlight roll-off、no blown highlights、secondary reflection dimmer than the main strip reflections。
6. **曲面形变**：写 reflections gently bend and compress with the curved glass surface，避免把反射画成不随瓶身变化的直尺线。
7. **折射偏移**：写 subtle refraction through the thick glass base、background lines slightly offset through the glass，表现玻璃厚度。
8. **负面约束**：排除 no rainbow dispersion、no duplicated mirror image、no floating highlights、no plastic look、no random light spots。

## 编号实操

1. 先只写主体和场景：透明玻璃香水瓶、浅灰台面、干净留白背景、无文字、无品牌标识。此时不要加入彩色灯光、烟雾或复杂道具。
2. 选择一个主反射来源：商拍感优先条形柔光箱，生活感优先窗框，电商台面感优先桌面倒影。
3. 给主反射补齐形状和位置：例如“两条窄的竖向条形反射，沿瓶身左右边缘连续出现”。
4. 加入亮度控制：要求高光有渐变过渡、不过曝，次反射和桌面倒影逐级变弱。
5. 加入曲面形变和折射：要求反射随瓶身弯曲，厚瓶底产生轻微折射偏移。
6. 最后加入负面约束：排除彩虹色散、双重镜像、漂浮高光、塑料感和随机光斑。
7. 检查生成结果：反射是否连续、是否贴合曲面、边缘是否能与背景区分、台面倒影是否弱于瓶身反射、接触阴影是否位于瓶底下方。
8. 若结果不稳定，每次只修改一个变量：先改反射形状，再改亮度，最后改边缘锐度；不要同时更换主体、背景和光源。

## 可复制英文主模板

```text
Photorealistic commercial product photo of a clear glass perfume bottle on a matte light gray surface, clean pale gray background with generous negative space, two narrow vertical strip softbox reflections running continuously along the left and right edges of the bottle, one restrained soft rectangular window-frame reflection on the upper shoulder, reflections gently bending and compressing with the curved glass surface, crisp glass edges with controlled highlight roll-off, subtle refraction through the thick glass base, faint tabletop reflection, soft natural contact shadow beneath the bottle, realistic transparency, neutral color, no text, no logo, no people, no blown highlights, no rainbow dispersion, no duplicated mirror image, no floating highlights, no plastic look
```

## 中文对照模板

```text
透明玻璃香水瓶的写实商拍产品图，置于哑光浅灰台面，干净的浅灰背景并保留充足留白；两条窄而连续的竖向条形柔光箱反射沿瓶身左右边缘出现，瓶肩上有一处克制的柔和矩形窗框反射；反射随玻璃曲面自然弯曲和压缩，玻璃边缘清晰，高光过渡受控且不过曝；厚瓶底产生轻微折射，台面有 faint 的轻微倒影，瓶底下方有柔和自然的接触阴影；透明度真实，色彩中性，无文字、无品牌标识、无人物、无彩虹色散、无双重镜像、无漂浮高光、无塑料感
```

## 三种反射写法

### 1. 条形柔光箱反射

适合香水瓶、化妆品瓶和需要清晰轮廓的商拍图。关键句是：`two narrow vertical strip softbox reflections running continuously along both edges of the glass, gently bending with the curved surface, controlled highlight roll-off, no blown highlights`。

### 2. 窗框反射

适合饮料杯、玻璃器皿和生活方式场景。关键句是：`one soft rectangular window-frame reflection on the upper shoulder of the glass, dimmer than the main highlight, soft edges, following the curvature of the glass`。窗框只写一处，避免整面玻璃变成窗户镜像。

### 3. 桌面倒影

适合浅色台面和电商产品图。关键句是：`a faint, blurred tabletop reflection directly beneath the bottle, weaker than the reflections on the glass, fading with distance, with a soft contact shadow at the base`。倒影必须位于瓶底下方并逐渐消失，不能与瓶身等亮。

## 三档反射强度配方

| 强度 | 适合场景 | 英文关键句 | 检查标准 |
|---|---|---|---|
| 弱反射 | 极简电商图、浅色背景 | faint narrow reflections, very soft edges, low contrast | 能看出玻璃边缘，但反射不抢主体 |
| 标准反射 | 香水瓶、玻璃器皿商拍 | continuous strip softbox reflections, controlled highlight roll-off | 反射连续、随曲面弯曲、不过曝 |
| 强反射 | 橱窗、夜景玻璃、建筑玻璃 | bright architectural reflections across the glass, still following surface curvature | 反射明显，但仍能分辨玻璃本体和被反射环境 |

## 五类失败与修正

| 失败现象 | 常见原因 | 修正写法 | 不要这样改 |
|---|---|---|---|
| 反射过曝，变成纯白块 | 只写 bright highlights，没有亮度层级 | 加 controlled highlight roll-off、no blown highlights，并降低次反射亮度 | 不要继续加 ultra bright、glowing |
| 反射形状随机 | 没有指定反射来源和形状 | 明确 strip softbox、window frame 或 tabletop，并写出现位置 | 不要只写 beautiful reflections |
| 双重镜像 | 同时要求镜面反射、桌面倒影和完整倒影 | 只保留一个主反射，桌面倒影写 faint and blurred | 不要写 perfect mirror reflection |
| 边缘融进背景 | 玻璃、背景、台面亮度太接近 | 加 crisp glass edges、subtle darker outline through refraction，并让背景保持干净留白 | 不要用复杂花纹背景掩盖问题 |
| 彩虹色散过重 | 加入 prism、rainbow、iridescent 等词 | 删除彩虹相关词，加 no rainbow dispersion、neutral color | 不要同时要求 neutral color 和 rainbow glow |

## 检查清单

- 反射来源是否能被说清：柔光箱、窗框、建筑线条或桌面。
- 反射形状是否连续，而不是断续的随机白点。
- 反射位置是否落在瓶身或杯身，而不是漂浮在背景中。
- 反射是否随曲面弯曲、压缩或拉伸。
- 主反射、次反射、桌面倒影是否有明确的亮度层级。
- 玻璃边缘是否清晰，厚底或厚壁是否有轻微折射偏移。
- 是否排除了彩虹色散、双重镜像、漂浮高光和塑料感。
- 样图是否明确标注为 AI 生成视觉示例，而不是相机实拍或客户案例。

读者可以带着上面的英文主模板前往 https://ai8a.cn/ 复刻，再按检查清单逐项修改一个变量。

## FAQ

### 为什么玻璃反射看起来像贴上去的白条？

通常是因为只写了 white highlight，没有写反射来源、曲面形变和边缘过渡。改成 strip softbox reflection，并加入 gently bending with the curved glass surface 与 controlled highlight roll-off。

### 条形柔光箱反射和窗框反射可以同时写吗？

可以，但要分主次。条形反射作为主反射保持连续，窗框反射写成 one restrained、dimmer、soft-edged reflection，避免两个反射同等亮度互相竞争。

### 如何避免玻璃出现彩虹光？

删除 prism、rainbow、iridescent、holographic 等词，加入 neutral color 与 no rainbow dispersion。若仍出现色散，先降低反射强度，再检查是否写了 colorful studio lighting。

### 桌面倒影应该写多强？

普通商拍建议写 faint、blurred、fading with distance，并明确 weaker than the reflections on the glass。只有明确需要镜面台面时，才使用 stronger mirror-like tabletop reflection。

### 负面提示词最少要包含什么？

至少包含 no blown highlights、no rainbow dispersion、no duplicated mirror image、no floating highlights、no plastic look、no random light spots。负面词要对应具体失败，不要堆叠无关词汇。

## 分步操作

1. **写主体和场景**：先只写透明玻璃香水瓶、浅灰台面、干净留白背景、无文字、无品牌标识，不加入彩色灯光、烟雾或复杂道具。
2. **选择主反射来源**：商拍感优先条形柔光箱，生活感优先窗框，电商台面感优先桌面倒影，只选一个作为主反射。
3. **补齐形状和位置**：例如写两条窄的竖向条形反射沿瓶身左右边缘连续出现，避免反射随机漂浮。
4. **加入亮度控制**：要求高光有渐变过渡、不过曝，次反射和桌面倒影逐级变弱。
5. **加入曲面形变和折射**：要求反射随瓶身弯曲，厚瓶底产生轻微折射偏移。
6. **加入负面约束**：排除彩虹色散、双重镜像、漂浮高光、塑料感和随机光斑。
7. **检查生成结果**：检查反射是否连续、是否贴合曲面、边缘是否可辨、台面倒影是否弱于瓶身反射、接触阴影是否位于瓶底下方。
8. **单变量修正**：结果不稳定时每次只修改一个变量，先改反射形状，再改亮度，最后改边缘锐度。

## 常见问答（FAQ）

### 为什么玻璃反射看起来像贴上去的白条？

通常是因为只写了 white highlight，没有写反射来源、曲面形变和边缘过渡。改成 strip softbox reflection，并加入 gently bending with the curved glass surface 与 controlled highlight roll-off。

### 条形柔光箱反射和窗框反射可以同时写吗？

可以，但要分主次。条形反射作为主反射保持连续，窗框反射写成 one restrained、dimmer、soft-edged reflection，避免两个反射同等亮度互相竞争。

### 如何避免玻璃出现彩虹光？

删除 prism、rainbow、iridescent、holographic 等词，加入 neutral color 与 no rainbow dispersion。若仍出现色散，先降低反射强度，再检查是否写了 colorful studio lighting。

### 桌面倒影应该写多强？

普通商拍建议写 faint、blurred、fading with distance，并明确 weaker than the reflections on the glass。只有明确需要镜面台面时，才使用 stronger mirror-like tabletop reflection。

### 负面提示词最少要包含什么？

至少包含 no blown highlights、no rainbow dispersion、no duplicated mirror image、no floating highlights、no plastic look、no random light spots。负面词要对应具体失败，不要堆叠无关词汇。

---
立即体验与复刻本配方：[https://ai8a.cn/](https://ai8a.cn/?prompt=%E9%80%8F%E6%98%8E%E7%8E%BB%E7%92%83%E9%A6%99%E6%B0%B4%E7%93%B6%E7%9A%84%E5%86%99%E5%AE%9E%E5%95%86%E6%8B%8D%E4%BA%A7%E5%93%81%E5%9B%BE%EF%BC%8C%E7%BD%AE%E4%BA%8E%E5%93%91%E5%85%89%E6%B5%85%E7%81%B0%E5%8F%B0%E9%9D%A2%EF%BC%8C%E5%B9%B2%E5%87%80%E7%9A%84%E6%B5%85%E7%81%B0%E8%83%8C%E6%99%AF%E5%B9%B6%E4%BF%9D%E7%95%99%E5%85%85%E8%B6%B3%E7%95%99%E7%99%BD%EF%BC%9B%E4%B8%A4%E6%9D%A1%E7%AA%84%E8%80%8C%E8%BF%9E%E7%BB%AD%E7%9A%84%E7%AB%96%E5%90%91%E6%9D%A1%E5%BD%A2%E6%9F%94%E5%85%89%E7%AE%B1%E5%8F%8D%E5%B0%84%E6%B2%BF%E7%93%B6%E8%BA%AB%E5%B7%A6%E5%8F%B3%E8%BE%B9%E7%BC%98%E5%87%BA%E7%8E%B0%EF%BC%8C%E7%93%B6%E8%82%A9%E4%B8%8A%E6%9C%89%E4%B8%80%E5%A4%84%E5%85%8B%E5%88%B6%E7%9A%84%E6%9F%94%E5%92%8C%E7%9F%A9%E5%BD%A2%E7%AA%97%E6%A1%86%E5%8F%8D%E5%B0%84%EF%BC%9B%E5%8F%8D%E5%B0%84%E9%9A%8F%E7%8E%BB%E7%92%83%E6%9B%B2%E9%9D%A2%E8%87%AA%E7%84%B6%E5%BC%AF%E6%9B%B2%E5%92%8C%E5%8E%8B%E7%BC%A9%EF%BC%8C%E7%8E%BB%E7%92%83%E8%BE%B9%E7%BC%98%E6%B8%85%E6%99%B0%EF%BC%8C%E9%AB%98%E5%85%89%E8%BF%87%E6%B8%A1%E5%8F%97%E6%8E%A7%E4%B8%94%E4%B8%8D%E8%BF%87%E6%9B%9D%EF%BC%9B%E5%8E%9A%E7%93%B6%E5%BA%95%E4%BA%A7%E7%94%9F%E8%BD%BB%E5%BE%AE%E6%8A%98%E5%B0%84%EF%BC%8C%E5%8F%B0%E9%9D%A2%E6%9C%89%E8%BD%BB%E5%BE%AE%E5%80%92%E5%BD%B1%EF%BC%8C%E7%93%B6%E5%BA%95%E4%B8%8B%E6%96%B9%E6%9C%89%E6%9F%94%E5%92%8C%E8%87%AA%E7%84%B6%E7%9A%84%E6%8E%A5%E8%A7%A6%E9%98%B4%E5%BD%B1%EF%BC%9B%E9%80%8F%E6%98%8E%E5%BA%A6%E7%9C%9F%E5%AE%9E%EF%BC%8C%E8%89%B2%E5%BD%A9%E4%B8%AD%E6%80%A7%EF%BC%8C%E6%97%A0%E6%96%87%E5%AD%97%E3%80%81%E6%97%A0%E5%93%81%E7%89%8C%E6%A0%87%E8%AF%86%E3%80%81%E6%97%A0%E4%BA%BA%E7%89%A9%E3%80%81%E6%97%A0%E5%BD%A9%E8%99%B9%E8%89%B2%E6%95%A3%E3%80%81%E6%97%A0%E5%8F%8C%E9%87%8D%E9%95%9C%E5%83%8F%E3%80%81%E6%97%A0%E6%BC%82%E6%B5%AE%E9%AB%98%E5%85%89%E3%80%81%E6%97%A0%E5%A1%91%E6%96%99%E6%84%9F) | 更多视觉配方：[https://ai8a.cn/gallery/](https://ai8a.cn/gallery/)
