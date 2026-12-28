# DeepSeek R1写分镜自动批量生视频：结构化分镜表、提示词队列与一致性锁定配方

> 主关键词：`DeepSeek R1写分镜自动批量生视频` · 质检评分：88 · 在线专题：[Atelier Gallery](https://ai8a.cn/gallery/deepseek-r1-storyboard-batch-ai-video-generation/) · [一键打开 Atelier 复刻](https://ai8a.cn/?prompt=%E4%BD%A0%E6%98%AF%E7%9F%AD%E8%A7%86%E9%A2%91%E5%88%86%E9%95%9C%E5%B8%88%E3%80%82%E8%AF%B7%E6%8A%8A%E6%88%91%E6%8F%90%E4%BE%9B%E7%9A%84%E9%80%89%E9%A2%98%E3%80%81%E5%8F%A3%E6%92%AD%E7%A8%BF%E3%80%81%E7%9B%AE%E6%A0%87%E6%97%B6%E9%95%BF%E3%80%81%E7%94%BB%E5%B9%85%E3%80%81%E5%8F%97%E4%BC%97%E3%80%81%E4%B8%BB%E4%BD%93%E9%94%81%E5%AE%9A%E4%BF%A1%E6%81%AF%E5%92%8C%E5%9C%BA%E6%99%AF%E4%BF%A1%E6%81%AF%EF%BC%8C%E6%8B%86%E6%88%90%E5%8F%AF%E6%89%B9%E9%87%8F%E6%89%A7%E8%A1%8C%E7%9A%84%E5%88%86%E9%95%9C%E9%98%9F%E5%88%97%E3%80%82%E5%8F%AA%E8%BE%93%E5%87%BA%20JSON%20%E6%95%B0%E7%BB%84%EF%BC%8C%E4%B8%8D%E8%A6%81%E8%A7%A3%E9%87%8A%E3%80%82%E6%AF%8F%E9%95%9C%E5%AD%97%E6%AE%B5%E5%9B%BA%E5%AE%9A%E4%B8%BA%20shot_id%E3%80%81duration_seconds%E3%80%81shot_size%E3%80%81camera_angle%E3%80%81camera_movement%E3%80%81subject_lock%E3%80%81scene%E3%80%81action%E3%80%81dialogue%E3%80%81subtitle_safe_area%E3%80%81image_prompt_en%E3%80%81video_prompt_en%E3%80%81negative_prompt%E3%80%81continuity_notes%E3%80%82%E8%A7%84%E5%88%99%EF%BC%9A%E9%95%9C%E5%8F%B7%E4%BB%8E%2001%20%E5%BC%80%E5%A7%8B%EF%BC%9B%E6%AF%8F%E9%95%9C%E5%8F%AA%E5%86%99%E4%B8%80%E4%B8%AA%E4%B8%BB%E8%A6%81%E5%8A%A8%E4%BD%9C%EF%BC%8C%E5%B9%B6%E5%86%99%E6%B8%85%E8%B5%B7%E5%A7%8B%E7%8A%B6%E6%80%81%E3%80%81%E5%8A%A8%E4%BD%9C%E8%BF%87%E7%A8%8B%E3%80%81%E7%BB%93%E6%9D%9F%E7%8A%B6%E6%80%81%EF%BC%9B%E5%8F%B0%E8%AF%8D%E9%95%BF%E5%BA%A6%E5%BF%85%E9%A1%BB%E5%8C%B9%E9%85%8D%E6%97%B6%E9%95%BF%EF%BC%9Bsubject_lock%E3%80%81%E6%9C%8D%E8%A3%85%E6%88%96%E5%95%86%E5%93%81%E7%BB%93%E6%9E%84%E3%80%81%E4%B8%BB%E5%85%89%E6%96%B9%E5%90%91%E5%92%8C%E8%89%B2%E6%B8%A9%E6%AF%8F%E9%95%9C%E9%80%90%E5%AD%97%E9%87%8D%E5%A4%8D%EF%BC%9B%E5%AD%97%E5%B9%95%E5%AE%89%E5%85%A8%E5%8C%BA%E5%86%85%E4%B8%8D%E5%BE%97%E5%AE%89%E6%8E%92%E8%84%B8%E9%83%A8%E3%80%81%E5%95%86%E5%93%81%E6%A0%87%E7%AD%BE%E5%92%8C%E5%85%B3%E9%94%AE%E6%89%8B%E9%83%A8%E5%8A%A8%E4%BD%9C%EF%BC%9Bimage_prompt_en%20%E5%8F%AA%E5%86%99%E9%9D%99%E6%80%81%E9%A6%96%E5%B8%A7%EF%BC%8Cvideo_prompt_en%20%E5%8F%AA%E5%86%99%E9%95%9C%E5%A4%B4%E8%BF%90%E5%8A%A8%E4%B8%8E%E4%B8%BB%E4%BD%93%E5%8A%A8%E4%BD%9C%E3%80%82)

DeepSeek R1写分镜自动批量生视频，正确分工是让 DeepSeek R1 只负责把选题、口播稿或产品卖点拆成结构化分镜表和提示词队列，再把每一镜的英文生图提示词、视频运动提示词按镜号送入后续生图与生视频环节逐镜生成，最后按镜号拼接、配音和加字幕；R1 本身是文本模型，不能只输入一句话就直接产出成片，批量效率来自固定字段、主体锁定词每镜重复、每镜只写一个主要动作，以及先批量检查静态首帧再逐镜生成视频。

![AI 生成示例 · 俯拍创作者桌面静物：左侧放结构化分镜表打印稿，中间从左到右排开六张竖版分镜卡片，右侧放按顺序排列的提示词队列卡、铅笔和秒表；卡片以产品主体、人物色块、景别框线和无字排版线条呈现，清楚表现用 DeepSeek R1 写分镜后批量生成视频的工作流。自然窗光、真实桌面质感，无可读文字、无 Logo、无水印，标注为 AI 生成视觉示例。](https://5mov.com/v/Af8m_82nzg8NbJXV-0mCHdK5Dwg9I5Gsw5FeXEo_vmFctXKe2q_k7TO2OKkEWtyV6uxr4IQUSTkY91mHd7b2s4KSoWW63ld97gAX4joOLLHx18JynQmb3u7ilzIvaNZjBbq4vFvuos4EUapVEuAwePWpkU-8umBomUNmvBcQLd03IjCwSdwmaHXqpIcVxHwmvAhapglo_lfmay3PX6bRnTbKchLnwg.webp)

*注：以上样图为 AI 生成示例（由 Atelier 5mov.com 静态直链托管）。*

## 可复制提示词（中文）

```text
你是短视频分镜师。请把我提供的选题、口播稿、目标时长、画幅、受众、主体锁定信息和场景信息，拆成可批量执行的分镜队列。只输出 JSON 数组，不要解释。每镜字段固定为 shot_id、duration_seconds、shot_size、camera_angle、camera_movement、subject_lock、scene、action、dialogue、subtitle_safe_area、image_prompt_en、video_prompt_en、negative_prompt、continuity_notes。规则：镜号从 01 开始；每镜只写一个主要动作，并写清起始状态、动作过程、结束状态；台词长度必须匹配时长；subject_lock、服装或商品结构、主光方向和色温每镜逐字重复；字幕安全区内不得安排脸部、商品标签和关键手部动作；image_prompt_en 只写静态首帧，video_prompt_en 只写镜头运动与主体动作。
```

## Copyable Prompt (English)

```text
Create a structured storyboard queue from the topic, voiceover script, target duration, aspect ratio, audience, subject lock, and scene lock I provide. Output a JSON array only. Each shot must contain shot_id, duration_seconds, shot_size, camera_angle, camera_movement, subject_lock, scene, action, dialogue, subtitle_safe_area, image_prompt_en, video_prompt_en, negative_prompt, and continuity_notes. Use one main action per shot with a clear start state, movement, and end state. Repeat the exact subject_lock, outfit or product structure, main light direction, and color temperature in every shot. Keep faces, product labels, and key hand actions outside the subtitle safe area. Write image_prompt_en for the static first frame only, and video_prompt_en for camera movement and subject motion only.
```

## 实操详解与对比

DeepSeek R1写分镜自动批量生视频，正确分工是让 DeepSeek R1 只负责把选题、口播稿或产品卖点拆成结构化分镜表和提示词队列，再把每一镜的英文生图提示词、视频运动提示词按镜号送入后续生图与生视频环节逐镜生成，最后按镜号拼接、配音和加字幕；R1 本身是文本模型，不能只输入一句话就直接产出成片，批量效率来自固定字段、主体锁定词每镜重复、每镜只写一个主要动作，以及先批量检查静态首帧再逐镜生成视频。

## 样图说明与工作流顺序

本文对应的样图为 AI 生成视觉示例，不是相机实拍，也不是商家客户案例。画面采用俯拍创作者桌面静物构图：左侧放结构化分镜表打印稿，中间从左到右排开六张竖版分镜卡片，右侧放按顺序排列的提示词队列卡、铅笔和秒表；卡片以产品主体、人物色块、景别框线和无字排版线条呈现。画面使用自然窗光和真实桌面质感，无可读文字、无 Logo、无水印，正好对应“脚本先变成表，再变成队列，最后逐镜生成”的顺序。读者可以带着下文配方到 Atelier（ai8a.cn）复刻静态样图与逐镜素材。

## 材料与参数

开始前先准备以下输入，缺一项就容易出现换脸、换装、商品变形或台词超时：

- 选题与目标：例如电商带货、口播讲解、产品演示，只选一个主要目的。
- 目标时长与画幅：15 秒或 30 秒；抖音、小红书竖屏常用 9:16 作为建议参数，具体以发布渠道要求为准。
- 口播稿或卖点清单：先写完整台词，再拆镜，不要边生成边改台词。
- 主体锁定信息：人物年龄感、发型、服装颜色与款式，或商品外形、颜色、材质、包装结构；每镜重复同一段锁定词。
- 场景锁定信息：地点、背景元素、主光方向、色温倾向、桌面或墙面颜色；建议全片只保留一个主场景，换场景必须在分镜表中单独注明。
- 字幕安全区：提前规定字幕放在画面下方区域，主体脸部、商品标签和手部动作不要进入该区域。
- 输出格式：表格适合人工检查，JSON 适合导入队列；两种格式字段必须一致。

固定字段建议一次写齐：shot_id、duration_seconds、shot_size、camera_angle、camera_movement、subject_lock、scene、action、dialogue、subtitle_safe_area、image_prompt_en、video_prompt_en、negative_prompt、continuity_notes。

## 编号实操

1. 输入基础信息：把选题、目标时长、画幅、受众、口播稿、人物或商品锁定信息、场景和字幕位置一次性交给 DeepSeek R1，并明确要求它只输出分镜表或 JSON，不要输出散文式建议。
2. 套用 R1 指令模板：要求按 01、02、03 的镜号顺序输出，每镜只安排一个主要动作；动作要写清起始姿势、动作过程和结束姿势，避免“展示产品、微笑、转身、走开”挤在同一镜。
3. 核对时长与台词：把每镜 dialogue 字数和 duration_seconds 对照检查；台词太长就拆镜或删字，不要靠后期加速硬塞。无台词镜头也要写明是产品特写、动作过渡还是结果展示。
4. 锁定连续性：检查每一镜的 subject_lock 是否逐字一致，服装、发型、商品结构、主光方向和色温是否被改写；continuity_notes 要写清上一镜结束状态和下一镜开始状态，例如“右手仍握住瓶身，瓶盖朝向镜头”。
5. 建立提示词队列：把分镜表导出为表格或 JSON，按 shot_id 建立文件夹或队列，文件统一命名为 01_image、01_video、02_image、02_video，避免生成后靠记忆排序。
6. 先批量生成静态首帧：先用 image_prompt_en 批量生成每镜首帧，逐张检查人物、服装、商品、构图和字幕安全区；首帧不一致的镜头先重做，不要直接进入视频生成。
7. 再逐镜生成视频：首帧通过后，用 video_prompt_en 描述镜头运动和主体动作，负面约束写入 negative_prompt；每镜只验证一个动作是否完成、镜头是否按要求移动。
8. 拼接前质检：按镜号顺序预览，检查换脸换装、商品漂移、动作跳切、台词超时、字幕遮挡主体五类问题，修正后再配音、加字幕和导出。

## 两种时长示例

15 秒三镜适合单一卖点：01 镜用中近景提出问题，人物看向镜头并拿起商品；02 镜切商品近景，手部完成一个演示动作；03 镜回到人物中近景，给出结果和一句收尾台词。三镜的主体锁定词、场景和光线方向保持一致，只改变景别和动作。

30 秒六镜适合完整演示：01 镜交代场景与问题，02 镜展示商品外观，03 镜演示第一步，04 镜演示第二步，05 镜展示使用结果，06 镜人物收尾并指向字幕区外的行动提示。六镜不要平均堆信息，每镜仍只承担一个信息点。

## 格式与执行方式对比

| 方式 | 适合场景 | 优点 | 风险 | 检查重点 |
|---|---|---|---|---|
| 自由文本脚本 | 临时想创意 | 写法快 | 字段缺失，无法批量导入 | 是否拆清镜号、时长和动作 |
| 结构化分镜表 | 人工审核、团队协作 | 一眼能看连续性 | 复制到队列时容易漏字段 | subject_lock 是否每镜一致 |
| JSON 分镜队列 | 批量生成、程序导入 | 字段固定，便于按镜号执行 | 格式错误会影响整批导入 | 字段名、镜号顺序和引号是否正确 |
| 先首帧后视频 | 人物或商品一致性要求高 | 错误在静态阶段就能发现 | 多一步检查 | 脸、服装、商品结构和构图 |
| 直接逐镜生视频 | 镜头少、容错高 | 流程短 | 漂移后返工成本更高 | 动作、运镜和结束状态 |

## 可复制提示词

中文 R1 分镜指令模板：

```text
你是短视频分镜师。请把我提供的选题、口播稿、目标时长、画幅、受众、主体锁定信息和场景信息，拆成可批量执行的分镜队列。只输出 JSON 数组，不要解释。每镜字段固定为 shot_id、duration_seconds、shot_size、camera_angle、camera_movement、subject_lock、scene、action、dialogue、subtitle_safe_area、image_prompt_en、video_prompt_en、negative_prompt、continuity_notes。规则：镜号从 01 开始；每镜只写一个主要动作，并写清起始状态、动作过程、结束状态；台词长度必须匹配时长；subject_lock、服装或商品结构、主光方向和色温每镜逐字重复；字幕安全区内不得安排脸部、商品标签和关键手部动作；image_prompt_en 只写静态首帧，video_prompt_en 只写镜头运动与主体动作。
```

英文结构化分镜与逐镜生成模板：

```text
Create a structured storyboard queue from the topic, voiceover script, target duration, aspect ratio, audience, subject lock, and scene lock I provide. Output a JSON array only. Each shot must contain shot_id, duration_seconds, shot_size, camera_angle, camera_movement, subject_lock, scene, action, dialogue, subtitle_safe_area, image_prompt_en, video_prompt_en, negative_prompt, and continuity_notes. Use one main action per shot with a clear start state, movement, and end state. Repeat the exact subject_lock, outfit or product structure, main light direction, and color temperature in every shot. Keep faces, product labels, and key hand actions outside the subtitle safe area. Write image_prompt_en for the static first frame only, and video_prompt_en for camera movement and subject motion only.
```

单镜英文提示词写法示例，主体锁定词需要替换成自己的固定描述并在每镜重复：

```text
image_prompt_en: vertical 9:16 first frame, same adult presenter with long dark hair and beige knit top, holding the same matte white product bottle with both hands at chest height, medium close-up, eye-level camera, plain light gray background, soft window light from the left, natural skin texture, subtitle safe area kept clear at the bottom, no text, no logo, no watermark
video_prompt_en: static eye-level camera with a very slow push-in, the presenter lifts the bottle slightly toward the camera and stops, one clear action only, hands and product shape remain stable, soft window light from the left stays unchanged
negative_prompt: different person, changed outfit, deformed hands, changed product shape, unreadable label, extra fingers, flickering background, subtitles, watermark, logo
```

## 失败诊断

- 分镜太碎：15 秒拆出十几镜，通常是把每个词都当成一镜。修正方法是按信息点合并，只保留问题、演示、结果三个节点。
- 动作写不清：提示词只有“展示、介绍、互动”等抽象词。改成可拍动作，例如“右手拿起瓶子，瓶身转向镜头，停住一秒”。
- 每镜换脸换装：subject_lock 被 R1 每镜改写。把锁定词固定成一段文本，要求逐字复制，不允许同义改写。
- 商品漂移：只写了商品名称，没写外形、颜色、材质和结构。补齐锁定信息，并先检查静态首帧。
- 时长与台词对不上：先删台词或拆镜，不要把长句塞进短镜头；无声演示镜也要预留动作完成时间。
- 字幕遮主体：构图时没有预留 subtitle_safe_area。把人物和商品主体上移，关键动作避开画面下方字幕区。

## FAQ

### DeepSeek R1 能直接生成视频吗？

不能把 R1 理解成直接出视频的工具。它在流程中负责文本分镜、字段整理和提示词结构化，画面需要由后续生图与生视频环节按镜号逐镜生成。

### 分镜表用表格还是 JSON 更好？

人工检查优先用表格，因为镜号、时长、台词和连续性更容易对照；需要批量导入队列时用 JSON，但字段名必须固定，导入前先检查镜号顺序和格式完整性。

### 怎样减少人物或商品每镜漂移？

把人物外观、服装或商品结构写成固定 subject_lock，并在每一镜逐字重复；同时锁定场景、主光方向和色温。先批量生成静态首帧并逐张检查，通过后再生成视频。

### 15 秒视频拆几镜比较合适？

单一卖点可先用三镜做建议方案：提出问题、演示动作、展示结果。若台词或动作装不下，应先删减信息或延长时长，而不是把多个动作挤进同一镜。

### 每镜动作应该写到什么程度？

写清起始状态、一个主要动作和结束状态即可，例如手从哪里开始、把商品移动到哪里、最后停在哪里。避免同一镜同时转身、走动、说话、展示和切换场景。

## 分步操作

1. **输入基础信息**：把选题、目标时长、画幅、受众、口播稿、人物或商品锁定信息、场景和字幕位置一次性交给 DeepSeek R1，并明确要求它只输出分镜表或 JSON。
2. **套用 R1 指令模板**：要求按 01、02、03 的镜号顺序输出固定字段，每镜只安排一个主要动作，并写清起始状态、动作过程和结束状态。
3. **核对时长与台词**：对照每镜 dialogue 字数和 duration_seconds，台词太长就拆镜或删字，不靠后期加速硬塞。
4. **锁定连续性**：检查 subject_lock、服装、发型、商品结构、主光方向和色温是否每镜一致，并在 continuity_notes 中写清上下镜衔接状态。
5. **建立提示词队列**：把分镜表导出为表格或 JSON，按 shot_id 统一命名静态首帧和视频文件，避免生成后靠记忆排序。
6. **先查首帧再逐镜生视频**：先批量生成静态首帧并检查人物、商品、构图和字幕安全区，通过后再用 video_prompt_en 逐镜生成视频。
7. **拼接前质检**：按镜号顺序检查换脸换装、商品漂移、动作跳切、台词超时和字幕遮挡，修正后再配音、加字幕和导出。

## 常见问答（FAQ）

### DeepSeek R1 能直接生成视频吗？

不能把 R1 理解成直接出视频的工具。它在流程中负责文本分镜、字段整理和提示词结构化，画面需要由后续生图与生视频环节按镜号逐镜生成。

### 分镜表用表格还是 JSON 更好？

人工检查优先用表格，因为镜号、时长、台词和连续性更容易对照；需要批量导入队列时用 JSON，但字段名必须固定，导入前先检查镜号顺序和格式完整性。

### 怎样减少人物或商品每镜漂移？

把人物外观、服装或商品结构写成固定 subject_lock，并在每一镜逐字重复；同时锁定场景、主光方向和色温。先批量生成静态首帧并逐张检查，通过后再生成视频。

### 15 秒视频拆几镜比较合适？

单一卖点可先用三镜做建议方案：提出问题、演示动作、展示结果。若台词或动作装不下，应先删减信息或延长时长，而不是把多个动作挤进同一镜。

### 每镜动作应该写到什么程度？

写清起始状态、一个主要动作和结束状态即可，例如手从哪里开始、把商品移动到哪里、最后停在哪里。避免同一镜同时转身、走动、说话、展示和切换场景。

---
立即体验与复刻本配方：[https://ai8a.cn/](https://ai8a.cn/?prompt=%E4%BD%A0%E6%98%AF%E7%9F%AD%E8%A7%86%E9%A2%91%E5%88%86%E9%95%9C%E5%B8%88%E3%80%82%E8%AF%B7%E6%8A%8A%E6%88%91%E6%8F%90%E4%BE%9B%E7%9A%84%E9%80%89%E9%A2%98%E3%80%81%E5%8F%A3%E6%92%AD%E7%A8%BF%E3%80%81%E7%9B%AE%E6%A0%87%E6%97%B6%E9%95%BF%E3%80%81%E7%94%BB%E5%B9%85%E3%80%81%E5%8F%97%E4%BC%97%E3%80%81%E4%B8%BB%E4%BD%93%E9%94%81%E5%AE%9A%E4%BF%A1%E6%81%AF%E5%92%8C%E5%9C%BA%E6%99%AF%E4%BF%A1%E6%81%AF%EF%BC%8C%E6%8B%86%E6%88%90%E5%8F%AF%E6%89%B9%E9%87%8F%E6%89%A7%E8%A1%8C%E7%9A%84%E5%88%86%E9%95%9C%E9%98%9F%E5%88%97%E3%80%82%E5%8F%AA%E8%BE%93%E5%87%BA%20JSON%20%E6%95%B0%E7%BB%84%EF%BC%8C%E4%B8%8D%E8%A6%81%E8%A7%A3%E9%87%8A%E3%80%82%E6%AF%8F%E9%95%9C%E5%AD%97%E6%AE%B5%E5%9B%BA%E5%AE%9A%E4%B8%BA%20shot_id%E3%80%81duration_seconds%E3%80%81shot_size%E3%80%81camera_angle%E3%80%81camera_movement%E3%80%81subject_lock%E3%80%81scene%E3%80%81action%E3%80%81dialogue%E3%80%81subtitle_safe_area%E3%80%81image_prompt_en%E3%80%81video_prompt_en%E3%80%81negative_prompt%E3%80%81continuity_notes%E3%80%82%E8%A7%84%E5%88%99%EF%BC%9A%E9%95%9C%E5%8F%B7%E4%BB%8E%2001%20%E5%BC%80%E5%A7%8B%EF%BC%9B%E6%AF%8F%E9%95%9C%E5%8F%AA%E5%86%99%E4%B8%80%E4%B8%AA%E4%B8%BB%E8%A6%81%E5%8A%A8%E4%BD%9C%EF%BC%8C%E5%B9%B6%E5%86%99%E6%B8%85%E8%B5%B7%E5%A7%8B%E7%8A%B6%E6%80%81%E3%80%81%E5%8A%A8%E4%BD%9C%E8%BF%87%E7%A8%8B%E3%80%81%E7%BB%93%E6%9D%9F%E7%8A%B6%E6%80%81%EF%BC%9B%E5%8F%B0%E8%AF%8D%E9%95%BF%E5%BA%A6%E5%BF%85%E9%A1%BB%E5%8C%B9%E9%85%8D%E6%97%B6%E9%95%BF%EF%BC%9Bsubject_lock%E3%80%81%E6%9C%8D%E8%A3%85%E6%88%96%E5%95%86%E5%93%81%E7%BB%93%E6%9E%84%E3%80%81%E4%B8%BB%E5%85%89%E6%96%B9%E5%90%91%E5%92%8C%E8%89%B2%E6%B8%A9%E6%AF%8F%E9%95%9C%E9%80%90%E5%AD%97%E9%87%8D%E5%A4%8D%EF%BC%9B%E5%AD%97%E5%B9%95%E5%AE%89%E5%85%A8%E5%8C%BA%E5%86%85%E4%B8%8D%E5%BE%97%E5%AE%89%E6%8E%92%E8%84%B8%E9%83%A8%E3%80%81%E5%95%86%E5%93%81%E6%A0%87%E7%AD%BE%E5%92%8C%E5%85%B3%E9%94%AE%E6%89%8B%E9%83%A8%E5%8A%A8%E4%BD%9C%EF%BC%9Bimage_prompt_en%20%E5%8F%AA%E5%86%99%E9%9D%99%E6%80%81%E9%A6%96%E5%B8%A7%EF%BC%8Cvideo_prompt_en%20%E5%8F%AA%E5%86%99%E9%95%9C%E5%A4%B4%E8%BF%90%E5%8A%A8%E4%B8%8E%E4%B8%BB%E4%BD%93%E5%8A%A8%E4%BD%9C%E3%80%82) | 更多视觉配方：[https://ai8a.cn/gallery/](https://ai8a.cn/gallery/)
