# AI 图像提示词怎样控制材质和反射：粗糙度、高光形状与环境倒影的可复现配方

> 主关键词：`AI 图像提示词怎样控制材质和反射` · 质检评分：92 · 在线专题：[Atelier Gallery](https://ai8a.cn/gallery/ai-image-prompt-control-materials-and-reflections/) · [一键打开 Atelier 复刻](https://ai8a.cn/?prompt=%E7%9C%9F%E5%AE%9E%E5%95%86%E6%8B%8D%E9%9D%99%E7%89%A9%E5%9B%BE%EF%BC%8C%E6%B5%85%E7%81%B0%E6%91%84%E5%BD%B1%E5%8F%B0%E9%9D%A2%E4%B8%8A%E5%B9%B6%E7%BD%AE%E5%93%91%E5%85%89%E9%99%B6%E7%93%B7%E7%BD%90%E3%80%81%E6%8B%89%E4%B8%9D%E9%87%91%E5%B1%9E%E7%9B%96%E5%92%8C%E9%80%8F%E6%98%8E%E7%8E%BB%E7%92%83%E7%93%B6%EF%BC%8C%E8%83%8C%E6%99%AF%E7%AE%80%E6%B4%81%EF%BC%8C%E5%B9%B3%E8%A7%86%E6%9C%BA%E4%BD%8D%EF%BC%8C%E4%B8%BB%E4%BD%93%E4%B8%8B%E6%96%B9%E6%9C%89%E8%87%AA%E7%84%B6%E6%8E%A5%E8%A7%A6%E9%98%B4%E5%BD%B1%E3%80%82%E5%8F%AA%E4%BD%BF%E7%94%A8%E5%B7%A6%E4%BE%A7%E4%B8%80%E6%94%AF%E7%AB%96%E5%90%91%E6%9D%A1%E5%BD%A2%E6%9F%94%E5%85%89%E3%80%82%E5%93%91%E5%85%89%E9%99%B6%E7%93%B7%E4%B8%BA%E7%BB%86%E5%BE%AE%E9%A2%97%E7%B2%92%E8%A1%A8%E9%9D%A2%EF%BC%8C%E9%AB%98%E7%B2%97%E7%B3%99%E5%BA%A6%EF%BC%8C%E4%BD%8E%E5%85%89%E6%B3%BD%EF%BC%8C%E5%BD%A2%E6%88%90%E5%AE%BD%E8%80%8C%E6%9F%94%E3%80%81%E8%BE%B9%E7%BC%98%E6%B8%90%E9%9A%90%E7%9A%84%E6%89%A9%E6%95%A3%E9%AB%98%E5%85%89%EF%BC%9B%E6%8B%89%E4%B8%9D%E9%87%91%E5%B1%9E%E6%9C%89%E6%96%B9%E5%90%91%E4%B8%80%E8%87%B4%E7%9A%84%E7%BB%86%E5%AF%86%E6%8B%89%E4%B8%9D%E7%BA%B9%EF%BC%8C%E4%B8%AD%E7%AD%89%E7%B2%97%E7%B3%99%E5%BA%A6%EF%BC%8C%E5%BD%A2%E6%88%90%E6%B2%BF%E6%8B%89%E4%B8%9D%E6%96%B9%E5%90%91%E5%BB%B6%E4%BC%B8%E7%9A%84%E7%AA%84%E9%AB%98%E5%85%89%EF%BC%9B%E9%80%8F%E6%98%8E%E7%8E%BB%E7%92%83%E8%BE%B9%E7%BC%98%E5%8E%9A%E5%BA%A6%E5%8F%AF%E8%A7%81%EF%BC%8C%E4%BD%8E%E7%B2%97%E7%B3%99%E5%BA%A6%EF%BC%8C%E5%BD%A2%E6%88%90%E6%B8%85%E6%99%B0%E8%BF%9E%E7%BB%AD%E7%9A%84%E8%BE%B9%E7%BC%98%E5%8F%8D%E5%B0%84%E5%92%8C%E8%BD%BB%E5%BE%AE%E6%8A%98%E5%B0%84%EF%BC%8C%E5%8F%AA%E5%8F%8D%E5%B0%84%E5%B7%A6%E4%BE%A7%E6%9D%A1%E5%BD%A2%E6%9F%94%E5%85%89%E3%80%82%E4%B8%89%E7%A7%8D%E6%9D%90%E8%B4%A8%E7%9A%84%E5%8F%8D%E5%B0%84%E6%B8%85%E6%99%B0%E5%BA%A6%E6%98%8E%E6%98%BE%E4%B8%8D%E5%90%8C%EF%BC%8C%E6%9A%97%E9%83%A8%E4%BF%9D%E7%95%99%E7%BA%B9%E7%90%86%EF%BC%8C%E7%9C%9F%E5%AE%9E%E6%9D%90%E8%B4%A8%E6%AF%94%E4%BE%8B%EF%BC%8C%20plain%20true-to-life%20color%E3%80%82%E4%B8%8D%E8%A6%81%E5%A1%91%E6%96%99%E5%85%89%E6%B3%BD%EF%BC%8C%E4%B8%8D%E8%A6%81%E9%95%9C%E9%9D%A2%E4%B9%B1%E5%8F%8D%E5%B0%84%EF%BC%8C%E4%B8%8D%E8%A6%81%E5%BD%A9%E8%99%B9%E7%9C%A9%E5%85%89%EF%BC%8C%E4%B8%8D%E8%A6%81%E6%BC%82%E6%B5%AE%E9%AB%98%E5%85%89%EF%BC%8C%E4%B8%8D%E8%A6%81%E5%A4%8D%E5%88%B6%E5%80%92%E5%BD%B1%EF%BC%8C%E4%B8%8D%E8%A6%81%E6%96%87%E5%AD%97%EF%BC%8C%E4%B8%8D%E8%A6%81%E6%A0%87%E5%BF%97%E3%80%82)

AI 图像提示词控制材质和反射，不能只写“高级质感、真实光泽”，而要依次写清五件事：材质基底与微观纹理、粗糙度或光泽度、被反射的光源形状、高光出现的位置与边缘锐度、需要排除的错误反射；同一画面只设一个主光方向时，不同材质应呈现不同的高光宽度和反射清晰度，而不是全表面均匀发亮。

![AI 生成示例 · AI生成视觉示例：浅灰摄影台面上并置哑光陶瓷罐、拉丝金属盖与透明玻璃瓶，左侧条形柔光在三种材质上形成由宽而柔、细而带拉丝纹理、到清晰连续边缘反射的差异化高光，背景简洁，主体下方保留自然接触阴影。](https://5mov.com/v/ARfbjiYYSVBZd9z0v-ObBVQgBqK_FGUIu1wJuBdu2-Xgj-JM81685F0JbaBHkwk3EhPBC-nYlcq61tcKgPEuLiD8HMyiRV5NX1uvTm_UNsNBQusvLv4C2jHGvYE9_24AeyH2f6TfX82ReSlv1en3EH8VhTElMSJH3cfcxByKgacr0qi_jQmR97H8Ufprwlr6HIOaHyqooABsdizWstr3SD8Ns5QaEEo.webp)

*注：以上样图为 AI 生成示例（由 Atelier 5mov.com 静态直链托管）。*

## 可复制提示词（中文）

```text
真实商拍静物图，浅灰摄影台面上并置哑光陶瓷罐、拉丝金属盖和透明玻璃瓶，背景简洁，平视机位，主体下方有自然接触阴影。只使用左侧一支竖向条形柔光。哑光陶瓷为细微颗粒表面，高粗糙度，低光泽，形成宽而柔、边缘渐隐的扩散高光；拉丝金属有方向一致的细密拉丝纹，中等粗糙度，形成沿拉丝方向延伸的窄高光；透明玻璃边缘厚度可见，低粗糙度，形成清晰连续的边缘反射和轻微折射，只反射左侧条形柔光。三种材质的反射清晰度明显不同，暗部保留纹理，真实材质比例， plain true-to-life color。不要塑料光泽，不要镜面乱反射，不要彩虹眩光，不要漂浮高光，不要复制倒影，不要文字，不要标志。
```

## Copyable Prompt (English)

```text
Photorealistic commercial still-life product photography, a matte ceramic jar, a brushed metal cap, and a clear glass bottle arranged side by side on a light gray studio surface, simple neutral background, eye-level camera, natural contact shadows beneath the objects. Use only one vertical strip softbox from the left. The matte ceramic has a fine granular surface, high roughness and low gloss, with a broad diffused highlight and a softly fading edge. The brushed metal has consistent fine parallel grain and medium roughness, with a narrow directional highlight following the brushed texture. The transparent glass shows visible edge thickness, low roughness, a clean continuous edge reflection and gentle refraction, reflecting only the left strip softbox. The three materials must show clearly different reflection clarity, with texture preserved in the shadows and plain true-to-life color. No plastic sheen, no random mirror reflections, no rainbow glare, no floating highlights, no duplicated reflections, no text, no logo.
```

## 实操详解与对比

AI 图像提示词控制材质和反射，不能只写“高级质感、真实光泽”，而要依次写清五件事：材质基底与微观纹理、粗糙度或光泽度、被反射的光源形状、高光出现的位置与边缘锐度、需要排除的错误反射；同一画面只设一个主光方向时，不同材质应呈现不同的高光宽度和反射清晰度，而不是全表面均匀发亮。

## 先分清五个控制量

1. **材质基底**：先写物体是什么，例如哑光陶瓷、拉丝金属、透明玻璃，不要只写“瓶子、盖子、容器”。
2. **微观纹理**：补充细微颗粒、拉丝方向、皮革毛孔、织物经纬等近看可见的结构。纹理决定高光会不会把表面冲成塑料。
3. **粗糙度与光泽度**：粗糙度高通常对应宽而柔的高光；粗糙度低通常对应窄而清晰的反射。这里的“高、低”是提示词中的相对描述，不等同于某个渲染软件已经验证的参数。
4. **反射来源与高光形状**：写明反射的是左侧竖向条形柔光、窗框还是天花板灯带，并限定高光是宽带、细线、连续边缘还是局部亮斑。
5. **位置、层级与负面约束**：写清高光落在左侧、边缘或曲面转折处，亮度低于或高于背景，并排除彩虹光、镜面复制、漂浮高光和随机反射。

## 材料与起始参数

以下数值和比例只作为可复现的起始建议，未经本轮实测验证；每次只改一个变量，才能判断是哪一句起了作用。

- **主体组合**：哑光陶瓷罐、拉丝金属盖、透明玻璃瓶并置。
- **台面与背景**：浅灰摄影台面，背景简洁，避免背景图案被误写成玻璃或金属倒影。
- **主光**：只用左侧竖向条形柔光；不要同时写左右双灯、环形灯和窗光，否则高光位置容易漂移。
- **机位建议**：平视或接近平视，先保证三种材质的侧面反射都能被看见。
- **画幅建议**：可先用 4:5 或 1:1 做对照；这只是构图起点，不代表平台效果承诺。
- **阴影**：主体下方保留自然接触阴影，阴影方向应与左侧主光相容，不要出现无来源的第二组硬影。
- **样图说明**：AI生成视觉示例：浅灰摄影台面上并置哑光陶瓷罐、拉丝金属盖与透明玻璃瓶，左侧条形柔光在三种材质上形成由宽而柔、细而带拉丝纹理、到清晰连续边缘反射的差异化高光，背景简洁，主体下方保留自然接触阴影。样图不是相机实拍，也不是商家客户案例。

## 编号实操

1. **先写材质句**：用“材质＋微观纹理＋粗糙度”描述每个主体。例如：“哑光陶瓷，细微颗粒表面，高粗糙度，低光泽”。
2. **再写统一光源**：只写一个主光来源：“左侧一支竖向条形柔光”。不要在同一提示词里再添加右侧窗光或顶部射灯。
3. **给每种材质分配高光形状**：陶瓷写宽而柔的扩散高光；拉丝金属写沿拉丝方向延伸的窄高光；玻璃写连续、清晰的边缘反射和轻微折射。
4. **限定反射内容**：明确反射的是条形柔光的形状，不反射人物、房间、彩色霓虹或不存在的窗户。
5. **写亮度层级**：要求高光有明暗过渡，暗部保留纹理，避免整件产品同等亮度。可用“高光只占左侧小面积，其余表面保持原材质明暗”约束。
6. **加入负面约束**：排除塑料光泽、镜面乱反射、彩虹眩光、漂浮亮斑、复制倒影、文字和标志。
7. **按固定顺序检查**：先看光源方向是否统一，再看高光形状是否随材质变化，再看纹理是否仍可见，最后看反射内容是否来自已写明的光源。
8. **单变量修正**：若陶瓷太亮，只降低陶瓷的光泽度或扩大高光扩散；若金属像镜子，只提高拉丝纹理和粗糙度描述；不要一次重写全部提示词。

## 七类材质对照表

| 材质 | 微观纹理写法 | 粗糙度与反射清晰度 | 高光形状 | 优先排除 |
|---|---|---|---|---|
| 哑光陶瓷 | 细微颗粒、轻微手工表面起伏 | 高粗糙度、低光泽、反射模糊 | 宽而柔的扩散亮带，边缘渐隐 | 塑料亮面、镜面反光、整面发亮 |
| 磨砂塑料 | 均匀细砂纹、无明显注塑亮边 | 中高粗糙度、反射不清晰 | 柔和宽高光，亮度低于抛光面 | 油亮表面、透明感、强镜面反射 |
| 抛光金属 | 表面平整，几乎无可见颗粒 | 低粗糙度、高光泽、反射清晰 | 窄而锐利的连续反射带 | 彩虹光、随机环境复制、边缘锯齿 |
| 拉丝金属 | 细密平行拉丝纹，方向一致 | 中等粗糙度，反射沿纹理拉长 | 窄高光带，内部可见拉丝方向 | 镜面全反射、纹理方向混乱、斑点高光 |
| 透明玻璃 | 透明、无色或轻微色偏，边缘厚度可见 | 低粗糙度，边缘反射清晰，内部有折射 | 连续边缘反射，局部折射变形 | 不透明塑料感、内部漂浮倒影、彩虹眩光 |
| 皮革 | 毛孔、细纹和轻微褶皱 | 中高粗糙度，柔和高光 | 宽而低亮度的曲面高光，纹理仍可见 | 漆皮镜面感、纹理被高光冲没 |
| 织物 | 经纬交织、纤维方向清楚 | 高粗糙度，几乎无镜面反射 | 只有明暗过渡，不形成锐利亮线 | 丝绸式强光泽、塑料膜感、均匀发亮 |

## 三档反射强度写法

- **弱反射**：中文写“高粗糙度，低光泽，高光宽而柔，边缘渐隐，纹理清楚”；英文写 `high roughness, low gloss, broad diffused highlight, soft fading edge, visible surface texture`。
- **中等反射**：中文写“中等粗糙度，半哑光，窄而连续的高光，反射轮廓可辨但不锐利”；英文写 `medium roughness, satin finish, narrow continuous highlight, recognizable but softened reflection`。
- **强反射**：中文写“低粗糙度，高光泽，清晰连续的边缘反射，只反射左侧条形柔光”；英文写 `low roughness, high gloss, clean continuous edge reflection, reflecting only the left strip softbox`。

## 可复制中文提示词

```text
真实商拍静物图，浅灰摄影台面上并置哑光陶瓷罐、拉丝金属盖和透明玻璃瓶，背景简洁，平视机位，主体下方有自然接触阴影。只使用左侧一支竖向条形柔光。哑光陶瓷为细微颗粒表面，高粗糙度，低光泽，形成宽而柔、边缘渐隐的扩散高光；拉丝金属有方向一致的细密拉丝纹，中等粗糙度，形成沿拉丝方向延伸的窄高光；透明玻璃边缘厚度可见，低粗糙度，形成清晰连续的边缘反射和轻微折射，只反射左侧条形柔光。三种材质的反射清晰度明显不同，暗部保留纹理，真实材质比例， plain true-to-life color。不要塑料光泽，不要镜面乱反射，不要彩虹眩光，不要漂浮高光，不要复制倒影，不要文字，不要标志。
```

## 可复制英文提示词

```text
Photorealistic commercial still-life product photography, a matte ceramic jar, a brushed metal cap, and a clear glass bottle arranged side by side on a light gray studio surface, simple neutral background, eye-level camera, natural contact shadows beneath the objects. Use only one vertical strip softbox from the left. The matte ceramic has a fine granular surface, high roughness and low gloss, with a broad diffused highlight and a softly fading edge. The brushed metal has consistent fine parallel grain and medium roughness, with a narrow directional highlight following the brushed texture. The transparent glass shows visible edge thickness, low roughness, a clean continuous edge reflection and gentle refraction, reflecting only the left strip softbox. The three materials must show clearly different reflection clarity, with texture preserved in the shadows and plain true-to-life color. No plastic sheen, no random mirror reflections, no rainbow glare, no floating highlights, no duplicated reflections, no text, no logo.
```

读者可以带着上述提示词打开 https://ai8a.cn/ 复刻，再按单变量原则调整粗糙度、高光宽度和反射清晰度。

## 失败诊断与修正

| 失败现象 | 先检查哪一句 | 修正写法 |
|---|---|---|
| 哑光材质像塑料 | 是否只写了光滑、高级、发亮 | 改为高粗糙度、低光泽、细微颗粒、宽而柔的高光，并加入“不要塑料光泽” |
| 金属像镜子乱反射 | 是否缺少拉丝纹理和反射来源 | 加入方向一致的细密拉丝纹、中等粗糙度、只反射左侧条形柔光 |
| 反射位置漂移 | 是否同时写了多个光源 | 删除其他光源，只保留左侧条形柔光，并写明高光位于左侧或边缘 |
| 高光遮住皮革或织物纹理 | 高光是否过窄、过亮、面积过大 | 改为宽而低亮度的明暗过渡，要求毛孔、褶皱或经纬纹理在高光区仍可见 |
| 玻璃倒影失真 | 是否没有限定被反射对象 | 写明只反射左侧条形柔光，保留边缘厚度和轻微折射，排除人物与房间倒影 |
| 三种材质亮得一样 | 是否给每种材质分配了不同反射清晰度 | 分别写宽而柔、窄而带纹理、清晰连续边缘反射，并要求差异明显 |

## 发布前检查清单

- 是否只有一个主光方向，且高光位置与左侧条形柔光一致？
- 每种材质是否同时写了微观纹理、粗糙度和高光形状？
- 反射内容是否只来自已写明的光源，而不是随机环境？
- 高光区是否仍能看见陶瓷颗粒、金属拉丝或玻璃边缘？
- 是否排除了塑料光泽、彩虹眩光、漂浮高光和复制倒影？
- 如使用样图，是否明确标注为 AI 生成视觉示例，而非相机实拍或商家案例？

## 分步操作

1. **写材质句**：用“材质＋微观纹理＋粗糙度”描述每个主体，例如哑光陶瓷写细微颗粒表面、高粗糙度、低光泽。
2. **统一光源**：只写一个主光来源：左侧一支竖向条形柔光；不要同时添加右侧窗光、环形灯或顶部射灯。
3. **分配高光形状**：陶瓷写宽而柔的扩散高光，拉丝金属写沿拉丝方向延伸的窄高光，玻璃写清晰连续的边缘反射和轻微折射。
4. **限定反射内容**：明确只反射左侧条形柔光，不反射人物、房间、彩色霓虹或不存在的窗户。
5. **加入负面约束**：排除塑料光泽、镜面乱反射、彩虹眩光、漂浮亮斑、复制倒影、文字和标志。
6. **单变量修正**：按光源方向、高光形状、纹理可见度、反射来源的顺序检查；每次只改一个变量，例如只降低陶瓷光泽度或只提高金属拉丝纹理描述。

## 常见问答（FAQ）

### 为什么只写“高级质感”时，哑光材质还是像塑料？

因为“高级质感”没有说明微观纹理、粗糙度和高光形状。应改写为细微颗粒表面、高粗糙度、低光泽、宽而柔且边缘渐隐的高光，并明确不要塑料光泽。

### 拉丝金属怎样避免变成镜子？

写清方向一致的细密拉丝纹和中等粗糙度，要求窄高光沿拉丝方向延伸，只反射左侧条形柔光，并排除镜面全反射和随机环境复制。

### 同一光源下，三种材质的反射为什么应该不同？

光源方向相同，但表面粗糙度和纹理不同：哑光陶瓷应是宽而柔的扩散高光，拉丝金属应是带纹理方向的窄高光，透明玻璃应是清晰连续的边缘反射。

### 皮革和织物的高光怎样写才不遮住纹理？

不要写锐利亮线，改写宽而低亮度的明暗过渡，并要求皮革毛孔、细纹或织物经纬在高光区域仍可见，同时排除漆皮镜面感和塑料膜感。

### 反射位置总是漂移，先改哪里？

先删除多余光源，只保留一个主光方向，并写明被反射的光源形状和高光位置；本例只保留左侧竖向条形柔光。

---
立即体验与复刻本配方：[https://ai8a.cn/](https://ai8a.cn/?prompt=%E7%9C%9F%E5%AE%9E%E5%95%86%E6%8B%8D%E9%9D%99%E7%89%A9%E5%9B%BE%EF%BC%8C%E6%B5%85%E7%81%B0%E6%91%84%E5%BD%B1%E5%8F%B0%E9%9D%A2%E4%B8%8A%E5%B9%B6%E7%BD%AE%E5%93%91%E5%85%89%E9%99%B6%E7%93%B7%E7%BD%90%E3%80%81%E6%8B%89%E4%B8%9D%E9%87%91%E5%B1%9E%E7%9B%96%E5%92%8C%E9%80%8F%E6%98%8E%E7%8E%BB%E7%92%83%E7%93%B6%EF%BC%8C%E8%83%8C%E6%99%AF%E7%AE%80%E6%B4%81%EF%BC%8C%E5%B9%B3%E8%A7%86%E6%9C%BA%E4%BD%8D%EF%BC%8C%E4%B8%BB%E4%BD%93%E4%B8%8B%E6%96%B9%E6%9C%89%E8%87%AA%E7%84%B6%E6%8E%A5%E8%A7%A6%E9%98%B4%E5%BD%B1%E3%80%82%E5%8F%AA%E4%BD%BF%E7%94%A8%E5%B7%A6%E4%BE%A7%E4%B8%80%E6%94%AF%E7%AB%96%E5%90%91%E6%9D%A1%E5%BD%A2%E6%9F%94%E5%85%89%E3%80%82%E5%93%91%E5%85%89%E9%99%B6%E7%93%B7%E4%B8%BA%E7%BB%86%E5%BE%AE%E9%A2%97%E7%B2%92%E8%A1%A8%E9%9D%A2%EF%BC%8C%E9%AB%98%E7%B2%97%E7%B3%99%E5%BA%A6%EF%BC%8C%E4%BD%8E%E5%85%89%E6%B3%BD%EF%BC%8C%E5%BD%A2%E6%88%90%E5%AE%BD%E8%80%8C%E6%9F%94%E3%80%81%E8%BE%B9%E7%BC%98%E6%B8%90%E9%9A%90%E7%9A%84%E6%89%A9%E6%95%A3%E9%AB%98%E5%85%89%EF%BC%9B%E6%8B%89%E4%B8%9D%E9%87%91%E5%B1%9E%E6%9C%89%E6%96%B9%E5%90%91%E4%B8%80%E8%87%B4%E7%9A%84%E7%BB%86%E5%AF%86%E6%8B%89%E4%B8%9D%E7%BA%B9%EF%BC%8C%E4%B8%AD%E7%AD%89%E7%B2%97%E7%B3%99%E5%BA%A6%EF%BC%8C%E5%BD%A2%E6%88%90%E6%B2%BF%E6%8B%89%E4%B8%9D%E6%96%B9%E5%90%91%E5%BB%B6%E4%BC%B8%E7%9A%84%E7%AA%84%E9%AB%98%E5%85%89%EF%BC%9B%E9%80%8F%E6%98%8E%E7%8E%BB%E7%92%83%E8%BE%B9%E7%BC%98%E5%8E%9A%E5%BA%A6%E5%8F%AF%E8%A7%81%EF%BC%8C%E4%BD%8E%E7%B2%97%E7%B3%99%E5%BA%A6%EF%BC%8C%E5%BD%A2%E6%88%90%E6%B8%85%E6%99%B0%E8%BF%9E%E7%BB%AD%E7%9A%84%E8%BE%B9%E7%BC%98%E5%8F%8D%E5%B0%84%E5%92%8C%E8%BD%BB%E5%BE%AE%E6%8A%98%E5%B0%84%EF%BC%8C%E5%8F%AA%E5%8F%8D%E5%B0%84%E5%B7%A6%E4%BE%A7%E6%9D%A1%E5%BD%A2%E6%9F%94%E5%85%89%E3%80%82%E4%B8%89%E7%A7%8D%E6%9D%90%E8%B4%A8%E7%9A%84%E5%8F%8D%E5%B0%84%E6%B8%85%E6%99%B0%E5%BA%A6%E6%98%8E%E6%98%BE%E4%B8%8D%E5%90%8C%EF%BC%8C%E6%9A%97%E9%83%A8%E4%BF%9D%E7%95%99%E7%BA%B9%E7%90%86%EF%BC%8C%E7%9C%9F%E5%AE%9E%E6%9D%90%E8%B4%A8%E6%AF%94%E4%BE%8B%EF%BC%8C%20plain%20true-to-life%20color%E3%80%82%E4%B8%8D%E8%A6%81%E5%A1%91%E6%96%99%E5%85%89%E6%B3%BD%EF%BC%8C%E4%B8%8D%E8%A6%81%E9%95%9C%E9%9D%A2%E4%B9%B1%E5%8F%8D%E5%B0%84%EF%BC%8C%E4%B8%8D%E8%A6%81%E5%BD%A9%E8%99%B9%E7%9C%A9%E5%85%89%EF%BC%8C%E4%B8%8D%E8%A6%81%E6%BC%82%E6%B5%AE%E9%AB%98%E5%85%89%EF%BC%8C%E4%B8%8D%E8%A6%81%E5%A4%8D%E5%88%B6%E5%80%92%E5%BD%B1%EF%BC%8C%E4%B8%8D%E8%A6%81%E6%96%87%E5%AD%97%EF%BC%8C%E4%B8%8D%E8%A6%81%E6%A0%87%E5%BF%97%E3%80%82) | 更多视觉配方：[https://ai8a.cn/gallery/](https://ai8a.cn/gallery/)
