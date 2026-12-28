# AI生图阴影方向和光源不一致怎么改：单主光锁定与投影对齐的可复现配方

> 主关键词：`AI生图阴影方向和光源不一致怎么改` · 质检评分：92 · 在线专题：[Atelier Gallery](https://ai8a.cn/gallery/ai-image-shadow-direction-light-source-mismatch-fix/) · [一键打开 Atelier 复刻](https://ai8a.cn/?prompt=%E6%A8%AA%E7%89%88%E9%9D%99%E7%89%A9%E5%95%86%E6%8B%8D%EF%BC%8C%E6%B5%85%E7%B1%B3%E8%89%B2%E6%A1%8C%E9%9D%A2%E4%B8%AD%E5%A4%AE%E5%81%8F%E5%B7%A6%E4%B8%80%E5%8F%AA%E5%93%91%E5%85%89%E9%99%B6%E7%93%B7%E8%8A%B1%E7%93%B6%EF%BC%8C%E5%8F%B3%E4%BE%A7%E5%89%8D%E6%96%B9%E4%B8%80%E5%8F%AA%E5%B0%8F%E5%8F%B7%E9%80%8F%E6%98%8E%E9%A6%99%E6%B0%B4%E7%93%B6%EF%BC%8C%E8%83%8C%E6%99%AF%E4%B8%BA%E7%AE%80%E6%B4%81%E6%9A%96%E7%81%B0%E8%89%B2%E5%A2%99%E9%9D%A2%EF%BC%8C%E5%8F%AA%E4%BF%9D%E7%95%99%E4%B8%80%E4%B8%AA%E4%B8%BB%E5%85%89%E6%BA%90%EF%BC%8C%E5%8D%95%E4%B8%80%E4%B8%BB%E5%85%89%E4%BB%8E%E7%94%BB%E9%9D%A2%E5%B7%A6%E4%B8%8A%E6%96%B9%E7%85%A7%E5%85%A5%EF%BC%8C%E8%8A%B1%E7%93%B6%E4%B8%8E%E9%A6%99%E6%B0%B4%E7%93%B6%E6%9C%9D%E5%90%91%E5%B7%A6%E4%B8%8A%E7%9A%84%E8%A1%A8%E9%9D%A2%E6%9B%B4%E4%BA%AE%EF%BC%8C%E5%B7%A6%E4%BE%A7%E8%BE%B9%E7%BC%98%E5%B8%A6%E6%9F%94%E5%92%8C%E8%BF%9E%E7%BB%AD%E9%AB%98%E5%85%89%EF%BC%8C%E5%8F%B3%E4%BE%A7%E9%80%90%E6%B8%90%E8%BF%9B%E5%85%A5%E6%9A%97%E9%9D%A2%EF%BC%8C%E4%B8%A4%E4%B8%AA%E7%89%A9%E4%BD%93%E5%BA%95%E9%83%A8%E7%9A%84%E6%8E%A5%E8%A7%A6%E9%98%B4%E5%BD%B1%E8%B4%B4%E5%90%88%E6%A1%8C%E9%9D%A2%EF%BC%8C%E6%89%80%E6%9C%89%E6%A1%8C%E9%9D%A2%E6%8A%95%E5%BD%B1%E7%BB%9F%E4%B8%80%E5%90%91%E5%8F%B3%E4%B8%8B%E6%96%B9%E5%BB%B6%E4%BC%B8%EF%BC%8C%E6%8A%95%E5%BD%B1%E9%95%BF%E5%BA%A6%E4%B8%8E%E5%B7%A6%E4%B8%8A%E5%85%89%E6%BA%90%E9%AB%98%E5%BA%A6%E7%9B%B8%E7%AC%A6%EF%BC%8C%E4%B8%A4%E4%B8%AA%E7%89%A9%E4%BD%93%E7%9A%84%E6%8A%95%E5%BD%B1%E6%96%B9%E5%90%91%E5%92%8C%E8%BE%B9%E7%BC%98%E6%9F%94%E5%92%8C%E7%A8%8B%E5%BA%A6%E4%B8%80%E8%87%B4%EF%BC%8C%E5%A2%99%E9%9D%A2%E5%8F%AA%E6%9C%89%E7%94%B1%E5%90%8C%E4%B8%80%E5%B7%A6%E4%B8%8A%E5%85%89%E6%BA%90%E5%BD%A2%E6%88%90%E7%9A%84%E5%B9%B3%E7%BC%93%E6%98%8E%E6%9A%97%E8%BF%87%E6%B8%A1%EF%BC%8C%E7%8E%AF%E5%A2%83%E5%85%89%E5%8F%AA%E4%BD%9C%E4%BD%8E%E5%BC%BA%E5%BA%A6%E5%BC%B1%E8%A1%A5%E5%85%89%EF%BC%8C%E4%B8%8D%E4%BA%A7%E7%94%9F%E7%AC%AC%E4%BA%8C%E7%BB%84%E5%BD%B1%E5%AD%90%EF%BC%8C%E7%9C%9F%E5%AE%9E%E6%9D%90%E8%B4%A8%E7%BA%B9%E7%90%86%EF%BC%8C%E5%B9%B3%E5%AE%9E%E7%9B%B4%E5%87%BA%E8%89%B2%E5%BD%A9%EF%BC%8C%E6%97%A0%E6%96%87%E5%AD%97%EF%BC%8C%E6%97%A0%E6%B0%B4%E5%8D%B0%EF%BC%8C%E6%97%A0%E5%93%81%E7%89%8C%E6%A0%87%E8%AF%86%EF%BC%8C%E6%97%A0%E7%AC%AC%E4%BA%8C%E5%85%89%E6%BA%90%EF%BC%8C%E6%97%A0%E5%8F%8D%E5%90%91%E9%98%B4%E5%BD%B1%EF%BC%8C%E6%97%A0%E5%8F%8C%E9%87%8D%E6%8A%95%E5%BD%B1%EF%BC%8C%E6%97%A0%E6%9C%9D%E5%90%91%E5%85%89%E6%BA%90%E7%9A%84%E5%BD%B1%E5%AD%90%EF%BC%8C%E6%97%A0%E9%9A%8F%E6%9C%BA%E5%85%89%E6%96%91)

AI生图阴影方向和光源不一致怎么改，核心是只锁定一个主光源，并写清三组对应关系：主光从画面左上方进入时，花瓶与香水瓶朝向左上的表面和左侧边缘应更亮、带柔和连续高光，右侧逐渐进入暗面；两个物体底部的接触阴影贴合桌面，所有桌面投影统一向右下方延伸，也就是与光源方向相反；补光只能弱补暗部，不能再制造第二组影子。先删掉第二个光源，再按高光侧、暗面侧、投影方向、投影长度逐项检查，通常比只加写实、高清等泛词更有效。

![AI 生成示例 · 横版静物商拍构图，浅米色桌面中央偏左放置一只哑光陶瓷花瓶，右侧前方放一只小号透明香水瓶，背景为简洁的暖灰色墙面。单一主光从画面左上方照入，花瓶与香水瓶朝向左上的表面更亮，左侧边缘带柔和且连续的高光，右侧逐渐进入暗面；两个物体底部的接触阴影贴合桌面，并统一向右下方延伸，投影方向、长度和边缘柔和程度彼此一致。墙面只保留由左上光源形成的平缓明暗过渡，没有第二组光斑、反向阴影或双重投影，整体为平实、真实的静态产品摄影观感。](https://5mov.com/v/AQUBNimlKtQo6g1kWWnZlokgj6ZHVL2rO0K41O_4Lpur6wFtvbdb1tWdEmF4nraSvQa3SAOf4j5QsMboA_oux-iCbaiKLKDpyF-hER5cMWktwcWuOB83b8v3S4uERallvXw4u-8q6VdievjX2g9oL8Q35h7mFzHVizE30sJ1XRXrx8g50Hg1r6sqLZ3y01NovJ-R766duQw7RIKhpFoyNm7LUV2Biw.webp)

*注：以上样图为 AI 生成示例（由 Atelier 5mov.com 静态直链托管）。*

## 可复制提示词（中文）

```text
横版静物商拍，浅米色桌面中央偏左一只哑光陶瓷花瓶，右侧前方一只小号透明香水瓶，背景为简洁暖灰色墙面，只保留一个主光源，单一主光从画面左上方照入，花瓶与香水瓶朝向左上的表面更亮，左侧边缘带柔和连续高光，右侧逐渐进入暗面，两个物体底部的接触阴影贴合桌面，所有桌面投影统一向右下方延伸，投影长度与左上光源高度相符，两个物体的投影方向和边缘柔和程度一致，墙面只有由同一左上光源形成的平缓明暗过渡，环境光只作低强度弱补光，不产生第二组影子，真实材质纹理，平实直出色彩，无文字，无水印，无品牌标识，无第二光源，无反向阴影，无双重投影，无朝向光源的影子，无随机光斑
```

## Copyable Prompt (English)

```text
Photorealistic horizontal still-life product photography, a matte ceramic vase slightly left of center and a small clear perfume bottle in the right foreground on a pale beige tabletop, plain warm gray wall, one single key light from the upper left, upper-left-facing surfaces are brighter, soft continuous highlights on the left edges, right sides fall gradually into shadow, contact shadows stay attached to both bases, all cast shadows extend consistently toward the lower right, shadow length matches the height of the upper-left light source, consistent soft shadow edges, coherent wall shading from the same light, weak ambient fill only, realistic material texture, neutral straight-out color, no text, no logo, no watermark, no second light source, no conflicting shadow direction, no double shadows, no shadow falling toward the light, no random light spots
```

## 实操详解与对比

AI生图阴影方向和光源不一致怎么改，核心是只锁定一个主光源，并写清三组对应关系：主光从画面左上方进入时，花瓶与香水瓶朝向左上的表面和左侧边缘应更亮、带柔和连续高光，右侧逐渐进入暗面；两个物体底部的接触阴影贴合桌面，所有桌面投影统一向右下方延伸，也就是与光源方向相反；补光只能弱补暗部，不能再制造第二组影子。先删掉第二个光源，再按高光侧、暗面侧、投影方向、投影长度逐项检查，通常比只加写实、高清等泛词更有效。

## 材料与参数（建议起始值）

- 画面主体：横版静物商拍构图，浅米色桌面中央偏左放置一只哑光陶瓷花瓶，右侧前方放一只小号透明香水瓶，背景为简洁的暖灰色墙面。
- 唯一主光：单一主光从画面左上方照入。方位必须同时写左右和上下，不能只写窗光、自然光或柔光。
- 受光面：朝向左上的表面更亮，左侧边缘带柔和且连续的高光，右侧逐渐进入暗面。
- 投影落点：接触阴影贴合两个物体底部，桌面投影统一向右下方延伸；墙面只保留由左上光源形成的平缓明暗过渡。
- 投影长度与边缘：以下仅为建议起始值，不是已验证的拍摄参数。光源越高，投影可写得越短；光源越低，投影可写得越长。窗光或柔光箱可写边缘柔和、过渡平缓，硬光可写边缘更清楚。
- 补光边界：环境光只作低强度弱补光，不形成新的高光点、墙面光斑或第二组投影。
- 负面约束：无第二光源、无反向阴影、无双重投影、无朝向光源的影子、无随机光斑、无文字、无水印、无品牌标识。

## 编号实操

1. 先删光源，只留一个。检查提示词里是否同时出现左上窗光、右侧补光灯、正面闪光、夕阳和顶光等多个来源。保留左上主光，其余改成低强度环境补光，或直接删除。
2. 写清主光方位与高度。使用左上方、画面外左上、略高于主体这类可定位描述。不要只写左侧来光，因为模型无法判断投影应落在右上、右侧还是右下。
3. 紧接着写受光面。明确左侧和左上表面最亮，左侧边缘有连续高光，右侧进入暗面。高光位置必须朝向主光，不能与投影落在同一侧。
4. 再写投影的反方向。明确接触阴影贴合底座，两个物体的桌面投影都向右下方延伸。若影子朝向左上窗户，说明方向写反或模型仍在执行旧光源。
5. 用高度控制长度，用软硬控制边缘。左上光源较高时写投影较短、贴近底座；光源较低时写投影向右下方拉长。两个物体的长度比例和边缘柔和程度应彼此一致。
6. 限制补光并加入负面词。写明弱补光只保留暗部细节，不产生新高光和新影子；负面词排除第二光源、双影、反向影和随机光斑。
7. 按检查表逐项核对。依次看高光是否在左侧、暗面是否在右侧、桌面投影是否向右下、墙面明暗是否与左上光源一致、多件物体是否共用同一影向。只改出错的那一项，再重新生成，避免一次改动全部条件。

## 对照检查表

| 检查项 | 与左上主光一致的写法 | 常见错误 | 修正方法 |
|---|---|---|---|
| 高光与亮面 | 左侧边缘和左上表面更亮 | 高光在右侧或正中央 | 写明朝向左上的表面受光，右侧进入暗面 |
| 桌面投影 | 两个物体统一向右下方延伸 | 投影向左、向窗户或方向各异 | 写明所有投影与主光相反并共用同一方向 |
| 接触阴影 | 贴合花瓶和香水瓶底部 | 物体像悬浮，底座下无暗部 | 增加贴合底座的接触阴影，再写向外延伸的投影 |
| 投影长度 | 与左上光源高度相符，两件物体比例一致 | 高光源却出现很长的影子 | 光源升高则缩短投影，光源降低则拉长投影 |
| 墙面光影 | 只有平缓明暗过渡 | 墙面出现右侧亮斑或第二组影子 | 删除第二光源和随机光斑，补光只作弱补 |
| 多件物体 | 花瓶与香水瓶影向、边缘虚实一致 | 一件向右下，另一件向左下 | 写明全部物体共用同一主光和同一投影方向 |

## 可复制提示词

中文正向提示词：

```text
横版静物商拍，浅米色桌面中央偏左一只哑光陶瓷花瓶，右侧前方一只小号透明香水瓶，背景为简洁暖灰色墙面，只保留一个主光源，单一主光从画面左上方照入，花瓶与香水瓶朝向左上的表面更亮，左侧边缘带柔和连续高光，右侧逐渐进入暗面，两个物体底部的接触阴影贴合桌面，所有桌面投影统一向右下方延伸，投影长度与左上光源高度相符，两个物体的投影方向和边缘柔和程度一致，墙面只有由同一左上光源形成的平缓明暗过渡，环境光只作低强度弱补光，不产生第二组影子，真实材质纹理，平实直出色彩，无文字，无水印，无品牌标识
```

英文正向提示词：

```text
Photorealistic horizontal still-life product photography, a matte ceramic vase slightly left of center and a small clear perfume bottle in the right foreground on a pale beige tabletop, plain warm gray wall, one single key light from the upper left, upper-left-facing surfaces are brighter, soft continuous highlights on the left edges, right sides fall gradually into shadow, contact shadows stay attached to both bases, all cast shadows extend consistently toward the lower right, shadow length matches the height of the upper-left light source, consistent soft shadow edges, coherent wall shading from the same light, weak ambient fill only, realistic material texture, neutral straight-out color, no text, no logo, no watermark
```

中英负面提示词：

```text
无第二光源，无反向阴影，无双重投影，无朝向光源的影子，无高光与阴影同侧，无随机光斑，无冲突的墙面光影；no second light source, no conflicting shadow direction, no double shadows, no shadow falling toward the light, no highlight and shadow on the same side, no random light spots
```

## 其他方位的替换原则

- 右上柔光箱：把主光改为右上方，亮面和高光改到右侧，全部投影改向左下方，不能只替换光源词而保留原来的右下投影。
- 侧后逆光：把主光写清为左后上方或右后上方，轮廓高光落在靠近光源的一侧，投影向相机前方及光源的反方向延伸，同时用弱补光保留正面细节。
- 人像鼻影：先确定主光在左上还是右上，再写鼻梁受光侧与鼻影落点；鼻影应落在远离主光的一侧，不能与脸部高光同侧。

## 失败诊断

- 高光与阴影都在左边：多半是只写了左上光，却没有写右侧暗面和右下投影。补上受光面、暗面和投影反方向，并加入无高光与阴影同侧。
- 出现双重阴影：提示词里通常藏有窗光加补光灯、闪光灯或环境光过强。只保留一个主光，把其他光降为弱补光。
- 阴影朝向窗户：检查是否写了影子落在窗边等含混位置。改成投影远离左上窗光、统一向右下方延伸。
- 多件商品影向不一：不要分别描述每件商品的光影。先声明全部物体共用同一左上主光，再统一规定投影方向、长度比例和边缘虚实。

读者可以带着上面的中英配方前往 https://ai8a.cn/ 复刻，并按检查表逐项核对。若使用生成图作示例，应明确标注为 AI 生成视觉示例，不冒充相机实拍或商家客户案例。

## FAQ

### 高光和阴影都在左边，应该先改哪一句？

先保留左上主光，再补写左侧为亮面、右侧为暗面、所有投影向右下方延伸。只增加写实或自然光通常不能解决方向对应问题。

### 为什么加了补光以后会出现第二组影子？

补光过强或被写成另一盏灯时，模型会把它当作第二光源。应写明低强度环境弱补光，只保留暗部细节，不产生新高光、新光斑和新投影。

### 窗户在左上方，影子为什么还会朝向窗户？

常见原因是只写窗光氛围，没有写投影落点，或同时写了影子落在窗边。应明确投影远离窗户并向右下方延伸，同时排除朝向光源的影子。

### 多件商品怎样统一阴影方向？

先声明全部商品共用同一个主光，再统一写投影方向、长度比例和边缘柔和程度。不要为每件商品分别设置不同的窗光、顶光或补光。

### 投影太长或太短怎么调整？

先看主光高度。光源较高时把投影写短并贴近底座，光源较低时让投影向反方向拉长；调整时保持高光侧和投影方向不变。

## 分步操作

1. **只保留一个主光**：删除或降级提示词中的第二盏灯、正面闪光和过强环境光，只保留画面左上方的一个主光源。
2. **写清方位与高度**：同时写明左和上，并说明光源略高于主体，避免只写窗光或自然光导致投影落点不明确。
3. **规定受光面**：写明朝向左上的表面和左侧边缘更亮、带柔和连续高光，右侧逐渐进入暗面。
4. **规定投影反方向**：写明接触阴影贴合花瓶与香水瓶底部，所有桌面投影统一向右下方延伸。
5. **对齐长度与边缘**：光源较高时投影较短，光源较低时投影拉长；两个物体的投影比例和边缘柔和程度保持一致。
6. **限制补光并检查**：环境光只作低强度弱补光，不产生新高光和第二组影子；生成后逐项核对高光侧、暗面侧、桌面投影、墙面明暗和多件物体影向。

## 常见问答（FAQ）

### 高光和阴影都在左边，应该先改哪一句？

先保留左上主光，再补写左侧为亮面、右侧为暗面、所有投影向右下方延伸。只增加写实或自然光通常不能解决方向对应问题。

### 为什么加了补光以后会出现第二组影子？

补光过强或被写成另一盏灯时，模型会把它当作第二光源。应写明低强度环境弱补光，只保留暗部细节，不产生新高光、新光斑和新投影。

### 窗户在左上方，影子为什么还会朝向窗户？

常见原因是只写窗光氛围，没有写投影落点，或同时写了影子落在窗边。应明确投影远离窗户并向右下方延伸，同时排除朝向光源的影子。

### 多件商品怎样统一阴影方向？

先声明全部商品共用同一个主光，再统一写投影方向、长度比例和边缘柔和程度。不要为每件商品分别设置不同的窗光、顶光或补光。

### 投影太长或太短怎么调整？

先看主光高度。光源较高时把投影写短并贴近底座，光源较低时让投影向反方向拉长；调整时保持高光侧和投影方向不变。

---
立即体验与复刻本配方：[https://ai8a.cn/](https://ai8a.cn/?prompt=%E6%A8%AA%E7%89%88%E9%9D%99%E7%89%A9%E5%95%86%E6%8B%8D%EF%BC%8C%E6%B5%85%E7%B1%B3%E8%89%B2%E6%A1%8C%E9%9D%A2%E4%B8%AD%E5%A4%AE%E5%81%8F%E5%B7%A6%E4%B8%80%E5%8F%AA%E5%93%91%E5%85%89%E9%99%B6%E7%93%B7%E8%8A%B1%E7%93%B6%EF%BC%8C%E5%8F%B3%E4%BE%A7%E5%89%8D%E6%96%B9%E4%B8%80%E5%8F%AA%E5%B0%8F%E5%8F%B7%E9%80%8F%E6%98%8E%E9%A6%99%E6%B0%B4%E7%93%B6%EF%BC%8C%E8%83%8C%E6%99%AF%E4%B8%BA%E7%AE%80%E6%B4%81%E6%9A%96%E7%81%B0%E8%89%B2%E5%A2%99%E9%9D%A2%EF%BC%8C%E5%8F%AA%E4%BF%9D%E7%95%99%E4%B8%80%E4%B8%AA%E4%B8%BB%E5%85%89%E6%BA%90%EF%BC%8C%E5%8D%95%E4%B8%80%E4%B8%BB%E5%85%89%E4%BB%8E%E7%94%BB%E9%9D%A2%E5%B7%A6%E4%B8%8A%E6%96%B9%E7%85%A7%E5%85%A5%EF%BC%8C%E8%8A%B1%E7%93%B6%E4%B8%8E%E9%A6%99%E6%B0%B4%E7%93%B6%E6%9C%9D%E5%90%91%E5%B7%A6%E4%B8%8A%E7%9A%84%E8%A1%A8%E9%9D%A2%E6%9B%B4%E4%BA%AE%EF%BC%8C%E5%B7%A6%E4%BE%A7%E8%BE%B9%E7%BC%98%E5%B8%A6%E6%9F%94%E5%92%8C%E8%BF%9E%E7%BB%AD%E9%AB%98%E5%85%89%EF%BC%8C%E5%8F%B3%E4%BE%A7%E9%80%90%E6%B8%90%E8%BF%9B%E5%85%A5%E6%9A%97%E9%9D%A2%EF%BC%8C%E4%B8%A4%E4%B8%AA%E7%89%A9%E4%BD%93%E5%BA%95%E9%83%A8%E7%9A%84%E6%8E%A5%E8%A7%A6%E9%98%B4%E5%BD%B1%E8%B4%B4%E5%90%88%E6%A1%8C%E9%9D%A2%EF%BC%8C%E6%89%80%E6%9C%89%E6%A1%8C%E9%9D%A2%E6%8A%95%E5%BD%B1%E7%BB%9F%E4%B8%80%E5%90%91%E5%8F%B3%E4%B8%8B%E6%96%B9%E5%BB%B6%E4%BC%B8%EF%BC%8C%E6%8A%95%E5%BD%B1%E9%95%BF%E5%BA%A6%E4%B8%8E%E5%B7%A6%E4%B8%8A%E5%85%89%E6%BA%90%E9%AB%98%E5%BA%A6%E7%9B%B8%E7%AC%A6%EF%BC%8C%E4%B8%A4%E4%B8%AA%E7%89%A9%E4%BD%93%E7%9A%84%E6%8A%95%E5%BD%B1%E6%96%B9%E5%90%91%E5%92%8C%E8%BE%B9%E7%BC%98%E6%9F%94%E5%92%8C%E7%A8%8B%E5%BA%A6%E4%B8%80%E8%87%B4%EF%BC%8C%E5%A2%99%E9%9D%A2%E5%8F%AA%E6%9C%89%E7%94%B1%E5%90%8C%E4%B8%80%E5%B7%A6%E4%B8%8A%E5%85%89%E6%BA%90%E5%BD%A2%E6%88%90%E7%9A%84%E5%B9%B3%E7%BC%93%E6%98%8E%E6%9A%97%E8%BF%87%E6%B8%A1%EF%BC%8C%E7%8E%AF%E5%A2%83%E5%85%89%E5%8F%AA%E4%BD%9C%E4%BD%8E%E5%BC%BA%E5%BA%A6%E5%BC%B1%E8%A1%A5%E5%85%89%EF%BC%8C%E4%B8%8D%E4%BA%A7%E7%94%9F%E7%AC%AC%E4%BA%8C%E7%BB%84%E5%BD%B1%E5%AD%90%EF%BC%8C%E7%9C%9F%E5%AE%9E%E6%9D%90%E8%B4%A8%E7%BA%B9%E7%90%86%EF%BC%8C%E5%B9%B3%E5%AE%9E%E7%9B%B4%E5%87%BA%E8%89%B2%E5%BD%A9%EF%BC%8C%E6%97%A0%E6%96%87%E5%AD%97%EF%BC%8C%E6%97%A0%E6%B0%B4%E5%8D%B0%EF%BC%8C%E6%97%A0%E5%93%81%E7%89%8C%E6%A0%87%E8%AF%86%EF%BC%8C%E6%97%A0%E7%AC%AC%E4%BA%8C%E5%85%89%E6%BA%90%EF%BC%8C%E6%97%A0%E5%8F%8D%E5%90%91%E9%98%B4%E5%BD%B1%EF%BC%8C%E6%97%A0%E5%8F%8C%E9%87%8D%E6%8A%95%E5%BD%B1%EF%BC%8C%E6%97%A0%E6%9C%9D%E5%90%91%E5%85%89%E6%BA%90%E7%9A%84%E5%BD%B1%E5%AD%90%EF%BC%8C%E6%97%A0%E9%9A%8F%E6%9C%BA%E5%85%89%E6%96%91) | 更多视觉配方：[https://ai8a.cn/gallery/](https://ai8a.cn/gallery/)
