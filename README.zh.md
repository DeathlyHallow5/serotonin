<div align="center">

# Serotonin

用于求职面试和工作通话的桌面助手。它聆听对话，发现问题，并根据您自己的简历显示简短回答。

<a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <b>简体中文</b> · <a href="README.pl.md">Polski</a>

<img alt="Windows: 10 | 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="Speech: local" src="https://img.shields.io/badge/Speech-local-a9bdf5?style=flat-square&amp;labelColor=141416">

<a href="https://github.com/DeathlyHallow5/serotonin/releases/latest/download/Serotonin-Setup.exe"><img alt="下载 Windows 版" src="https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD%20Windows%20%E7%89%88-ffb765?style=for-the-badge"></a>

<img src="docs/screenshots/zh/home.png" alt="Serotonin" width="100%">

</div>

本项目是 [Magerko/copilot](https://github.com/Magerko/copilot) 的分支。应用原名 Copilot，由原作者编写，本版本新增的内容见[新增内容](#新增内容)。

Serotonin 与网站和 API 漏洞扫描器 [Adrenaline](https://github.com/DeathlyHallow5/adrenaline) 属于同一系列。肾上腺素用于进攻，血清素带来平静。

## 工作原理

1. 语音通过 whisper.cpp 在您的电脑上识别。音频不会发送到任何地方，也不会保存。
2. 应用从对话中找出问题。
3. 您选择的模型写出可以直接说出口的回答，并列出要点。关于您的事实只来自您上传的文档。
4. 回答显示在一个小窗口中，它位于其他程序之上，且不会抢占焦点。

<img src="docs/screenshots/zh/live.png" alt="蓝色线条代表对方，灰色线条代表您。它们随真实音量起伏，最后汇成一条线，也就是回答。" width="100%">

蓝色线条代表对方，灰色线条代表您。它们随真实音量起伏，最后汇成一条线，也就是回答。

<div align="center">
<img src="docs/screenshots/zh/answer.gif" alt="显示在其他程序之上的回答窗口" width="520">
<br><sub>显示在其他程序之上的回答窗口</sub>
</div>

图中的对话和回答均为示例。

## 准备

以下功能都在通话前使用，采用同一个模型和同样的文档。

### 模拟面试

应用根据职位和简历提问，听取回答，回答不完整时会追问，也可以朗读问题。过程中没有提示，最后给出总结。

<img src="docs/screenshots/zh/practice.gif" alt="模拟面试" width="100%">

### 职位分析

最可能问什么、简历缺少哪些要求、可以依靠哪些优势，以及可以问雇主什么。

<img src="docs/screenshots/zh/brief.png" alt="职位分析" width="100%">

### 卡片

来自回答较弱的问题，并在 1、3、7、16 和 35 天后再次出现。

<img src="docs/screenshots/zh/cards.png" alt="卡片" width="100%">

### 进步

每次对话之间回答的变化，以及反复出现的主题。

<img src="docs/screenshots/zh/progress.png" alt="进步" width="100%">

## 新增内容

- 完整的[准备](#准备)部分：模拟面试、职位分析、卡片和进步。
- 自定义面试类型和术语。
- 通话前一键检查：声音、麦克风、语音识别和回答模型。
- 在应用内更新：运行安装程序前会核对校验和。
- 开始前在同一界面填写档案、职位、简历和对话主题，以及首次启动时带箭头的使用指南。
- 面试总结：问题、您的回答、薄弱之处以及需要加强的内容。在“历史”中点击按钮启动；使用云端模型时，会发送完整的会话转录。
- 波兰语：界面、语音识别、问题检测和回答。
- Web Penetration Testing 面试档案，并向语音识别提供安全术语提示。
- 全新设计的主窗口、设置向导、回答窗口和屏幕区域选择，提供深色和浅色主题。

<img src="docs/screenshots/zh/guide.png" alt="使用指南用箭头指出各项功能的位置" width="100%">

使用指南用箭头指出各项功能的位置。

<img src="docs/screenshots/zh/recap.png" alt="面试总结：薄弱之处、需要加强的内容以及逐题分析" width="100%">

面试总结：薄弱之处、需要加强的内容以及逐题分析。

<img src="docs/screenshots/zh/light.png" alt="Serotonin" width="100%">

## 功能

- 自选回答模型：本地模型（Ollama、LM Studio），或使用您自己密钥的云端模型（OpenAI、Anthropic、Gemini、任何兼容 OpenAI 的服务器）。
- 对话支持俄语、乌克兰语、英语和波兰语。界面支持中文、英语、俄语、乌克兰语和波兰语。
- 面试类型：HR、Backend、Frontend、DevOps / SRE、QA、Web Penetration Testing、System Design、编程面试、工作会议，以及自定义类型。
- 支持 PDF、DOCX、TXT 和 MD 文档。
- 可就选定的屏幕区域提问：使用视觉模型或本地文字识别。
- 练习模式、会话历史、花费上限，以及阻止外部连接的离线模式。

## 安装

1. 下载[安装程序](https://github.com/DeathlyHallow5/serotonin/releases/latest/download/Serotonin-Setup.exe)（约 170 MB）。所有版本见 [Releases](https://github.com/DeathlyHallow5/serotonin/releases) 页面。
2. 运行该文件。发布者为 RedTail，但安装程序没有付费证书，Windows 可能会显示“未知发布者”的蓝色窗口：点击“更多信息”→“仍要运行”。文件校验和见发布页面。
3. 选择安装文件夹、快捷方式以及是否随 Windows 启动。

需要 Windows 10 或 11（64 位）、支持 AVX 的处理器以及 [Microsoft Visual C++ Redistributable 2015–2022 (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe)。选择语音识别模型后，应用会自动下载。

首次启动时，设置向导会询问语言、音频设备、识别模型和回答模型。原项目还有实验性的 macOS 版本，但本版本未在 Mac 上测试过。

<img src="docs/screenshots/zh/setup.png" alt="安装" width="100%">

### 从源代码运行

需要 [Node.js 24](https://nodejs.org)。

```powershell
git clone https://github.com/DeathlyHallow5/serotonin.git
cd serotonin
npm ci
npm run build
npm start
```

### 语音识别模型

| 选项 | 模型 | 下载大小 | 识别 4 秒语音的时间 |
|---|---|---|---|
| 快速（处理器） | base | ≈160 MB | ≈0.6 秒 |
| 更准确（处理器） | small | ≈500 MB | ≈1.9 秒 |
| 最高（NVIDIA 显卡） | large-v3-turbo | ≈1.3 GB | ≈0.1 秒 |

由原作者在一台电脑上测得，您的结果会有所不同。

## 快捷键

| | |
|---|---|
| 显示或隐藏回答 | `Ctrl+Alt+H` |
| 立即回答 | `Ctrl+Alt+Enter` |
| 暂停或继续 | `Ctrl+Alt+L` |
| 就屏幕区域提问 | `Ctrl+Alt+S` |
| 详细回答 | `Ctrl+Alt+E` |
| 紧急停止 | `Ctrl+Alt+Backspace` |

## 隐私与诚信

- 只有文字会发送给回答模型：问题、最近的对话和相关的文档片段。使用云端模型时，需先在设置中允许才会发送。
- 职位分析、模拟面试、总结和对话比较仅在您自己启动时才会发送文档和回答。
- 应用每天向 GitHub 查询一次最新版本号。不会发送任何关于您的信息，也可以关闭。
- API 密钥由 Windows 在您的帐户下加密。
- 应用可以请求 Windows 在屏幕捕获中隐藏其窗口。并非所有程序都遵守，因此请不要指望完全不可见。
- 请告知参与者有录音和 AI 处理，并且只在规则允许的场合使用本应用。

## 开发

```powershell
npm run dev
npm run typecheck
npm test
npm run dist
```

`npm run bench:asr` 用俄语、波兰语和英语的面试语句测量语音识别，见 [bench](bench/README.md)。

原项目的架构说明位于 [docs/pipeline](docs/pipeline)（俄语）。 发现问题？请提交 [issue](https://github.com/DeathlyHallow5/serotonin/issues)。

## 来源与许可证

基于 [Magerko 的 Copilot](https://github.com/Magerko/copilot)，采用 MIT 许可证。许可证文本和原作者版权保留在 [LICENSE](LICENSE) 中。Roboto Flex 字体采用 OFL 1.1，Lucide 图标采用 ISC。
