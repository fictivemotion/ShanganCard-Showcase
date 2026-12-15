# 闪念上岸 · ShanganCard

**让知识跟着人的理解生长。** 这是我为自己备考行测与申论设计的 AI 辅助学习应用，支持 Web 与 Android。

备考时，我常常在看解析时觉得很熟悉，独立作答又会卡住。题库留下了成绩，笔记留下了知识，可明天该复习什么，还得重新判断。于是我选择知识卡片作为基本单元，让每次练习、提问和复习都能用上之前的积累。

**[▶ 观看 84 秒产品演示](https://fictivemotion.github.io/ShanganCard-Showcase/)**　·　[体验网页版](https://shangancard.me/)　·　[下载 Android 版](https://github.com/fictivemotion/ShanganCard-Showcase/releases/tag/v2.15.77)　·　[阅读工程案例](docs/engineering.md)

[![闪念上岸首页与模块表现，点击观看主片](images/0.jpg)](https://fictivemotion.github.io/ShanganCard-Showcase/)

<a id="一个考点怎样从做错到记住"></a>

## 用一张卡片连接理解和练习

错题按试卷归档，知识却跨越题型。我把容易反复出错的思路、知识点和个人笔记做成可关联的卡片，在画布上用分支与连线组织它们。整理时可以看到整组概念之间的关系，复习时又可以单独拿出一张卡片，检验自己能否独立回忆。

[![思维画布在浅色背景上显示多组知识分支、连线和卡片](images/canvas.jpg)](https://fictivemotion.github.io/ShanganCard-Showcase/?film=1)

## 让 AI 从我已经知道的地方讲起

遇到疑问时，学习者可以选择允许 AI 参考的知识范围。AI 结合所选模块中的卡片和个人笔记解释问题，引用可以回到原文。这样，学习者能把新解释和自己原来的思路放在一起比较。

同一份资料也可以换一种方式来学。桌前研读时，能从[范文思维导图定位原文](https://fictivemotion.github.io/ShanganCard-Showcase/?film=0&t=55.4)。通勤时，可以把选定章节的笔记[编成双人讲解播客](https://fictivemotion.github.io/ShanganCard-Showcase/?film=0&t=61)。

<p align="center"><a href="https://fictivemotion.github.io/ShanganCard-Showcase/?film=5"><img src="images/ask.jpg" alt="AI 解惑入口，提供不同的提问方式" width="30%"></a>　<a href="https://fictivemotion.github.io/ShanganCard-Showcase/?film=5&amp;t=4.4"><img src="images/scope.jpg" alt="学习者自己选择与当前问题相关的知识模块" width="30%"></a></p>

## 给主动回忆留出空间

AI 适合在学习者需要时提供解释。到了复习环节，我希望界面能留给人独立思考的时间。闪卡先遮住关键步骤，等学习者回忆或演算后再翻面核对。FSRS 根据记忆反馈安排下次复习，练习中的正确率与用时则帮助人调整下一阶段的学习重点。

我在各个模块中沿用了柔和的渐变、半透明工具栏和清晰的纸面层次。梳理知识时，画布铺开全局。专注作答时，操作退到边缘，给手写和批注留出空间。回忆时，眼前只保留当前的问题。

[![画布切换、手写演算、卡片复习的真实操作预览](images/interactions.gif)](https://fictivemotion.github.io/ShanganCard-Showcase/?film=1)

### 选一段实录

| 演示 | 可以看到什么 | 时长 |
| --- | --- | ---: |
| [思维画布](https://fictivemotion.github.io/ShanganCard-Showcase/?film=1) | 拖动节点重排，关联多张卡片，汇总后保留来源 | 36 秒 |
| [闪卡复习](https://fictivemotion.github.io/ShanganCard-Showcase/?film=2) | 翻面、填空作答、滑动评分，按记忆状态安排下一次复习 | 36 秒 |
| [日程与复盘](https://fictivemotion.github.io/ShanganCard-Showcase/?film=3) | 番茄钟、白噪音、专注记录、模块准确率与单题用时 | 38 秒 |
| [沉浸刷题与电子题本](https://fictivemotion.github.io/ShanganCard-Showcase/?film=4) | 单题演算与整页圈画、核对解析、记录答题时间 | 42 秒 |
| [AI 解惑](https://fictivemotion.github.io/ShanganCard-Showcase/?film=5) | 选择自己的知识模块，围绕错题和卡片提出具体问题 | 38 秒 |
| [手机竖屏速览](https://fictivemotion.github.io/ShanganCard-Showcase/?film=6) | 用一条学习路径串起行测、申论、专注与多端使用 | 34 秒 |

## 工程实践

我用 React 和 TypeScript 组织跨端界面，通过 Capacitor 交付 Android 应用。个人卡片与学习进度需要在桌前和移动场景之间延续，因此将本地存储、跨端同步和连续作答的即时反馈纳入核心体验设计。

[查看画布同步、答题反馈与播客生成的设计取舍 →](docs/engineering.md)　·　[浏览三款产品作品集 →](https://fictivemotion.github.io/AI-Product-Portfolio/#shangan)

## 获取与体验

当前展示版本为 **2.15.77**。观看影片无需注册，使用跨端同步等功能需要登录。[GitHub Releases](https://github.com/fictivemotion/ShanganCard-Showcase/releases/tag/v2.15.77) 提供签名 APK、1080p 离线影集和文件校验值。

画面使用本地演示数据，触点提示、运镜和声音为后期制作。AI 镜头展示选取资料和输入问题，停在发送前。多卡总结为画布本地功能。

本公开仓库收录展示网站、演示影片和技术说明。应用源代码独立私有维护。
