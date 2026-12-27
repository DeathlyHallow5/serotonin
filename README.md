<div align="center">

# Serotonin

A desktop assistant for job interviews and work calls. It listens to the conversation, notices the question and shows a short answer based on your own CV.

<b>English</b> · <a href="README.ru.md">Русский</a> · <a href="README.zh.md">简体中文</a> · <a href="README.pl.md">Polski</a>

<img alt="Windows: 10 | 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="Speech: local" src="https://img.shields.io/badge/Speech-local-a9bdf5?style=flat-square&amp;labelColor=141416">

<a href="https://github.com/DeathlyHallow5/serotonin/releases/latest/download/Serotonin-Setup.exe"><img alt="Download for Windows" src="https://img.shields.io/badge/Download%20for%20Windows-ffb765?style=for-the-badge"></a>

<img src="docs/screenshots/en/home.png" alt="Serotonin" width="100%">

</div>

This is a fork of [Magerko/copilot](https://github.com/Magerko/copilot). The original author wrote the application, which was called Copilot; this version adds what is listed under [What is new here](#what-is-new-here).

Serotonin is a sibling of [Adrenaline](https://github.com/DeathlyHallow5/adrenaline), a vulnerability scanner for websites and APIs. Adrenaline is for the attack, Serotonin is for staying calm.

## How it works

1. Speech is recognised on your computer with whisper.cpp. Audio is not sent anywhere and is not saved.
2. The app finds the question in the conversation.
3. The model you chose writes an answer you can say aloud, then the key points. Facts about you come only from the documents you uploaded.
4. The answer appears in a small window that stays on top and does not take the focus.

<img src="docs/screenshots/en/live.png" alt="Blue threads are the other person, grey ones are you. They move with the real loudness and join into one line: the answer." width="100%">

Blue threads are the other person, grey ones are you. They move with the real loudness and join into one line: the answer.

<div align="center">
<img src="docs/screenshots/en/answer.gif" alt="The answer window on top of other programs" width="520">
<br><sub>The answer window on top of other programs</sub>
</div>

The conversation and the answers in the pictures are examples.

## Preparation

Everything here works before the call, with the same model and the same documents.

### Practice interview

The app asks questions based on the job and your CV, listens to the answers and follows up when one is incomplete. It can read the questions aloud. There are no hints, the review comes at the end.

<img src="docs/screenshots/en/practice.gif" alt="Practice interview" width="100%">

### Job analysis

What they will most likely ask, which requirements your CV lacks, what to build on and what to ask the employer.

<img src="docs/screenshots/en/brief.png" alt="Job analysis" width="100%">

### Cards

They are made from the questions you answered weakly and come back after 1, 3, 7, 16 and 35 days.

<img src="docs/screenshots/en/cards.png" alt="Cards" width="100%">

### Progress

How the answers change from one conversation to the next and which topics keep coming back.

<img src="docs/screenshots/en/progress.png" alt="Progress" width="100%">

## What is new here

- The whole [Preparation](#preparation) section: practice interview, job analysis, cards and progress.
- Your own interview types with your own terms.
- A check before the call with one button: sound, microphone, recognition and the answer model.
- Updates from inside the app: it compares the checksum of the installer before running it.
- Profile, position, CV and topic on one screen before the start, and a guided tour with arrows on the first launch.
- Interview review: the questions, your answers, weak spots and what to work on. You start it with a button in History; a cloud model then receives the full session transcript.
- Polish: interface, speech recognition, question detection and answers.
- A Web Penetration Testing interview profile, with security terms given to the recogniser as hints.
- A new design for the main window, the setup, the answer window and the screen area picker, in a dark and a light theme.

<img src="docs/screenshots/en/guide.png" alt="The guide shows where everything is and leads to each place with an arrow" width="100%">

The guide shows where everything is and leads to each place with an arrow.

<img src="docs/screenshots/en/recap.png" alt="Interview review: weak spots, what to work on and every answer in detail" width="100%">

Interview review: weak spots, what to work on and every answer in detail.

<img src="docs/screenshots/en/light.png" alt="Serotonin" width="100%">

## Features

- Answer model of your choice: local (Ollama, LM Studio) or cloud with your own key (OpenAI, Anthropic, Gemini, any OpenAI-compatible server).
- Conversation in Russian, Ukrainian, English or Polish. Interface in English, Russian, Ukrainian, Polish and Chinese.
- Interview types: HR, Backend, Frontend, DevOps / SRE, QA, Web Penetration Testing, System Design, coding interview, work meeting, and your own.
- Documents in PDF, DOCX, TXT and MD.
- A question about a selected area of the screen, through a vision model or local text recognition.
- Practice mode, session history, spending limits and an offline mode that blocks outside connections.

## Installation

1. Download the [installer](https://github.com/DeathlyHallow5/serotonin/releases/latest/download/Serotonin-Setup.exe) (≈170 MB). All versions are on the [Releases](https://github.com/DeathlyHallow5/serotonin/releases) page.
2. Run the file. The publisher is RedTail, but the installer has no paid certificate, so Windows may show a blue window about an unknown publisher: “More info” → “Run anyway”. The checksum of the file is on the release page.
3. Choose the folder, the shortcuts and whether to start with Windows.

You need Windows 10 or 11 (64-bit), a processor with AVX and [Microsoft Visual C++ Redistributable 2015–2022 (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe). The app downloads the speech recognition model itself once you choose it.

On the first start the setup asks for the language, the sound devices, the recognition model and the answer model. The original project also has an experimental macOS build; this version has not been checked on a Mac.

<img src="docs/screenshots/en/setup.png" alt="Installation" width="100%">

### From the source code

You need [Node.js 24](https://nodejs.org).

```powershell
git clone https://github.com/DeathlyHallow5/serotonin.git
cd serotonin
npm ci
npm run build
npm start
```

### Speech recognition models

| Option | Model | Download | Time for a 4 s phrase |
|---|---|---|---|
| Fast (CPU) | base | ≈160 MB | ≈0.6 s |
| More accurate (CPU) | small | ≈500 MB | ≈1.9 s |
| Maximum (NVIDIA GPU) | large-v3-turbo | ≈1.3 GB | ≈0.1 s |

Measured by the original author on one computer. Your numbers will differ.

## Keyboard shortcuts

| | |
|---|---|
| Show or hide the answer | `Ctrl+Alt+H` |
| Answer now | `Ctrl+Alt+Enter` |
| Pause or resume | `Ctrl+Alt+L` |
| Ask about a screen area | `Ctrl+Alt+S` |
| Detailed answer | `Ctrl+Alt+E` |
| Emergency stop | `Ctrl+Alt+Backspace` |

## Privacy and honesty

- Only text goes to the answer model: the question, the recent transcript and the matching parts of your documents. With a cloud model it is sent after you allow it in the settings.
- The job analysis, the practice interview, the review and the progress comparison send your documents and answers only when you start them.
- Once a day the app asks GitHub for the number of the latest version. Nothing about you is sent, and it can be turned off.
- API keys are encrypted by Windows for your account.
- The app can ask Windows to hide its windows from screen capture. Not every program respects this, so do not count on being invisible.
- Tell the participants about recording and AI processing, and use the app only where the rules allow it.

## Development

```powershell
npm run dev
npm run typecheck
npm test
npm run dist
```

`npm run bench:asr` measures speech recognition on interview phrases in Russian, Polish and English: see [bench](bench/README.md).

Architecture notes from the original project are in [docs/pipeline](docs/pipeline) (in Russian). Found a problem? Open an [issue](https://github.com/DeathlyHallow5/serotonin/issues).

## Origin and license

Based on [Copilot by Magerko](https://github.com/Magerko/copilot), MIT license. The license text and the original copyright are kept in [LICENSE](LICENSE). The Roboto Flex font is under OFL 1.1 and Lucide icons are under ISC.
