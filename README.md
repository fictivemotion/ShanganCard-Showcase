# 闪念上岸 · ShanganCard

一款面向行测与申论的跨端学习工具。把做题时遇到的疑问留成卡片，在画布中整理思路，再用间隔复习和专项练习检验自己是否真正掌握。

**[▶ 观看 84 秒产品演示](https://fictivemotion.github.io/ShanganCard-Showcase/)**　·　[体验网页版](https://shangancard.me/)　·　[下载 Android 版](https://github.com/fictivemotion/ShanganCard-Showcase/releases/tag/v2.15.77)　·　[阅读工程案例](docs/engineering.md)

[![闪念上岸首页与模块表现，点击观看主片](images/0.jpg)](https://fictivemotion.github.io/ShanganCard-Showcase/)

## 一个考点，怎样从做错到记住？

连续两年分别增长 20% 和 10%，为什么累计增长是 32%？先独立作答，再翻开卡片核对。把容易漏掉的交叉项连接到“增长率”分支，下次复习时，隐去关键步骤，重新算一次。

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

申论研读室支持[从范文思维导图定位原文](https://fictivemotion.github.io/ShanganCard-Showcase/?film=0&t=55.4)。通勤时还可以[把笔记编成语音播客](https://fictivemotion.github.io/ShanganCard-Showcase/?film=0&t=61)，按章节选材并指定讲解风格。

## 工程实践

客户端由 **React、TypeScript、Vite** 构建，通过 Capacitor 接入 Android 原生能力。Dexie 管理浏览器端 IndexedDB，Node.js 和 SQLite 提供服务端持久化，复习调度采用 FSRS。

- **同步与冲突处理**　保存回执到达时区分连续编辑和跨设备写入，保留未提交的本地草稿。
- **慢网络下的答题反馈**　已有答案的题目在本地立即判分。后台按题保存，本轮结束前统一核对写入结果。
- **播客生成**　按卡片标识合并交叉选材，长材料分集，双人讲稿按说话人切分音频。

[查看三个问题的实现取舍与测试方法 →](docs/engineering.md)

## 获取与体验

当前展示版本为 **2.15.77**。观看影片无需注册，使用跨端同步等功能需要登录。[GitHub Releases](https://github.com/fictivemotion/ShanganCard-Showcase/releases/tag/v2.15.77) 提供签名 APK、1080p 离线影集和文件校验值。

画面使用本地演示数据，触点提示、运镜和声音为后期制作。AI 镜头展示选取资料和输入问题，停在发送前。多卡总结为画布本地功能。

本公开仓库收录展示网站、演示影片和技术说明。应用源代码独立私有维护。
