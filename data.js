window.KIT_DATA = {
 "generated": "2026-12-26 11:56",
 "cats": [
  {
   "id": "terminal",
   "name": "终端与命令行",
   "sub": "把命令行变成生产力"
  },
  {
   "id": "editor",
   "name": "编辑器与笔记",
   "sub": "写代码、记知识"
  },
  {
   "id": "ai",
   "name": "AI 与大模型",
   "sub": "本地跑模型、搭 AI 应用"
  },
  {
   "id": "net",
   "name": "网络与运维",
   "sub": "组网、监控、实验拓扑"
  },
  {
   "id": "sec",
   "name": "安全与渗透",
   "sub": "扫描、破解、逆向"
  },
  {
   "id": "media",
   "name": "下载与媒体",
   "sub": "下载、转码、相册"
  },
  {
   "id": "files",
   "name": "文件同步与网盘",
   "sub": "同步、穿透、加密"
  },
  {
   "id": "desktop",
   "name": "桌面效率增强",
   "sub": "Windows / macOS 效率工具"
  },
  {
   "id": "docs",
   "name": "文档与知识库",
   "sub": "PDF、OCR、团队文档"
  },
  {
   "id": "data",
   "name": "数据库与自托管",
   "sub": "后端、BI、数据库客户端"
  },
  {
   "id": "auto",
   "name": "抓取与自动化",
   "sub": "爬虫、工作流、数据处理"
  },
  {
   "id": "design",
   "name": "设计绘图与可视化",
   "sub": "白板、流程图、图像"
  },
  {
   "id": "browser",
   "name": "浏览器与翻译",
   "sub": "插件、密码、文献管理"
  },
  {
   "id": "dev",
   "name": "开发与构建",
   "sub": "构建、包管理、发布"
  }
 ],
 "tools": [
  {
   "repo": "yt-dlp/yt-dlp",
   "name": "yt-dlp",
   "desc": "从上千个网站下载视频与音频的命令行工具",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "yt-dlp -f best url，支持字幕与格式选择",
   "pm": {
    "scoop": "yt-dlp",
    "brew": "yt-dlp",
    "pip": "yt-dlp"
   },
   "stars": 218391,
   "forks": 19373,
   "lang": "Python",
   "license": "Unlicense",
   "home": "",
   "en": "A feature-rich command-line audio/video downloader",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "yt-dlp"
  },
  {
   "repo": "n8n-io/n8n",
   "name": "n8n",
   "desc": "可视化自动化工作流平台，内置大量 AI 节点",
   "cat": "ai",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "连接飞书、数据库、Webhook 做定时任务",
   "pm": {
    "npm": "n8n"
   },
   "stars": 215557,
   "forks": 61998,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "https://n8n.io",
   "en": "Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.",
   "topics": [
    "ai",
    "apis",
    "automation",
    "cli",
    "data-flow",
    "development"
   ],
   "pushed": "2026-12-26",
   "owner": "n8n-io"
  },
  {
   "repo": "microsoft/vscode",
   "name": "VS Code",
   "desc": "插件生态最全的编辑器，几乎什么语言都能写",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "配合 Remote-SSH 直接在服务器上开发",
   "pm": {
    "winget": "Microsoft.VisualStudioCode",
    "scoop": "vscode",
    "brew": "--cask visual-studio-code"
   },
   "stars": 194659,
   "forks": 43492,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "https://code.visualstudio.com",
   "en": "Visual Studio Code",
   "topics": [
    "editor",
    "electron",
    "microsoft",
    "typescript",
    "visual-studio-code"
   ],
   "pushed": "2026-12-25",
   "owner": "microsoft"
  },
  {
   "repo": "ohmyzsh/ohmyzsh",
   "name": "Oh My Zsh",
   "desc": "zsh 配置框架，几百个插件和主题开箱即用",
   "cat": "terminal",
   "plat": [
    "mac",
    "linux"
   ],
   "tip": "配好 zsh-autosuggestions + zsh-syntax-highlighting 效率翻倍",
   "pm": {},
   "stars": 191610,
   "forks": 26467,
   "lang": "Shell",
   "license": "MIT",
   "home": "https://ohmyz.sh",
   "en": "🙃 A delightful, community-driven framework for managing your zsh configuration. Built by 2,600+ contributors, with hundreds of plugins (git, rails, laravel, node, python, docker, kubectl, aws, and more), themes to spice up your terminal, and automatic updates to keep your command line feeling like home.",
   "topics": [
    "cli",
    "cli-app",
    "oh-my-zsh",
    "oh-my-zsh-plugin",
    "oh-my-zsh-theme",
    "ohmyzsh"
   ],
   "pushed": "2026-12-22",
   "owner": "ohmyzsh"
  },
  {
   "repo": "ollama/ollama",
   "name": "Ollama",
   "desc": "一条命令在本地跑大模型，自带模型仓库",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "ollama run qwen2.5 立刻对话，接口兼容 OpenAI",
   "pm": {
    "scoop": "ollama",
    "brew": "ollama"
   },
   "stars": 191386,
   "forks": 19890,
   "lang": "Go",
   "license": "MIT",
   "home": "https://ollama.com",
   "en": "Get up and running with Inkling, Kimi, GLM, MiniMax, DeepSeek, gpt-oss, Qwen, Gemma and other models.",
   "topics": [
    "deepseek",
    "gemma",
    "glm",
    "go",
    "golang",
    "gpt-oss"
   ],
   "pushed": "2026-12-25",
   "owner": "ollama"
  },
  {
   "repo": "Significant-Gravitas/AutoGPT",
   "name": "AutoGPT",
   "desc": "自主 Agent 实验平台，任务自动分解执行",
   "cat": "ai",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "研究 Agent 思路的好起点",
   "pm": {},
   "stars": 188724,
   "forks": 45757,
   "lang": "Python",
   "license": "not identifiable by github",
   "home": "",
   "en": "AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "Significant-Gravitas"
  },
  {
   "repo": "huggingface/transformers",
   "name": "Transformers",
   "desc": "预训练模型库，NLP/CV/多模态全覆盖",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "from_pretrained 一行加载几千个模型",
   "pm": {
    "pip": "transformers"
   },
   "stars": 170288,
   "forks": 35603,
   "lang": "Python",
   "license": "Apache-2.0",
   "home": "https://huggingface.co/transformers",
   "en": "🤗 Transformers: the model-definition framework for state-of-the-art machine learning models in text, vision, audio, and multimodal models, for both inference and training. ",
   "topics": [
    "audio",
    "deep-learning",
    "deepseek",
    "gemma",
    "glm",
    "hacktoberfest"
   ],
   "pushed": "2026-12-25",
   "owner": "huggingface"
  },
  {
   "repo": "AUTOMATIC1111/stable-diffusion-webui",
   "name": "SD WebUI",
   "desc": "图像生成的瑞士军刀，插件生态庞大",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "配合 ControlNet 精确控制构图",
   "pm": {},
   "stars": 165510,
   "forks": 30341,
   "lang": "Python",
   "license": "AGPL-3.0",
   "home": "",
   "en": "Stable Diffusion web UI",
   "topics": [
    "ai",
    "ai-art",
    "deep-learning",
    "diffusion",
    "gradio",
    "image-generation"
   ],
   "pushed": "2026-03-02",
   "owner": "AUTOMATIC1111"
  },
  {
   "repo": "langgenius/dify",
   "name": "Dify",
   "desc": "可视化搭建 AI 应用与 Agent 工作流",
   "cat": "ai",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "拖拽节点做 RAG 知识库问答，接口可直接对外",
   "pm": {},
   "stars": 163698,
   "forks": 25978,
   "lang": "Python",
   "license": "not identifiable by github",
   "home": "https://dify.ai",
   "en": "Build Agentic workflows, RAG pipelines, with rich AI model and tool support on one collaborative workspace. Deploy on cloud, VPC, or self-hosted, so teams move from prototype to production without rebuilding the stack.",
   "topics": [
    "agent",
    "agentic-ai",
    "agentic-framework",
    "agentic-workflow",
    "ai",
    "automation"
   ],
   "pushed": "2026-12-25",
   "owner": "langgenius"
  },
  {
   "repo": "open-webui/open-webui",
   "name": "Open WebUI",
   "desc": "自托管的 ChatGPT 式界面，可接 Ollama 与各类 API",
   "cat": "ai",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "docker run 一条命令就有私有 AI 助手",
   "pm": {},
   "stars": 162086,
   "forks": 23472,
   "lang": "Svelte",
   "license": "not identifiable by github",
   "home": "https://openwebui.com",
   "en": "User-friendly AI Interface (Supports Ollama, OpenAI API, ...)",
   "topics": [
    "ai",
    "llm",
    "llm-ui",
    "llm-webui",
    "llms",
    "mcp"
   ],
   "pushed": "2026-12-25",
   "owner": "open-webui"
  },
  {
   "repo": "Comfy-Org/ComfyUI",
   "name": "ComfyUI",
   "desc": "节点式图像/视频生成工作流，可复现可分享",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "工作流 JSON 可导出分享，出图更可控",
   "pm": {},
   "stars": 153047,
   "forks": 18471,
   "lang": "Python",
   "license": "GPL-3.0",
   "home": "",
   "en": "The most powerful and modular diffusion model GUI, api and backend with a graph/nodes interface. The fastest local inference engine in the world.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "Comfy-Org"
  },
  {
   "repo": "langchain-ai/langchain",
   "name": "LangChain",
   "desc": "LLM 应用开发框架，组件生态最全",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "做 RAG、Agent、工具调用的主流选择",
   "pm": {
    "pip": "langchain"
   },
   "stars": 151188,
   "forks": 25391,
   "lang": "Python",
   "license": "MIT",
   "home": "https://docs.langchain.com/langchain/",
   "en": "The agent engineering platform.",
   "topics": [
    "agents",
    "ai",
    "ai-agents",
    "anthropic",
    "chatgpt",
    "deepagents"
   ],
   "pushed": "2026-12-25",
   "owner": "langchain-ai"
  },
  {
   "repo": "microsoft/PowerToys",
   "name": "PowerToys",
   "desc": "Windows 官方效率工具箱，窗口管理/批量重命名/取色",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "FancyZones 分屏 + PowerRename 批量改名最实用",
   "pm": {
    "winget": "Microsoft.PowerToys",
    "scoop": "powertoys"
   },
   "stars": 142911,
   "forks": 8794,
   "lang": "C",
   "license": "MIT",
   "home": "",
   "en": "Microsoft PowerToys is a collection of utilities that supercharge productivity and customization on Windows",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "microsoft"
  },
  {
   "repo": "ggml-org/llama.cpp",
   "name": "llama.cpp",
   "desc": "C/C++ 实现的本地推理引擎，几乎所有本地大模型的底座",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "支持 GGUF 量化，CPU 也能跑",
   "pm": {},
   "stars": 140655,
   "forks": 27830,
   "lang": "C++",
   "license": "MIT",
   "home": "",
   "en": "LLM inference in C/C++",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "ggml-org"
  },
  {
   "repo": "excalidraw/excalidraw",
   "name": "Excalidraw",
   "desc": "手绘风在线白板，画架构图和流程图超快",
   "cat": "design",
   "plat": [
    "web",
    "win",
    "mac",
    "linux"
   ],
   "tip": "支持协作与导出 SVG，文档配图首选",
   "pm": {},
   "stars": 138066,
   "forks": 16758,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "",
   "en": "Virtual whiteboard for sketching hand-drawn like diagrams",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "excalidraw"
  },
  {
   "repo": "kubernetes/kubernetes",
   "name": "Kubernetes",
   "desc": "容器编排事实标准",
   "cat": "net",
   "plat": [
    "linux"
   ],
   "tip": "学云原生绕不开，kind/minikube 本地即可练",
   "pm": {},
   "stars": 127852,
   "forks": 44611,
   "lang": "Go",
   "license": "Apache-2.0",
   "home": "",
   "en": "Production-Grade Container Scheduling and Management",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "kubernetes"
  },
  {
   "repo": "electron/electron",
   "name": "Electron",
   "desc": "跨平台桌面应用框架，生态成熟",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "VS Code、Discord 都是它做的",
   "pm": {
    "npm": "electron"
   },
   "stars": 124618,
   "forks": 18013,
   "lang": "C++",
   "license": "MIT",
   "home": "",
   "en": ":electron: Build cross-platform desktop apps with JavaScript, HTML, and CSS",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "electron"
  },
  {
   "repo": "immich-app/immich",
   "name": "Immich",
   "desc": "自托管相册，支持手机自动备份与人脸识别",
   "cat": "media",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "替代 Google Photos，照片完全自己保管",
   "pm": {},
   "stars": 124078,
   "forks": 8088,
   "lang": "TypeScript",
   "license": "AGPL-3.0",
   "home": "",
   "en": "High performance self-hosted photo and video management solution.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "immich-app"
  },
  {
   "repo": "supabase/supabase",
   "name": "Supabase",
   "desc": "开源 Firebase 替代，数据库+鉴权+存储一体",
   "cat": "data",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "几分钟搭出带登录的后端",
   "pm": {},
   "stars": 116371,
   "forks": 14803,
   "lang": "TypeScript",
   "license": "Apache-2.0",
   "home": "",
   "en": "The Postgres development platform. Supabase gives you a dedicated Postgres database to build your web, mobile, and AI applications.",
   "topics": [],
   "pushed": "2026-12-26",
   "owner": "supabase"
  },
  {
   "repo": "openai/whisper",
   "name": "Whisper",
   "desc": "开源语音识别模型，多语言转写与翻译",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "会议录音、字幕生成一键搞定",
   "pm": {
    "pip": "openai-whisper"
   },
   "stars": 115583,
   "forks": 14030,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "Robust Speech Recognition via Large-Scale Weak Supervision",
   "topics": [],
   "pushed": "2026-08-31",
   "owner": "openai"
  },
  {
   "repo": "tauri-apps/tauri",
   "name": "Tauri",
   "desc": "用前端技术做轻量桌面应用，体积小内存省",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "比 Electron 小一个数量级，Rust 写后端逻辑",
   "pm": {},
   "stars": 114135,
   "forks": 4335,
   "lang": "Rust",
   "license": "Apache-2.0",
   "home": "",
   "en": "Build smaller, faster, and more secure desktop and mobile applications with a web frontend.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "tauri-apps"
  },
  {
   "repo": "fatedier/frp",
   "name": "frp",
   "desc": "内网穿透神器，把内网服务暴露到公网",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "自建内网穿透，远程访问家里 NAS / 实验环境",
   "pm": {},
   "stars": 111291,
   "forks": 15393,
   "lang": "Go",
   "license": "Apache-2.0",
   "home": "",
   "en": "A fast reverse proxy to help you expose a local server behind a NAT or firewall to the internet.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "fatedier"
  },
  {
   "repo": "localsend/localsend",
   "name": "LocalSend",
   "desc": "局域网跨平台传文件，无需联网无需账号",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "手机电脑互传文件比微信快得多",
   "pm": {
    "scoop": "localsend",
    "brew": "--cask localsend"
   },
   "stars": 106090,
   "forks": 6241,
   "lang": "Dart",
   "license": "Apache-2.0",
   "home": "",
   "en": "An open-source cross-platform alternative to AirDrop",
   "topics": [],
   "pushed": "2026-12-14",
   "owner": "localsend"
  },
  {
   "repo": "deepseek-ai/DeepSeek-V3",
   "name": "DeepSeek-V3",
   "desc": "深度求索开源 MoE 大模型，性能对标顶级闭源",
   "cat": "ai",
   "plat": [
    "linux"
   ],
   "tip": "配合 Ollama/vLLM 本地部署",
   "pm": {},
   "stars": 105062,
   "forks": 16729,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "",
   "topics": [],
   "pushed": "2025-08-28",
   "owner": "deepseek-ai"
  },
  {
   "repo": "neovim/neovim",
   "name": "Neovim",
   "desc": "可扩展的现代 Vim，Lua 配置 + 丰富插件生态",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "LazyVim 一套配置直接起飞",
   "pm": {
    "scoop": "neovim",
    "brew": "neovim",
    "apt": "neovim"
   },
   "stars": 104489,
   "forks": 7405,
   "lang": "Vim Script",
   "license": "not identifiable by github",
   "home": "https://neovim.io",
   "en": "Vim-fork focused on extensibility and usability",
   "topics": [
    "api",
    "c",
    "lua",
    "neovim",
    "nvim",
    "text-editor"
   ],
   "pushed": "2026-12-24",
   "owner": "neovim"
  },
  {
   "repo": "NationalSecurityAgency/ghidra",
   "name": "Ghidra",
   "desc": "NSA 开源的逆向分析平台，反编译功能强大",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "分析二进制、固件逆向首选",
   "pm": {},
   "stars": 104008,
   "forks": 11984,
   "lang": "Java",
   "license": "Apache-2.0",
   "home": "",
   "en": "Ghidra is a software reverse engineering (SRE) framework",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "NationalSecurityAgency"
  },
  {
   "repo": "microsoft/playwright",
   "name": "Playwright",
   "desc": "跨浏览器自动化测试与抓取，API 现代稳定",
   "cat": "auto",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "自动登录、截图、填表、爬动态页面",
   "pm": {
    "npm": "playwright",
    "pip": "playwright"
   },
   "stars": 103434,
   "forks": 7305,
   "lang": "TypeScript",
   "license": "Apache-2.0",
   "home": "",
   "en": "Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. ",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "microsoft"
  },
  {
   "repo": "Stirling-Tools/Stirling-PDF",
   "name": "Stirling-PDF",
   "desc": "本地运行的 PDF 工具箱，合并拆分压缩 OCR 全都有",
   "cat": "docs",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "Docker 部署后浏览器里处理 PDF，文件不出本机",
   "pm": {},
   "stars": 99856,
   "forks": 8902,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "#1 PDF Application on GitHub that lets you edit PDFs on any device anywhere",
   "topics": [],
   "pushed": "2026-12-26",
   "owner": "Stirling-Tools"
  },
  {
   "repo": "vllm-project/vllm",
   "name": "vLLM",
   "desc": "高吞吐大模型推理服务，显存利用率高",
   "cat": "ai",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "一行命令把模型变成 OpenAI 兼容 API",
   "pm": {
    "pip": "vllm"
   },
   "stars": 99606,
   "forks": 26828,
   "lang": "Python",
   "license": "Apache-2.0",
   "home": "https://vllm.ai",
   "en": "A high-throughput and memory-efficient inference and serving engine for LLMs",
   "topics": [
    "amd",
    "blackwell",
    "cuda",
    "deepseek",
    "deepseek-v3",
    "gpt"
   ],
   "pushed": "2026-12-26",
   "owner": "vllm-project"
  },
  {
   "repo": "zed-industries/zed",
   "name": "Zed",
   "desc": "Rust 编写的高性能编辑器，支持多人协作与 AI",
   "cat": "editor",
   "plat": [
    "mac",
    "linux"
   ],
   "tip": "启动秒开，百万行文件不卡",
   "pm": {
    "brew": "--cask zed"
   },
   "stars": 97625,
   "forks": 12249,
   "lang": "Rust",
   "license": "not identifiable by github",
   "home": "https://zed.dev",
   "en": "Code at the speed of thought – Zed is a high-performance, multiplayer code editor from the creators of Atom and Tree-sitter.",
   "topics": [
    "gpui",
    "rust-lang",
    "text-editor",
    "zed"
   ],
   "pushed": "2026-12-25",
   "owner": "zed-industries"
  },
  {
   "repo": "nvm-sh/nvm",
   "name": "nvm",
   "desc": "Node 版本管理，多版本随时切换",
   "cat": "dev",
   "plat": [
    "mac",
    "linux"
   ],
   "tip": "nvm install 20 && nvm use 20",
   "pm": {},
   "stars": 96639,
   "forks": 10705,
   "lang": "Shell",
   "license": "MIT",
   "home": "",
   "en": "Node Version Manager - POSIX-compliant bash script to manage multiple active node.js versions.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "nvm-sh"
  },
  {
   "repo": "puppeteer/puppeteer",
   "name": "Puppeteer",
   "desc": "Chrome 自动化控制，Node 生态成熟",
   "cat": "auto",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "生成网页 PDF、批量截图很常用",
   "pm": {
    "npm": "puppeteer"
   },
   "stars": 95998,
   "forks": 9587,
   "lang": "TypeScript",
   "license": "Apache-2.0",
   "home": "",
   "en": "JavaScript API for Chrome and Firefox",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "puppeteer"
  },
  {
   "repo": "louislam/uptime-kuma",
   "name": "Uptime Kuma",
   "desc": "颜值极高的自托管服务监控面板",
   "cat": "net",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "支持 HTTP/TCP/Ping/证书到期告警，推送到飞书钉钉",
   "pm": {},
   "stars": 95924,
   "forks": 8988,
   "lang": "JavaScript",
   "license": "MIT",
   "home": "",
   "en": "A fancy self-hosted monitoring tool",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "louislam"
  },
  {
   "repo": "astral-sh/uv",
   "name": "uv",
   "desc": "极速 Python 包与项目管理器，替代 pip/venv",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "uv venv && uv pip install -r req.txt 快到飞起",
   "pm": {
    "scoop": "uv",
    "brew": "uv",
    "pip": "uv"
   },
   "stars": 93782,
   "forks": 3964,
   "lang": "Rust",
   "license": "Apache-2.0",
   "home": "",
   "en": "An extremely fast Python package and project manager, written in Rust.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "astral-sh"
  },
  {
   "repo": "syncthing/syncthing",
   "name": "Syncthing",
   "desc": "点对点实时文件同步，无需服务器",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "多台电脑之间同步笔记与代码目录",
   "pm": {
    "scoop": "syncthing",
    "brew": "syncthing"
   },
   "stars": 92134,
   "forks": 5724,
   "lang": "Go",
   "license": "MPL-2.0",
   "home": "",
   "en": "Open Source Continuous File Synchronization",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "syncthing"
  },
  {
   "repo": "mermaid-js/mermaid",
   "name": "Mermaid",
   "desc": "用代码画流程图、时序图、类图",
   "cat": "design",
   "plat": [
    "web"
   ],
   "tip": "写进 Markdown 自动渲染，GitHub 原生支持",
   "pm": {
    "npm": "mermaid"
   },
   "stars": 91642,
   "forks": 9673,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "",
   "en": "Generation of diagrams like flowcharts or sequence diagrams from text in a similar manner as markdown",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "mermaid-js"
  },
  {
   "repo": "gohugoio/hugo",
   "name": "Hugo",
   "desc": "最快的静态博客生成器，单二进制",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "hugo new site blog 秒建博客，配合 GitHub Pages 免费托管",
   "pm": {
    "scoop": "hugo",
    "brew": "hugo"
   },
   "stars": 91052,
   "forks": 8494,
   "lang": "Go",
   "license": "Apache-2.0",
   "home": "",
   "en": "The world’s fastest framework for building websites.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "gohugoio"
  },
  {
   "repo": "vitejs/vite",
   "name": "Vite",
   "desc": "极快的前端构建工具，开发服务器秒启动",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "npm create vite@latest 一键起项目",
   "pm": {
    "npm": "vite"
   },
   "stars": 85039,
   "forks": 9342,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "",
   "en": "Next generation frontend tooling. It's fast!",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "vitejs"
  },
  {
   "repo": "junegunn/fzf",
   "name": "fzf",
   "desc": "通用模糊搜索器，文件、命令历史、进程都能秒搜",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "Ctrl+R 模糊搜历史命令，Ctrl+T 模糊找文件",
   "pm": {
    "scoop": "fzf",
    "brew": "fzf",
    "apt": "fzf"
   },
   "stars": 85004,
   "forks": 3111,
   "lang": "Go",
   "license": "MIT",
   "home": "https://junegunn.github.io/fzf/",
   "en": ":cherry_blossom: A command-line fuzzy finder",
   "topics": [
    "bash",
    "cli",
    "fish",
    "fzf",
    "go",
    "neovim"
   ],
   "pushed": "2026-12-25",
   "owner": "junegunn"
  },
  {
   "repo": "jesseduffield/lazygit",
   "name": "lazygit",
   "desc": "终端里的 Git 图形界面，交互式暂存与 rebase",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "按 a 全暂存、c 提交，冲突解决可视化",
   "pm": {
    "scoop": "lazygit",
    "brew": "lazygit"
   },
   "stars": 84700,
   "forks": 3256,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "simple terminal UI for git commands",
   "topics": [
    "cli",
    "git",
    "terminal"
   ],
   "pushed": "2026-12-25",
   "owner": "jesseduffield"
  },
  {
   "repo": "swisskyrepo/PayloadsAllTheThings",
   "name": "PayloadsAllTheThings",
   "desc": "渗透测试 payload 与绕过技巧大全",
   "cat": "sec",
   "plat": [
    "web"
   ],
   "tip": "遇到 WAF 绕过、提权思路先查它",
   "pm": {},
   "stars": 83868,
   "forks": 17710,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "A list of useful payloads and bypass for Web Application Security and Pentest/CTF",
   "topics": [],
   "pushed": "2026-12-18",
   "owner": "swisskyrepo"
  },
  {
   "repo": "toeverything/AFFiNE",
   "name": "AFFiNE",
   "desc": "白板 + 文档 + 知识库三合一的工作空间",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "一块画布上同时放文档、思维导图和待办",
   "pm": {},
   "stars": 83315,
   "forks": 6026,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "https://affine.pro",
   "en": "There can be more than Notion and Miro. AFFiNE(pronounced [ə‘fain]) is a next-gen knowledge base that brings planning, sorting and creating all together. Privacy first, open-source, customizable and ready to use. ",
   "topics": [
    "app",
    "crdt",
    "editor",
    "electron",
    "knowledge-base",
    "markdown"
   ],
   "pushed": "2026-12-25",
   "owner": "toeverything"
  },
  {
   "repo": "ventoy/Ventoy",
   "name": "Ventoy",
   "desc": "免格式化制作多系统启动盘，镜像直接拖进去",
   "cat": "files",
   "plat": [
    "win",
    "linux"
   ],
   "tip": "一个 U 盘装多个系统镜像，运维装机神器",
   "pm": {},
   "stars": 82389,
   "forks": 5183,
   "lang": "C",
   "license": "GPL-3.0",
   "home": "",
   "en": "A new bootable USB solution.",
   "topics": [],
   "pushed": "2026-12-07",
   "owner": "ventoy"
  },
  {
   "repo": "netdata/netdata",
   "name": "Netdata",
   "desc": "实时性能监控，装完即看，秒级刷新",
   "cat": "net",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "一行命令装好，CPU/内存/网卡/磁盘全可视",
   "pm": {},
   "stars": 82030,
   "forks": 6793,
   "lang": "Go",
   "license": "GPL-3.0",
   "home": "",
   "en": "Full-stack observability · Metrics · Logs · Traces · Flows · Topology · Infrastructure · APM · NPM · DBM · RUM · Synthetics · Cloud · AI SRE · OpenTelemetry · SNMP · NetFlow/IPFIX/sFlow · IPMI · Redfish · 2000+ integrations",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "netdata"
  },
  {
   "repo": "obsproject/obs-studio",
   "name": "OBS Studio",
   "desc": "录屏与直播推流，支持多场景与插件",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "做教程录屏、推流直播的标准工具",
   "pm": {
    "scoop": "obs-studio",
    "brew": "--cask obs"
   },
   "stars": 81677,
   "forks": 11724,
   "lang": "C",
   "license": "GPL-2.0",
   "home": "",
   "en": "OBS Studio - Free and open source software for live streaming and screen recording",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "obsproject"
  },
  {
   "repo": "AppFlowy-IO/AppFlowy",
   "name": "AppFlowy",
   "desc": "Notion 的开源替代，数据完全自己掌控",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "自托管后多端同步，适合团队",
   "pm": {},
   "stars": 80906,
   "forks": 6532,
   "lang": "Dart",
   "license": "AGPL-3.0",
   "home": "https://appflowy.com",
   "en": "Bring projects, wikis, and teams together with AI. AppFlowy is the AI collaborative workspace where you achieve more without losing control of your data. The leading open source Notion alternative.",
   "topics": [
    "blog",
    "confluence-alternative",
    "content-management",
    "content-services",
    "documentation",
    "flutter"
   ],
   "pushed": "2026-12-23",
   "owner": "AppFlowy-IO"
  },
  {
   "repo": "caddyserver/caddy",
   "name": "Caddy",
   "desc": "自动申请 HTTPS 证书的 Web 服务器",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "两行配置反代 + 自动续签证书",
   "pm": {
    "scoop": "caddy",
    "brew": "caddy"
   },
   "stars": 80461,
   "forks": 5472,
   "lang": "Go",
   "license": "Apache-2.0",
   "home": "",
   "en": "Fast and extensible multi-platform HTTP/1-2-3 web server with automatic HTTPS",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "caddyserver"
  },
  {
   "repo": "grafana/grafana",
   "name": "Grafana",
   "desc": "数据可视化仪表盘，支持上百种数据源",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker",
    "web"
   ],
   "tip": "网络流量、服务器指标都能做成大盘",
   "pm": {},
   "stars": 78578,
   "forks": 15123,
   "lang": "Go",
   "license": "AGPL-3.0",
   "home": "",
   "en": "The open and composable observability and data visualization platform. Visualize metrics, logs, and traces from multiple sources like Prometheus, Loki, Elasticsearch, InfluxDB, Postgres and many more. ",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "grafana"
  },
  {
   "repo": "tesseract-ocr/tesseract",
   "name": "Tesseract",
   "desc": "开源 OCR 引擎，支持上百种语言",
   "cat": "docs",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "配合扫描件做文字识别，可脚本批量处理",
   "pm": {
    "scoop": "tesseract",
    "brew": "tesseract",
    "apt": "tesseract-ocr"
   },
   "stars": 78100,
   "forks": 10973,
   "lang": "C++",
   "license": "Apache-2.0",
   "home": "",
   "en": "Tesseract Open Source OCR Engine (main repository)",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "tesseract-ocr"
  },
  {
   "repo": "ocornut/imgui",
   "name": "Dear ImGui",
   "desc": "即时模式 GUI 库，做工具软件界面极快",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "写调试工具、性能面板的利器",
   "pm": {},
   "stars": 77625,
   "forks": 12085,
   "lang": "C++",
   "license": "MIT",
   "home": "",
   "en": "Dear ImGui: Bloat-free Graphical User interface for C++ with minimal dependencies",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "ocornut"
  },
  {
   "repo": "apache/superset",
   "name": "Superset",
   "desc": "数据探索与可视化平台，图表种类丰富",
   "cat": "data",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "适合做数据团队的分析门户",
   "pm": {},
   "stars": 76128,
   "forks": 18764,
   "lang": "Python",
   "license": "Apache-2.0",
   "home": "",
   "en": "Apache Superset is a Data Visualization and Data Exploration Platform",
   "topics": [],
   "pushed": "2026-12-26",
   "owner": "apache"
  },
  {
   "repo": "Eugeny/tabby",
   "name": "Tabby",
   "desc": "现代化终端，支持 SSH、串口、SFTP 的全能客户端",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "Windows 上替代 Xshell / MobaXterm",
   "pm": {
    "scoop": "tabby",
    "brew": "--cask tabby"
   },
   "stars": 75966,
   "forks": 4402,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "https://tabby.sh",
   "en": "A terminal for a more modern age",
   "topics": [
    "serial",
    "ssh-client",
    "telnet-client",
    "terminal",
    "terminal-emulators"
   ],
   "pushed": "2026-12-23",
   "owner": "Eugeny"
  },
  {
   "repo": "danielmiessler/SecLists",
   "name": "SecLists",
   "desc": "字典、用户名、密码表、Web 路径合集",
   "cat": "sec",
   "plat": [
    "web"
   ],
   "tip": "渗透必备字典库",
   "pm": {},
   "stars": 75529,
   "forks": 25204,
   "lang": "PHP",
   "license": "MIT",
   "home": "",
   "en": "SecLists is the security tester's companion. It's a collection of multiple types of lists used during security assessments, collected in one place. List types include usernames, passwords, URLs, sensitive data patterns, fuzzing payloads, web shells, and many more.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "danielmiessler"
  },
  {
   "repo": "strapi/strapi",
   "name": "Strapi",
   "desc": "无头 CMS，内容管理与 API 输出",
   "cat": "data",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "做官网、小程序内容后台",
   "pm": {
    "npm": "create-strapi-app"
   },
   "stars": 73654,
   "forks": 9980,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "🚀 Strapi is the leading open-source headless CMS. It’s 100% JavaScript/TypeScript, fully customizable, and developer-first.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "strapi"
  },
  {
   "repo": "dani-garcia/vaultwarden",
   "name": "Vaultwarden",
   "desc": "轻量自托管的 Bitwarden 服务端",
   "cat": "browser",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "树莓派都能跑，家庭密码库自建",
   "pm": {},
   "stars": 73257,
   "forks": 3689,
   "lang": "Rust",
   "license": "AGPL-3.0",
   "home": "",
   "en": "Unofficial Bitwarden compatible server written in Rust, formerly known as bitwarden_rs",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "dani-garcia"
  },
  {
   "repo": "ansible/ansible",
   "name": "Ansible",
   "desc": "无 Agent 的批量运维自动化，YAML 写剧本",
   "cat": "net",
   "plat": [
    "linux",
    "mac"
   ],
   "tip": "批量下发配置到几十台设备/服务器",
   "pm": {
    "pip": "ansible"
   },
   "stars": 72066,
   "forks": 24329,
   "lang": "Python",
   "license": "GPL-3.0",
   "home": "",
   "en": "Ansible is a radically simple IT automation platform that makes your applications and systems easier to deploy and maintain. Automate everything from code deployment to network configuration to cloud management, in a language that approaches plain English, using SSH, with no agents to install on remote systems. https://docs.ansible.com.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "ansible"
  },
  {
   "repo": "BurntSushi/ripgrep",
   "name": "ripgrep",
   "desc": "极速代码搜索，grep 的现代替代，自动忽略 .gitignore",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "rg -n 'pattern' 递归搜索，比 grep 快一个量级",
   "pm": {
    "scoop": "ripgrep",
    "brew": "ripgrep",
    "apt": "ripgrep"
   },
   "stars": 71243,
   "forks": 3122,
   "lang": "Rust",
   "license": "Unlicense",
   "home": "",
   "en": "ripgrep recursively searches directories for a regex pattern while respecting your gitignore",
   "topics": [
    "cli",
    "command-line",
    "command-line-tool",
    "gitignore",
    "grep",
    "recursively-search"
   ],
   "pushed": "2026-12-23",
   "owner": "BurntSushi"
  },
  {
   "repo": "gorhill/uBlock",
   "name": "uBlock Origin",
   "desc": "最强的广告与追踪拦截插件",
   "cat": "browser",
   "plat": [
    "web"
   ],
   "tip": "占用极低，自定义规则过滤",
   "pm": {},
   "stars": 70508,
   "forks": 4506,
   "lang": "JavaScript",
   "license": "GPL-3.0",
   "home": "",
   "en": "uBlock Origin - An efficient blocker for Chromium and Firefox. Fast and lean.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "gorhill"
  },
  {
   "repo": "prometheus/prometheus",
   "name": "Prometheus",
   "desc": "时序监控与告警的事实标准",
   "cat": "net",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "配合 Grafana + Alertmanager 是运维标配",
   "pm": {},
   "stars": 68441,
   "forks": 11190,
   "lang": "Go",
   "license": "Apache-2.0",
   "home": "",
   "en": "The Prometheus monitoring system and time series database.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "prometheus"
  },
  {
   "repo": "meta/docusaurus",
   "name": "Docusaurus",
   "desc": "React 文档站框架，插件与搜索完善",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "开源项目文档、版本管理都支持",
   "pm": {
    "npm": "create-docusaurus"
   },
   "stars": 67001,
   "forks": 10161,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "",
   "en": "Easy to maintain open source documentation websites.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "meta"
  },
  {
   "repo": "alacritty/alacritty",
   "name": "Alacritty",
   "desc": "以速度著称的 GPU 终端模拟器",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "配置极简，配合 tmux 使用",
   "pm": {
    "scoop": "alacritty",
    "brew": "--cask alacritty"
   },
   "stars": 66655,
   "forks": 3763,
   "lang": "Rust",
   "license": "Apache-2.0",
   "home": "https://alacritty.org",
   "en": "A cross-platform, OpenGL terminal emulator.",
   "topics": [
    "bsd",
    "gpu",
    "linux",
    "macos",
    "opengl",
    "rust"
   ],
   "pushed": "2026-12-20",
   "owner": "alacritty"
  },
  {
   "repo": "traefik/traefik",
   "name": "Traefik",
   "desc": "云原生反向代理，自动发现 Docker 服务",
   "cat": "net",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "加几个 label 就自动配置路由和证书",
   "pm": {},
   "stars": 66167,
   "forks": 6419,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "The Cloud Native Application Proxy",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "traefik"
  },
  {
   "repo": "scrapy/scrapy",
   "name": "Scrapy",
   "desc": "Python 爬虫框架，适合大规模结构化抓取",
   "cat": "auto",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "内置去重、并发、管道导出",
   "pm": {
    "pip": "scrapy"
   },
   "stars": 66027,
   "forks": 12240,
   "lang": "Python",
   "license": "BSD-3-Clause",
   "home": "",
   "en": "Scrapy, a fast high-level web crawling & scraping framework for Python.",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "scrapy"
  },
  {
   "repo": "nocodb/nocodb",
   "name": "NocoDB",
   "desc": "把表格变成数据库应用，Airtable 开源替代",
   "cat": "data",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "运营同学也能自己搭业务系统",
   "pm": {},
   "stars": 65833,
   "forks": 5185,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "🔥 🔥 🔥 A Free & Self-hostable Airtable Alternative",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "nocodb"
  },
  {
   "repo": "bilibili/GPT-SoVITS",
   "name": "GPT-SoVITS",
   "desc": "少样本语音克隆与 TTS，中文效果出色",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "几分钟素材即可克隆音色做配音",
   "pm": {},
   "stars": 65467,
   "forks": 6934,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "1 min voice data can also be used to train a good TTS model! (few shot voice cloning)",
   "topics": [],
   "pushed": "2026-11-11",
   "owner": "bilibili"
  },
  {
   "repo": "marktext/marktext",
   "name": "MarkText",
   "desc": "实时预览的极简 Markdown 编辑器",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "写 README / 博客草稿很舒服",
   "pm": {
    "scoop": "marktext",
    "brew": "--cask marktext"
   },
   "stars": 65302,
   "forks": 4862,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "https://www.marktext.me",
   "en": "📝A simple and elegant markdown editor, available for Linux, macOS and Windows.",
   "topics": [
    "editor",
    "electron",
    "focus-mode",
    "latex",
    "linux",
    "mac"
   ],
   "pushed": "2026-12-16",
   "owner": "marktext"
  },
  {
   "repo": "tldr-pages/tldr",
   "name": "tldr",
   "desc": "命令速查手册，用例子代替冗长 man 文档",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "tldr tar 一秒看懂常用参数",
   "pm": {
    "scoop": "tldr",
    "brew": "tldr",
    "npm": "tldr"
   },
   "stars": 64523,
   "forks": 5693,
   "lang": "Markdown",
   "license": "not identifiable by github",
   "home": "https://tldr.sh",
   "en": "Collaborative cheatsheets for console commands 📚.",
   "topics": [
    "android",
    "bsd",
    "cheatsheet",
    "cheatsheets",
    "cli",
    "command-line"
   ],
   "pushed": "2026-12-25",
   "owner": "tldr-pages"
  },
  {
   "repo": "penpot/penpot",
   "name": "Penpot",
   "desc": "开源 UI 设计与原型协作工具",
   "cat": "design",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "设计稿直接导出代码可用属性",
   "pm": {},
   "stars": 63767,
   "forks": 4594,
   "lang": "Clojure",
   "license": "MPL-2.0",
   "home": "",
   "en": "Penpot: The open-source design platform for Product teams that need scalable collaboration.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "penpot"
  },
  {
   "repo": "rclone/rclone",
   "name": "rclone",
   "desc": "同步 70+ 种网盘与对象存储的命令行工具",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "rclone mount 把网盘挂成本地磁盘",
   "pm": {
    "scoop": "rclone",
    "brew": "rclone"
   },
   "stars": 61953,
   "forks": 5942,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "\"rsync for cloud storage\" - Google Drive, S3, Dropbox, Backblaze B2, One Drive, Swift, Hubic, Wasabi, Google Cloud Storage, Azure Blob, Azure Files, Yandex Files",
   "topics": [],
   "pushed": "2026-12-21",
   "owner": "rclone"
  },
  {
   "repo": "sharkdp/bat",
   "name": "bat",
   "desc": "带语法高亮、行号、Git 变更标记的 cat",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "bat --paging=never file 替代 cat",
   "pm": {
    "scoop": "bat",
    "brew": "bat",
    "apt": "bat"
   },
   "stars": 61871,
   "forks": 1993,
   "lang": "Rust",
   "license": "Apache-2.0",
   "home": "",
   "en": "A cat(1) clone with wings.",
   "topics": [
    "cli",
    "command-line",
    "git",
    "hacktoberfest",
    "rust",
    "syntax-highlighting"
   ],
   "pushed": "2026-12-23",
   "owner": "sharkdp"
  },
  {
   "repo": "pocketbase/pocketbase",
   "name": "PocketBase",
   "desc": "单个可执行文件的后端：数据库+鉴权+实时订阅",
   "cat": "data",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "小项目后端一把梭，部署极简",
   "pm": {},
   "stars": 61606,
   "forks": 3780,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "Open Source realtime backend in 1 file",
   "topics": [],
   "pushed": "2026-10-26",
   "owner": "pocketbase"
  },
  {
   "repo": "starship/starship",
   "name": "Starship",
   "desc": "跨 shell 的高颜值提示符，显示 Git/语言版本信息",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "一条命令美化 PowerShell / zsh / bash",
   "pm": {
    "scoop": "starship",
    "brew": "starship"
   },
   "stars": 61409,
   "forks": 2826,
   "lang": "Rust",
   "license": "ISC",
   "home": "https://starship.rs",
   "en": "☄🌌️  The minimal, blazing-fast, and infinitely customizable prompt for any shell!",
   "topics": [
    "bash",
    "fish",
    "fish-prompt",
    "fish-theme",
    "oh-my-zsh",
    "powershell"
   ],
   "pushed": "2026-12-26",
   "owner": "starship"
  },
  {
   "repo": "minio/minio",
   "name": "MinIO",
   "desc": "兼容 S3 的高性能对象存储",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "自建图床/备份存储后端",
   "pm": {},
   "stars": 61272,
   "forks": 8462,
   "lang": "Go",
   "license": "AGPL-3.0",
   "home": "",
   "en": "MinIO is a high-performance, S3 compatible object store, open sourced under GNU AGPLv3 license.",
   "topics": [],
   "pushed": "2026-04-24",
   "owner": "minio"
  },
  {
   "repo": "jellyfin/jellyfin",
   "name": "Jellyfin",
   "desc": "完全免费的私有媒体库，自带刮削与转码",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "Docker 部署后手机电视都能看片",
   "pm": {},
   "stars": 60889,
   "forks": 6046,
   "lang": "C#",
   "license": "GPL-2.0",
   "home": "",
   "en": "The Free Software Media System - Server Backend & API",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "jellyfin"
  },
  {
   "repo": "ggml-org/whisper.cpp",
   "name": "whisper.cpp",
   "desc": "纯 C/C++ 的 Whisper 推理，无需 Python 环境",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "树莓派、工控机也能跑语音识别",
   "pm": {},
   "stars": 56450,
   "forks": 6452,
   "lang": "C++",
   "license": "MIT",
   "home": "",
   "en": "Port of OpenAI's Whisper model in C/C++",
   "topics": [],
   "pushed": "2026-12-11",
   "owner": "ggml-org"
  },
  {
   "repo": "FlowiseAI/Flowise",
   "name": "Flowise",
   "desc": "拖拽式搭建 LLM 流程，低代码做 AI 应用",
   "cat": "ai",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "可视化调试 Prompt 与检索链",
   "pm": {
    "npm": "flowise"
   },
   "stars": 55623,
   "forks": 25064,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "https://flowiseai.com",
   "en": "Build AI Agents, Visually",
   "topics": [
    "agentic-ai",
    "agentic-workflow",
    "agents",
    "artificial-intelligence",
    "chatbot",
    "chatgpt"
   ],
   "pushed": "2026-08-13",
   "owner": "FlowiseAI"
  },
  {
   "repo": "dbeaver/dbeaver",
   "name": "DBeaver",
   "desc": "通用数据库客户端，几乎支持所有数据库",
   "cat": "data",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "写 SQL、看表结构、导数据一站完成",
   "pm": {
    "scoop": "dbeaver",
    "brew": "--cask dbeaver-community"
   },
   "stars": 52815,
   "forks": 4530,
   "lang": "Java",
   "license": "Apache-2.0",
   "home": "",
   "en": "Free universal database tool and SQL client",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "dbeaver"
  },
  {
   "repo": "astral-sh/ruff",
   "name": "Ruff",
   "desc": "Rust 写的 Python 格式化与静态检查",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "ruff format . && ruff check --fix 一条命令规范代码",
   "pm": {
    "scoop": "ruff",
    "brew": "ruff",
    "pip": "ruff"
   },
   "stars": 52164,
   "forks": 2866,
   "lang": "Rust",
   "license": "MIT",
   "home": "",
   "en": "An extremely fast Python linter and code formatter, written in Rust.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "astral-sh"
  },
  {
   "repo": "tldraw/tldraw",
   "name": "tldraw",
   "desc": "无限画布白板，交互手感好",
   "cat": "design",
   "plat": [
    "web"
   ],
   "tip": "快速草图、思路整理",
   "pm": {},
   "stars": 51957,
   "forks": 3649,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "Build infinite canvas apps in React with the tldraw SDK. World's best, top-most agent recommended #1 five star SDK.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "tldraw"
  },
  {
   "repo": "nlohmann/json",
   "name": "nlohmann/json",
   "desc": "C++ JSON 库，接口直观易上手",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "json j = json::parse(str) 一行解析",
   "pm": {},
   "stars": 51167,
   "forks": 7642,
   "lang": "C++",
   "license": "MIT",
   "home": "",
   "en": "JSON for Modern C++",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "nlohmann"
  },
  {
   "repo": "metabase/metabase",
   "name": "Metabase",
   "desc": "拖拽式 BI 报表，非技术也能查数据",
   "cat": "data",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "连上数据库几分钟出看板",
   "pm": {},
   "stars": 51121,
   "forks": 7178,
   "lang": "Clojure",
   "license": "not identifiable by github",
   "home": "",
   "en": "The easy-to-use open source Business Intelligence and Embedded Analytics tool that lets everyone work with data :bar_chart:",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "metabase"
  },
  {
   "repo": "tmux/tmux",
   "name": "tmux",
   "desc": "终端复用器，一个窗口里跑多个会话，断线不丢任务",
   "cat": "terminal",
   "plat": [
    "mac",
    "linux"
   ],
   "tip": "tmux new -s work / Ctrl+B D 挂起，tmux a 恢复",
   "pm": {
    "brew": "tmux",
    "apt": "tmux"
   },
   "stars": 50989,
   "forks": 3127,
   "lang": "C",
   "license": "ISC",
   "home": "",
   "en": "tmux source code",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "tmux"
  },
  {
   "repo": "pandas-dev/pandas",
   "name": "pandas",
   "desc": "数据分析基础库，表格处理必备",
   "cat": "auto",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "read_excel / groupby 处理台账数据",
   "pm": {
    "pip": "pandas"
   },
   "stars": 50929,
   "forks": 20904,
   "lang": "Python",
   "license": "BSD-3-Clause",
   "home": "",
   "en": "Flexible and powerful data analysis / manipulation library for Python, providing labeled data structures similar to R data.frame objects, statistical functions, and much more",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "pandas-dev"
  },
  {
   "repo": "huginn/huginn",
   "name": "Huginn",
   "desc": "自托管的 IFTTT，监控网页变化并触发动作",
   "cat": "auto",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "盯价格、盯更新、自动通知",
   "pm": {},
   "stars": 50908,
   "forks": 4402,
   "lang": "Ruby",
   "license": "MIT",
   "home": "",
   "en": "Create agents that monitor and act on your behalf.  Your agents are standing by!",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "huginn"
  },
  {
   "repo": "hashicorp/terraform",
   "name": "Terraform",
   "desc": "基础设施即代码，声明式管理云资源",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "一条 plan 预览变更，避免手改出错",
   "pm": {
    "scoop": "terraform",
    "brew": "terraform"
   },
   "stars": 50609,
   "forks": 10603,
   "lang": "Go",
   "license": "not identifiable by github",
   "home": "",
   "en": "Terraform enables you to safely and predictably create, change, and improve infrastructure. It is a source-available tool that codifies APIs into declarative configuration files that can be shared amongst team members, treated as code, edited, reviewed, and versioned.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "hashicorp"
  },
  {
   "repo": "AlistGo/alist",
   "name": "AList",
   "desc": "把各类网盘挂载成统一目录，支持 WebDAV",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "一个入口访问所有网盘，配合 rclone 很强",
   "pm": {},
   "stars": 50578,
   "forks": 7851,
   "lang": "Go",
   "license": "AGPL-3.0",
   "home": "",
   "en": "🗂️A file list/WebDAV program that supports multiple storages, powered by Gin and Solidjs. / 一个支持多存储的文件列表/WebDAV程序，使用 Gin 和 Solidjs。",
   "topics": [],
   "pushed": "2026-12-20",
   "owner": "AlistGo"
  },
  {
   "repo": "paperless-ngx/paperless-ngx",
   "name": "Paperless-ngx",
   "desc": "扫描件 OCR 与文档归档，自动分类打标签",
   "cat": "docs",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "把纸质资料扫描后变成可搜索的文档库",
   "pm": {},
   "stars": 49726,
   "forks": 3593,
   "lang": "Python",
   "license": "GPL-3.0",
   "home": "",
   "en": "A community-supported open-source document management system: scan, index and archive all your documents",
   "topics": [],
   "pushed": "2026-12-26",
   "owner": "paperless-ngx"
  },
  {
   "repo": "nvm-windows/nvm",
   "name": "nvm-windows",
   "desc": "Windows 上的 Node 版本管理",
   "cat": "dev",
   "plat": [
    "win"
   ],
   "tip": "和 nvm 命令一致，管理多项目 Node 版本",
   "pm": {
    "scoop": "nvm-windows"
   },
   "stars": 48365,
   "forks": 3906,
   "lang": "Inno Setup",
   "license": "MIT",
   "home": "",
   "en": "The Node.js version manager for Windows.",
   "topics": [],
   "pushed": "2026-12-21",
   "owner": "nvm-windows"
  },
  {
   "repo": "apache/airflow",
   "name": "Airflow",
   "desc": "数据管道调度平台，DAG 管理定时任务",
   "cat": "auto",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "复杂 ETL 任务编排的标准方案",
   "pm": {
    "pip": "apache-airflow"
   },
   "stars": 48073,
   "forks": 18757,
   "lang": "Python",
   "license": "Apache-2.0",
   "home": "",
   "en": "Apache Airflow - A platform to programmatically author, schedule, and monitor workflows",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "apache"
  },
  {
   "repo": "mitmproxy/mitmproxy",
   "name": "mitmproxy",
   "desc": "可编程的抓包调试代理，Python 脚本处理流量",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "改包重放、模拟弱网、做接口自动化",
   "pm": {
    "pip": "mitmproxy"
   },
   "stars": 48071,
   "forks": 5215,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "An interactive TLS-capable intercepting HTTP proxy for penetration testers and software developers.",
   "topics": [],
   "pushed": "2026-12-18",
   "owner": "mitmproxy"
  },
  {
   "repo": "siyuan-note/siyuan",
   "name": "思源笔记",
   "desc": "国产块级双链笔记，支持 Docker 自托管",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "块级引用 + 本地数据目录，隐私党首选",
   "pm": {},
   "stars": 47840,
   "forks": 3182,
   "lang": "TypeScript",
   "license": "AGPL-3.0",
   "home": "https://b3log.org/siyuan",
   "en": "An open-source, privacy-first, self-hosted knowledge workspace where humans and AI agents work together 开源、隐私优先、自托管的知识工作空间，让人与智能体在此协作",
   "topics": [
    "ai-agent",
    "knowledge-base",
    "local-first",
    "markdown",
    "mcp",
    "mindmap"
   ],
   "pushed": "2026-12-26",
   "owner": "siyuan-note"
  },
  {
   "repo": "cli/cli",
   "name": "GitHub CLI",
   "desc": "在终端里管理 PR、Issue、Actions，gh 一条命令搞定",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "gh pr create / gh run watch 让你不离开终端完成协作",
   "pm": {
    "winget": "GitHub.cli",
    "scoop": "gh",
    "brew": "gh"
   },
   "stars": 47796,
   "forks": 9488,
   "lang": "Go",
   "license": "MIT",
   "home": "https://cli.github.com",
   "en": "GitHub’s official command line tool",
   "topics": [
    "cli",
    "git",
    "github-api-v4",
    "golang"
   ],
   "pushed": "2026-12-25",
   "owner": "cli"
  },
  {
   "repo": "oobabooga/textgen",
   "name": "text-generation-webui",
   "desc": "本地大模型网页前端，支持多种加载方式",
   "cat": "ai",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "可挂载 GGUF / transformers / ExLlama",
   "pm": {},
   "stars": 47771,
   "forks": 5985,
   "lang": "Python",
   "license": "AGPL-3.0",
   "home": "",
   "en": "Open-source desktop app for local LLMs. Text, vision, tool-calling, OpenAI/Anthropic-compatible API. 100% private.",
   "topics": [],
   "pushed": "2026-08-17",
   "owner": "oobabooga"
  },
  {
   "repo": "prisma/orm",
   "name": "Prisma",
   "desc": "类型安全的 ORM，Node/TS 开发体验好",
   "cat": "data",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "schema 定义即生成类型和迁移",
   "pm": {
    "npm": "prisma"
   },
   "stars": 47755,
   "forks": 2619,
   "lang": "TypeScript",
   "license": "Apache-2.0",
   "home": "",
   "en": "The Prisma ORM: write your application in TypeScript with human-readable queries instead of SQL. Host your database on Prisma Postgres and your app on Prisma Compute.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "prisma"
  },
  {
   "repo": "mifi/lossless-cut",
   "name": "LosslessCut",
   "desc": "无损剪切合并视频，不重新编码秒完成",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "剪掉片头片尾、合并片段的最快方式",
   "pm": {
    "scoop": "lossless-cut",
    "brew": "--cask lossless-cut"
   },
   "stars": 47575,
   "forks": 2479,
   "lang": "TypeScript",
   "license": "GPL-2.0",
   "home": "",
   "en": "The swiss army knife of lossless video/audio editing",
   "topics": [],
   "pushed": "2026-12-16",
   "owner": "mifi"
  },
  {
   "repo": "files-community/Files",
   "name": "Files",
   "desc": "现代化 Windows 资源管理器替代品",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "多标签、面包屑、云盘集成",
   "pm": {
    "scoop": "files",
    "winget": "FilesCommunity.Files"
   },
   "stars": 47532,
   "forks": 3109,
   "lang": "C#",
   "license": "MIT",
   "home": "",
   "en": "A modern file manager that helps users organize their files and folders.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "files-community"
  },
  {
   "repo": "helix-editor/helix",
   "name": "Helix",
   "desc": "开箱即用的模态编辑器，内置 LSP 与多选区",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "不用装插件就能获得 IDE 般体验",
   "pm": {
    "scoop": "helix",
    "brew": "helix"
   },
   "stars": 47430,
   "forks": 4030,
   "lang": "Rust",
   "license": "MPL-2.0",
   "home": "https://helix-editor.com",
   "en": "A post-modern modal text editor.",
   "topics": [
    "kakoune",
    "rust",
    "text-editor",
    "vim"
   ],
   "pushed": "2026-11-30",
   "owner": "helix-editor"
  },
  {
   "repo": "jgm/pandoc",
   "name": "Pandoc",
   "desc": "万能文档格式转换，Markdown/Word/LaTeX/HTML 互转",
   "cat": "docs",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "pandoc a.md -o b.docx 写完直接出文档",
   "pm": {
    "scoop": "pandoc",
    "brew": "pandoc",
    "apt": "pandoc"
   },
   "stars": 47383,
   "forks": 4086,
   "lang": "Haskell",
   "license": "GPL-2.0",
   "home": "",
   "en": "Universal markup converter",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "jgm"
  },
  {
   "repo": "zen-browser/desktop",
   "name": "Zen Browser",
   "desc": "垂直标签 + 工作区的隐私浏览器，基于 Firefox",
   "cat": "browser",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "标签多也不乱，界面干净",
   "pm": {},
   "stars": 46600,
   "forks": 2151,
   "lang": "C++",
   "license": "MPL-2.0",
   "home": "",
   "en": "Welcome to a calmer internet",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "zen-browser"
  },
  {
   "repo": "logseq/logseq",
   "name": "Logseq",
   "desc": "本地优先的大纲式双链笔记，适合知识沉淀",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "用 [[双链]] 和 TODO 状态管理任务与知识",
   "pm": {},
   "stars": 46069,
   "forks": 2934,
   "lang": "Clojure",
   "license": "AGPL-3.0",
   "home": "https://logseq.com",
   "en": "A privacy-first, open-source platform for knowledge management and collaboration. Download link:  http://github.com/logseq/logseq/releases. roadmap: https://logseq.io/p/NX4mc_ggEV",
   "topics": [
    "clojure",
    "git",
    "graph",
    "knowledge-base",
    "knowledge-graph",
    "local-first"
   ],
   "pushed": "2026-12-26",
   "owner": "logseq"
  },
  {
   "repo": "sharkdp/fd",
   "name": "fd",
   "desc": "更人性化的 find 替代，语法直观速度快",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "fd -e py 找所有 .py 文件",
   "pm": {
    "scoop": "fd",
    "brew": "fd",
    "apt": "fd-find"
   },
   "stars": 45592,
   "forks": 1329,
   "lang": "Rust",
   "license": "Apache-2.0",
   "home": "",
   "en": "A simple, fast and user-friendly alternative to 'find'",
   "topics": [
    "cli",
    "command-line",
    "filesystem",
    "hacktoberfest",
    "regex",
    "rust"
   ],
   "pushed": "2026-12-24",
   "owner": "sharkdp"
  },
  {
   "repo": "pyenv/pyenv",
   "name": "pyenv",
   "desc": "Python 版本管理，多版本共存",
   "cat": "dev",
   "plat": [
    "mac",
    "linux"
   ],
   "tip": "pyenv install 3.12 && pyenv local 3.12",
   "pm": {
    "brew": "pyenv"
   },
   "stars": 45199,
   "forks": 3305,
   "lang": "Shell",
   "license": "MIT",
   "home": "",
   "en": "Simple Python version management",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "pyenv"
  },
  {
   "repo": "aria2/aria2",
   "name": "aria2",
   "desc": "多线程命令行下载器，支持 BT/磁力/断点续传",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "aria2c -x16 -s16 url 拉满带宽",
   "pm": {
    "scoop": "aria2",
    "brew": "aria2"
   },
   "stars": 43895,
   "forks": 3965,
   "lang": "C++",
   "license": "GPL-2.0",
   "home": "",
   "en": "aria2 is a lightweight multi-protocol & multi-source, cross platform download utility operated in command-line. It supports HTTP/HTTPS, FTP, SFTP, BitTorrent and Metalink.",
   "topics": [],
   "pushed": "2026-06-25",
   "owner": "aria2"
  },
  {
   "repo": "curl/curl",
   "name": "curl",
   "desc": "命令行请求工具，调试 API 的第一选择",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "curl -v -X POST -d '{}' url 排查接口问题",
   "pm": {
    "scoop": "curl",
    "brew": "curl",
    "apt": "curl"
   },
   "stars": 43885,
   "forks": 7592,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "https://curl.se/",
   "en": "A command line tool and library for transferring data with URL syntax, supporting DICT, FILE, FTP, FTPS, GOPHER, GOPHERS, HTTP, HTTPS, IMAP, IMAPS, LDAP, LDAPS, MQTT, MQTTS, POP3, POP3S, RTSP, RTSPS, SCP, SFTP, SMTP, SMTPS, TELNET, TFTP, WS and WSS. libcurl offers a myriad of powerful features",
   "topics": [
    "c",
    "client",
    "curl",
    "ftp",
    "gopher",
    "http"
   ],
   "pushed": "2026-12-25",
   "owner": "curl"
  },
  {
   "repo": "qbittorrent/qBittorrent",
   "name": "qBittorrent",
   "desc": "无广告的 BT 客户端，支持 Web 远程管理",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "开启 WebUI 挂机下载，替代迅雷",
   "pm": {
    "scoop": "qbittorrent",
    "brew": "--cask qbittorrent"
   },
   "stars": 43030,
   "forks": 5104,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "qBittorrent BitTorrent client",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "qbittorrent"
  },
  {
   "repo": "ShareX/ShareX",
   "name": "ShareX",
   "desc": "截图、录屏、标注、OCR、上传一条龙",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "自定义快捷键 + 自动上传图床，写文档效率翻倍",
   "pm": {
    "scoop": "sharex",
    "winget": "ShareX.ShareX"
   },
   "stars": 42665,
   "forks": 4195,
   "lang": "C#",
   "license": "GPL-3.0",
   "home": "",
   "en": "ShareX is a free and open-source application that enables users to capture or record any area of their screen with a single keystroke. It also supports uploading images, text, and various file types to a wide range of destinations.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "ShareX"
  },
  {
   "repo": "outline/outline",
   "name": "Outline",
   "desc": "团队知识库，编辑器体验好、权限细",
   "cat": "docs",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "自托管替代 Notion 文档",
   "pm": {},
   "stars": 41679,
   "forks": 3742,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "The fastest knowledge base for growing teams. Beautiful, realtime collaborative, feature packed, and markdown compatible.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "outline"
  },
  {
   "repo": "tailscale/tailscale",
   "name": "Tailscale",
   "desc": "零配置 WireGuard 组网，随时随地访问内网设备",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "比 frp 更省心，异地组网首选",
   "pm": {
    "scoop": "tailscale",
    "brew": "tailscale"
   },
   "stars": 41638,
   "forks": 3748,
   "lang": "Go",
   "license": "BSD-3-Clause",
   "home": "",
   "en": "The easiest, most secure way to use WireGuard and 2FA.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "tailscale"
  },
  {
   "repo": "aquasecurity/trivy",
   "name": "Trivy",
   "desc": "容器镜像、代码仓库、依赖漏洞扫描",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "CI 里加一步 trivy fs . 自动拦漏洞",
   "pm": {
    "scoop": "trivy",
    "brew": "trivy"
   },
   "stars": 41358,
   "forks": 1129,
   "lang": "Go",
   "license": "Apache-2.0",
   "home": "",
   "en": "Find vulnerabilities, misconfigurations, secrets, SBOM in containers, Kubernetes, code repositories, clouds and more",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "aquasecurity"
  },
  {
   "repo": "photoprism/photoprism",
   "name": "PhotoPrism",
   "desc": "AI 自动标签的私有相册，界面美观",
   "cat": "media",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "自动按人物、地点、物体归类",
   "pm": {},
   "stars": 40571,
   "forks": 2356,
   "lang": "Go",
   "license": "not identifiable by github",
   "home": "",
   "en": "AI-Powered Photos App 🌈💎✨",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "photoprism"
  },
  {
   "repo": "rapid7/metasploit-framework",
   "name": "Metasploit",
   "desc": "渗透测试框架，漏洞利用与后渗透一站式",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "search ms17-010 一条龙验证永恒之蓝",
   "pm": {},
   "stars": 39883,
   "forks": 15123,
   "lang": "Ruby",
   "license": "not identifiable by github",
   "home": "",
   "en": "Metasploit Framework",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "rapid7"
  },
  {
   "repo": "directus/directus",
   "name": "Directus",
   "desc": "把数据库秒变成管理后台与 REST/GraphQL API",
   "cat": "data",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "内部管理系统原型神器",
   "pm": {},
   "stars": 39482,
   "forks": 5016,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "The flexible backend for all your projects 🐰 Turn your DB into a headless CMS, admin panels, or apps with a custom UI, instant APIs, auth & more.",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "directus"
  },
  {
   "repo": "sqlmapproject/sqlmap",
   "name": "sqlmap",
   "desc": "自动化 SQL 注入检测与利用",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "sqlmap -u url --dbs 自动识别注入点",
   "pm": {
    "pip": "sqlmap"
   },
   "stars": 39334,
   "forks": 6493,
   "lang": "Python",
   "license": "not identifiable by github",
   "home": "",
   "en": "Automatic SQL injection and database takeover tool",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "sqlmapproject"
  },
  {
   "repo": "lapce/lapce",
   "name": "Lapce",
   "desc": "Rust 写的轻量开源编辑器，插件用 WASM",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "内置远程开发，资源占用低",
   "pm": {
    "scoop": "lapce",
    "brew": "--cask lapce"
   },
   "stars": 39278,
   "forks": 1373,
   "lang": "Rust",
   "license": "Apache-2.0",
   "home": "https://lap.dev/lapce/",
   "en": "Lightning-fast and Powerful Code Editor written in Rust",
   "topics": [
    "code-editor",
    "developer-tools",
    "rust",
    "text-editor",
    "vim"
   ],
   "pushed": "2026-12-24",
   "owner": "lapce"
  },
  {
   "repo": "portainer/portainer",
   "name": "Portainer",
   "desc": "Docker 可视化管理面板",
   "cat": "net",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "容器、镜像、网络、卷一屏管理",
   "pm": {},
   "stars": 39068,
   "forks": 2987,
   "lang": "TypeScript",
   "license": "Zlib",
   "home": "",
   "en": "Making Docker and Kubernetes management easy.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "portainer"
  },
  {
   "repo": "pbatard/rufus",
   "name": "Rufus",
   "desc": "快速制作启动 U 盘，支持多种引导方式",
   "cat": "files",
   "plat": [
    "win"
   ],
   "tip": "装系统、刷固件必备",
   "pm": {
    "scoop": "rufus",
    "winget": "Rufus.Rufus"
   },
   "stars": 38813,
   "forks": 3240,
   "lang": "C",
   "license": "GPL-3.0",
   "home": "",
   "en": "The Reliable USB Formatting Utility",
   "topics": [],
   "pushed": "2026-12-17",
   "owner": "pbatard"
  },
  {
   "repo": "nextcloud/server",
   "name": "Nextcloud",
   "desc": "私有云盘与协作套件，插件生态丰富",
   "cat": "files",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "家庭/团队私有云，日历联系人同步",
   "pm": {},
   "stars": 38019,
   "forks": 5537,
   "lang": "PHP",
   "license": "AGPL-3.0",
   "home": "",
   "en": "☁️ Nextcloud server, a safe home for all your data",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "nextcloud"
  },
  {
   "repo": "casey/just",
   "name": "just",
   "desc": "替代 Makefile 的命令运行器，语法像写菜谱",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "justfile 里写好 build/test/deploy，团队统一入口",
   "pm": {
    "scoop": "just",
    "brew": "just",
    "cargo": "just"
   },
   "stars": 37220,
   "forks": 906,
   "lang": "Rust",
   "license": "CC0-1.0",
   "home": "https://just.systems",
   "en": "🤖 Just a command runner",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "casey"
  },
  {
   "repo": "jqlang/jq",
   "name": "jq",
   "desc": "命令行处理 JSON 的瑞士军刀",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "curl xxx | jq '.data[].name' 直接抽字段",
   "pm": {
    "scoop": "jq",
    "brew": "jq",
    "apt": "jq"
   },
   "stars": 36545,
   "forks": 2046,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "https://jqlang.org",
   "en": "Command-line JSON processor",
   "topics": [
    "jq"
   ],
   "pushed": "2026-12-23",
   "owner": "jqlang"
  },
  {
   "repo": "filebrowser/filebrowser",
   "name": "File Browser",
   "desc": "浏览器里的文件管理器，权限控制简单",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "一条命令把目录变成可分享的网盘",
   "pm": {},
   "stars": 35797,
   "forks": 4239,
   "lang": "Go",
   "license": "Apache-2.0",
   "home": "",
   "en": "File Browser provides a file managing interface within a specified directory and it can be used to upload, delete, preview and edit your files.",
   "topics": [],
   "pushed": "2026-07-31",
   "owner": "filebrowser"
  },
  {
   "repo": "nothings/stb",
   "name": "stb",
   "desc": "单头文件 C 库合集，图像/字体/网络都有",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "一个 .h 引入即可用，做小工具不用引第三方库",
   "pm": {},
   "stars": 35280,
   "forks": 8132,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "stb single-file public domain libraries for C/C++",
   "topics": [],
   "pushed": "2026-12-20",
   "owner": "nothings"
  },
  {
   "repo": "NginxProxyManager/nginx-proxy-manager",
   "name": "Nginx Proxy Manager",
   "desc": "可视化 Nginx 反代 + 免费 SSL 证书",
   "cat": "net",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "点点鼠标完成反代，小白友好",
   "pm": {},
   "stars": 35100,
   "forks": 4020,
   "lang": "JavaScript",
   "license": "MIT",
   "home": "",
   "en": "Docker container for managing Nginx proxy hosts with a simple, powerful interface",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "NginxProxyManager"
  },
  {
   "repo": "SeleniumHQ/selenium",
   "name": "Selenium",
   "desc": "老牌浏览器自动化，兼容性和语言支持广",
   "cat": "auto",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "多语言支持，测试团队常用",
   "pm": {
    "pip": "selenium"
   },
   "stars": 34678,
   "forks": 8747,
   "lang": "Java",
   "license": "Apache-2.0",
   "home": "",
   "en": "A browser automation framework and ecosystem.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "SeleniumHQ"
  },
  {
   "repo": "python-poetry/poetry",
   "name": "Poetry",
   "desc": "Python 依赖与打包管理，锁文件可靠",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "poetry add requests 自动管理虚拟环境",
   "pm": {
    "pip": "poetry"
   },
   "stars": 34375,
   "forks": 2759,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "Python packaging and dependency management made easy",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "python-poetry"
  },
  {
   "repo": "projectdiscovery/nuclei",
   "name": "Nuclei",
   "desc": "基于 YAML 模板的高速漏洞扫描器",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "社区模板上万条，资产测绘后一键扫",
   "pm": {
    "scoop": "nuclei",
    "brew": "nuclei"
   },
   "stars": 34021,
   "forks": 4112,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "Nuclei is a fast, customizable vulnerability scanner powered by the global security community and built on a simple YAML-based DSL, enabling collaboration to tackle trending vulnerabilities on the internet. It helps you find vulnerabilities in your applications, APIs, networks, DNS, and cloud configurations.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "projectdiscovery"
  },
  {
   "repo": "deskflow/deskflow",
   "name": "Deskflow",
   "desc": "跨电脑共享一套键鼠",
   "cat": "desktop",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "两台电脑一个键盘鼠标，剪贴板也能共享",
   "pm": {},
   "stars": 32904,
   "forks": 5353,
   "lang": "C++",
   "license": "GPL-2.0",
   "home": "",
   "en": "Share a single keyboard and mouse between multiple computers.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "deskflow"
  },
  {
   "repo": "gitleaks/gitleaks",
   "name": "Gitleaks",
   "desc": "扫描仓库历史里的泄露密钥与凭据",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "提交前钩子里跑一遍，防止密钥上库",
   "pm": {
    "brew": "gitleaks"
   },
   "stars": 32123,
   "forks": 2512,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "Find secrets with Gitleaks 🔑",
   "topics": [],
   "pushed": "2026-12-09",
   "owner": "gitleaks"
  },
  {
   "repo": "netbirdio/netbird",
   "name": "NetBird",
   "desc": "开源零信任组网，可自建控制服务器",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux",
    "docker"
   ],
   "tip": "数据面与控制面都开源，适合企业自建",
   "pm": {},
   "stars": 32071,
   "forks": 1967,
   "lang": "Go",
   "license": "not identifiable by github",
   "home": "",
   "en": "NetBird securely connects people, machines and AI agents across any network with one identity-based Zero Trust platform. Powered by peer-to-peer WireGuard®",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "netbirdio"
  },
  {
   "repo": "flameshot-org/flameshot",
   "name": "Flameshot",
   "desc": "Linux 截图与标注工具",
   "cat": "desktop",
   "plat": [
    "linux"
   ],
   "tip": "截图后直接画箭头打码",
   "pm": {
    "apt": "flameshot"
   },
   "stars": 32016,
   "forks": 2203,
   "lang": "C++",
   "license": "GPL-3.0",
   "home": "",
   "en": "Powerful yet simple to use screenshot software :desktop_computer: :camera_flash:",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "flameshot-org"
  },
  {
   "repo": "keepassxreboot/keepassxc",
   "name": "KeePassXC",
   "desc": "本地离线密码库，安全性高",
   "cat": "browser",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "数据库文件自己保管，配合网盘同步",
   "pm": {
    "scoop": "keepassxc",
    "brew": "--cask keepassxc"
   },
   "stars": 30859,
   "forks": 2174,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "KeePassXC is a cross-platform community-driven port of the Windows application “KeePass Password Safe”.",
   "topics": [],
   "pushed": "2026-12-26",
   "owner": "keepassxreboot"
  },
  {
   "repo": "wezterm/wezterm",
   "name": "WezTerm",
   "desc": "GPU 加速的跨平台终端，Lua 高度可配置",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "原生支持分屏、标签、SSH，Windows 上体验最好",
   "pm": {
    "scoop": "wezterm",
    "brew": "--cask wezterm"
   },
   "stars": 30083,
   "forks": 2050,
   "lang": "Rust",
   "license": "not identifiable by github",
   "home": "https://wezterm.org/",
   "en": "A GPU-accelerated cross-platform terminal emulator and multiplexer written by @wez and implemented in Rust",
   "topics": [
    "rust",
    "serial",
    "serial-port",
    "terminal",
    "terminal-emulator",
    "terminal-emulators"
   ],
   "pushed": "2026-12-23",
   "owner": "wezterm"
  },
  {
   "repo": "openwrt/openwrt",
   "name": "OpenWrt",
   "desc": "开源路由器固件，软路由玩家必备",
   "cat": "net",
   "plat": [
    "linux"
   ],
   "tip": "一台旧电脑/树莓派变身功能齐全的路由器",
   "pm": {},
   "stars": 29882,
   "forks": 13778,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "This repository is a mirror of https://git.openwrt.org/openwrt/openwrt.git It is for reference only and is not active for check-ins.  We will continue to accept Pull Requests here. They will be merged via staging trees then into openwrt.git.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "openwrt"
  },
  {
   "repo": "koodo-reader/koodo-reader",
   "name": "Koodo Reader",
   "desc": "跨平台电子书阅读器，支持同步与笔记",
   "cat": "docs",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "EPUB/PDF/漫画都能读",
   "pm": {},
   "stars": 29277,
   "forks": 2190,
   "lang": "JavaScript",
   "license": "AGPL-3.0",
   "home": "",
   "en": "A modern ebook manager and reader with sync and backup capacities for Windows, macOS, Linux, Android, iOS and Web",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "koodo-reader"
  },
  {
   "repo": "QwenLM/Qwen3",
   "name": "Qwen3",
   "desc": "通义千问开源大模型，中文能力与工具调用突出",
   "cat": "ai",
   "plat": [
    "linux"
   ],
   "tip": "中文场景首选开源模型之一",
   "pm": {},
   "stars": 27838,
   "forks": 2125,
   "lang": "Python",
   "license": "not specified",
   "home": "",
   "en": "Qwen3 is the large language model series developed by Qwen team, Alibaba Group.",
   "topics": [],
   "pushed": "2026-01-09",
   "owner": "QwenLM"
  },
  {
   "repo": "squidfunk/mkdocs-material",
   "name": "MkDocs Material",
   "desc": "高颜值文档站主题，写技术文档首选",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "pip install mkdocs-material 十分钟出文档站",
   "pm": {
    "pip": "mkdocs-material"
   },
   "stars": 27697,
   "forks": 4142,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "Documentation that simply works",
   "topics": [],
   "pushed": "2026-12-17",
   "owner": "squidfunk"
  },
  {
   "repo": "microsoft/vcpkg",
   "name": "vcpkg",
   "desc": "C/C++ 依赖包管理器，跨平台",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "vcpkg install nlohmann-json 告别手动编译依赖",
   "pm": {},
   "stars": 27689,
   "forks": 7880,
   "lang": "Cmake",
   "license": "MIT",
   "home": "",
   "en": "C++ Library Manager for Windows, Linux, and MacOS",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "microsoft"
  },
  {
   "repo": "hashcat/hashcat",
   "name": "Hashcat",
   "desc": "GPU 加速密码破解，支持上百种哈希",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "配合字典与掩码攻击效率最高",
   "pm": {},
   "stars": 27593,
   "forks": 3674,
   "lang": "C",
   "license": "not specified",
   "home": "",
   "en": "World's fastest and most advanced password recovery utility",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "hashcat"
  },
  {
   "repo": "kovidgoyal/calibre",
   "name": "Calibre",
   "desc": "电子书管理与格式转换，支持书库同步",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "EPUB/MOBI/PDF 互转，Kindle 传书",
   "pm": {
    "scoop": "calibre",
    "brew": "--cask calibre"
   },
   "stars": 26861,
   "forks": 2814,
   "lang": "Python",
   "license": "GPL-3.0",
   "home": "",
   "en": "The official source code repository for the calibre ebook manager",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "kovidgoyal"
  },
  {
   "repo": "apify/crawlee",
   "name": "Crawlee",
   "desc": "爬虫工具箱，内置代理轮换与反爬处理",
   "cat": "auto",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "比裸写 puppeteer 省很多事",
   "pm": {
    "npm": "crawlee"
   },
   "stars": 26844,
   "forks": 1831,
   "lang": "TypeScript",
   "license": "Apache-2.0",
   "home": "",
   "en": "Crawlee—A web scraping and browser automation library for Node.js to build reliable crawlers. In JavaScript and TypeScript. Extract data for AI, LLMs, RAG, or GPTs. Download HTML, PDF, JPG, PNG, and other files from websites. Works with Puppeteer, Playwright, Cheerio, JSDOM, and raw HTTP. Both headful and headless mode. With proxy rotation.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "apify"
  },
  {
   "repo": "microsoft/winget-cli",
   "name": "winget",
   "desc": "Windows 官方包管理器",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "winget install xxx 一条命令装软件",
   "pm": {},
   "stars": 26774,
   "forks": 1858,
   "lang": "C++",
   "license": "MIT",
   "home": "",
   "en": "WinGet is the Windows Package Manager. This project includes a CLI (Command Line Interface), PowerShell modules, and a COM (Component Object Model) API (Application Programming Interface).",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "microsoft"
  },
  {
   "repo": "Wilfred/difftastic",
   "name": "difftastic",
   "desc": "结构化 diff 工具，按语法树比较而不是按行",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "改代码后用它看差异更清晰",
   "pm": {
    "scoop": "difftastic",
    "brew": "difftastic",
    "cargo": "difftastic"
   },
   "stars": 26430,
   "forks": 577,
   "lang": "Rust",
   "license": "MIT",
   "home": "https://difftastic.wilfred.me.uk/",
   "en": "a structural diff that understands syntax 🟥🟩",
   "topics": [
    "diff",
    "tree-sitter"
   ],
   "pushed": "2026-12-22",
   "owner": "Wilfred"
  },
  {
   "repo": "activepieces/activepieces",
   "name": "Activepieces",
   "desc": "开源 Zapier 替代，可视化连接各类应用",
   "cat": "auto",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "自建自动化中心，连接国内常用服务",
   "pm": {},
   "stars": 26288,
   "forks": 4740,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "AI Agents & MCPs & AI Workflow Automation • (~400 MCP servers for AI agents) • AI Automation / AI Agent with MCPs • AI Workflows & AI Agents • MCPs for AI Agents",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "activepieces"
  },
  {
   "repo": "radareorg/radare2",
   "name": "radare2",
   "desc": "命令行逆向工程框架，脚本化分析",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "r2 -A binary 直接进交互分析",
   "pm": {
    "brew": "radare2"
   },
   "stars": 25713,
   "forks": 3508,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "UNIX-like reverse engineering framework and command-line toolset",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "radareorg"
  },
  {
   "repo": "HandBrake/HandBrake",
   "name": "HandBrake",
   "desc": "视频转码压缩，批量处理很省心",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "把大体积视频压成手机能播的体积",
   "pm": {
    "scoop": "handbrake",
    "brew": "--cask handbrake"
   },
   "stars": 25552,
   "forks": 1806,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "HandBrake's development repository ",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "HandBrake"
  },
  {
   "repo": "nextai-translator/nextai-translator",
   "name": "NextAI Translator",
   "desc": "基于大模型的划词翻译与润色",
   "cat": "browser",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "翻译质量高，可自定义提示词",
   "pm": {},
   "stars": 25139,
   "forks": 1868,
   "lang": "TypeScript",
   "license": "AGPL-3.0",
   "home": "",
   "en": "基于 ChatGPT API 的划词翻译浏览器插件和跨平台桌面端应用    -    Browser extension and cross-platform desktop application for translation based on ChatGPT API.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "nextai-translator"
  },
  {
   "repo": "ScoopInstaller/Scoop",
   "name": "Scoop",
   "desc": "命令行安装 Windows 软件，干净无弹窗",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "开发环境一键装好，卸载无残留",
   "pm": {},
   "stars": 24927,
   "forks": 1558,
   "lang": "PowerShell",
   "license": "not identifiable by github",
   "home": "",
   "en": "A command-line installer for Windows.",
   "topics": [],
   "pushed": "2026-12-20",
   "owner": "ScoopInstaller"
  },
  {
   "repo": "eza-community/eza",
   "name": "eza",
   "desc": "彩色 + 图标 + Git 状态的 ls 替代",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "eza -l --icons --git 一眼看清新旧文件",
   "pm": {
    "scoop": "eza",
    "brew": "eza",
    "apt": "eza"
   },
   "stars": 24431,
   "forks": 613,
   "lang": "Rust",
   "license": "EUPL-1.2",
   "home": "https://eza.rocks",
   "en": "A modern alternative to ls",
   "topics": [
    "color",
    "command-line",
    "files",
    "hacktoberfest",
    "icons",
    "ls"
   ],
   "pushed": "2026-08-06",
   "owner": "eza-community"
  },
  {
   "repo": "obsidianmd/obsidian-releases",
   "name": "Obsidian",
   "desc": "本地 Markdown 知识库，个人免费使用",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "插件市场极其丰富，配合 Git 同步",
   "pm": {},
   "stars": 24336,
   "forks": 8105,
   "lang": "Language",
   "license": "not specified",
   "home": "https://obsidian.md",
   "en": "Community plugins list, theme list, and releases of Obsidian.",
   "topics": [
    "bases",
    "jsoncanvas",
    "markdown",
    "md",
    "obsidian",
    "obsidian-md"
   ],
   "pushed": "2026-12-25",
   "owner": "obsidianmd"
  },
  {
   "repo": "blender/blender",
   "name": "Blender",
   "desc": "开源 3D 创作套件，建模渲染动画全流程",
   "cat": "design",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "做 3D 建模、渲染、动画，生态插件丰富",
   "pm": {
    "scoop": "blender",
    "brew": "--cask blender"
   },
   "stars": 24316,
   "forks": 4011,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "Official mirror of Blender",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "blender"
  },
  {
   "repo": "beekeeper-studio/beekeeper-studio",
   "name": "Beekeeper Studio",
   "desc": "颜值高的现代数据库客户端",
   "cat": "data",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "界面清爽，支持 SSH 隧道连接",
   "pm": {},
   "stars": 24008,
   "forks": 1713,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "Modern and easy to use database GUI & SQL client for MySQL, Postgres, SQLite, SQL Server, ClickHouse, and more. Linux, MacOS, and Windows.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "beekeeper-studio"
  },
  {
   "repo": "osquery/osquery",
   "name": "osquery",
   "desc": "用 SQL 查询系统状态，主机安全与资产盘点",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "select * from processes 一条 SQL 看进程",
   "pm": {},
   "stars": 23913,
   "forks": 2683,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "SQL powered operating system instrumentation, monitoring, and analytics.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "osquery"
  },
  {
   "repo": "gitui-org/gitui",
   "name": "gitui",
   "desc": "Rust 写的终端 Git TUI，极快",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "大仓库里比 lazygit 更流畅",
   "pm": {
    "scoop": "gitui",
    "brew": "gitui",
    "cargo": "gitui"
   },
   "stars": 22750,
   "forks": 818,
   "lang": "Rust",
   "license": "MIT",
   "home": "",
   "en": "Blazing 💥 fast terminal-ui for git written in rust 🦀",
   "topics": [],
   "pushed": "2026-10-06",
   "owner": "gitui-org"
  },
  {
   "repo": "docmost/docmost",
   "name": "Docmost",
   "desc": "开源 Notion / Confluence 替代，实时协作",
   "cat": "docs",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "块编辑 + 权限管理，团队文档自建",
   "pm": {},
   "stars": 22741,
   "forks": 1760,
   "lang": "TypeScript",
   "license": "AGPL-3.0",
   "home": "",
   "en": "Docmost is an open-source collaborative wiki and documentation software. It is an open-source alternative to Confluence and Notion.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "docmost"
  },
  {
   "repo": "darkreader/darkreader",
   "name": "Dark Reader",
   "desc": "给任何网站生成暗色模式",
   "cat": "browser",
   "plat": [
    "web"
   ],
   "tip": "夜间看文档护眼",
   "pm": {},
   "stars": 22722,
   "forks": 2814,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "",
   "en": "Dark Reader Chrome and Firefox extension",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "darkreader"
  },
  {
   "repo": "netbox-community/netbox",
   "name": "NetBox",
   "desc": "网络资产、IP 地址、机柜管理平台",
   "cat": "net",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "做网管台账、IP 规划非常合适",
   "pm": {},
   "stars": 22198,
   "forks": 3221,
   "lang": "Python",
   "license": "Apache-2.0",
   "home": "",
   "en": "The premier source of truth powering network automation. Open source under Apache 2. Try NetBox Cloud free: https://netboxlabs.com/products/free-netbox-cloud/",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "netbox-community"
  },
  {
   "repo": "bettercap/bettercap",
   "name": "bettercap",
   "desc": "网络攻击与监控瑞士军刀，ARP 欺骗/嗅探",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "做中间人测试与内网探测",
   "pm": {},
   "stars": 20500,
   "forks": 1778,
   "lang": "Go",
   "license": "not identifiable by github",
   "home": "",
   "en": "The Swiss Army knife for 802.11, BLE, HID, CAN-bus, IPv4 and IPv6 networks reconnaissance and MITM attacks.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "bettercap"
  },
  {
   "repo": "immersive-translate/immersive-translate",
   "name": "沉浸式翻译",
   "desc": "双语对照翻译网页与 PDF",
   "cat": "browser",
   "plat": [
    "web"
   ],
   "tip": "看英文技术文档效率翻倍",
   "pm": {},
   "stars": 20179,
   "forks": 1187,
   "lang": "Language",
   "license": "not specified",
   "home": "",
   "en": "沉浸式双语网页翻译扩展 , 支持输入框翻译， 鼠标悬停翻译， PDF, Epub, 字幕文件, TXT 文件翻译 - Immersive Dual Web Page Translation Extension ",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "immersive-translate"
  },
  {
   "repo": "fail2ban/fail2ban",
   "name": "Fail2ban",
   "desc": "自动封禁暴力破解来源 IP",
   "cat": "sec",
   "plat": [
    "linux"
   ],
   "tip": "保护 SSH、Web 日志，服务器上线必装",
   "pm": {
    "apt": "fail2ban"
   },
   "stars": 19362,
   "forks": 1549,
   "lang": "Python",
   "license": "not identifiable by github",
   "home": "",
   "en": "Daemon to ban hosts that cause multiple authentication errors",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "fail2ban"
  },
  {
   "repo": "audacity/audacity",
   "name": "Audacity",
   "desc": "多轨音频编辑与录制",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "降噪、剪音频、录旁白",
   "pm": {
    "scoop": "audacity",
    "brew": "--cask audacity"
   },
   "stars": 19279,
   "forks": 2776,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "Audio Editor                                     ",
   "topics": [],
   "pushed": "2026-12-08",
   "owner": "audacity"
  },
  {
   "repo": "pot-app/pot-desktop",
   "name": "Pot",
   "desc": "划词翻译 + OCR 工具，支持多引擎",
   "cat": "browser",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "看英文文档、截图取词翻译",
   "pm": {},
   "stars": 19269,
   "forks": 1134,
   "lang": "JavaScript",
   "license": "GPL-3.0",
   "home": "",
   "en": "🌈一个跨平台的划词翻译和OCR软件 | A cross-platform software for text translation and recognition.",
   "topics": [],
   "pushed": "2026-07-04",
   "owner": "pot-app"
  },
  {
   "repo": "BookStackApp/BookStack",
   "name": "BookStack",
   "desc": "结构化文档平台，书本-章节层级清晰",
   "cat": "docs",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "适合写运维手册、内部 Wiki",
   "pm": {},
   "stars": 19186,
   "forks": 2434,
   "lang": "PHP",
   "license": "MIT",
   "home": "",
   "en": "NOW MANAGED ON CODEBERG",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "BookStackApp"
  },
  {
   "repo": "vuejs/vitepress",
   "name": "VitePress",
   "desc": "Vue 驱动的静态文档站生成器",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "写 Markdown 就有漂亮文档站，支持组件嵌入",
   "pm": {
    "npm": "vitepress"
   },
   "stars": 18619,
   "forks": 2787,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "",
   "en": "Vite & Vue powered static site generator.",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "vuejs"
  },
  {
   "repo": "wazuh/wazuh",
   "name": "Wazuh",
   "desc": "开源 XDR/SIEM 平台，日志审计与入侵检测",
   "cat": "sec",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "主机日志集中分析、合规检查",
   "pm": {},
   "stars": 18415,
   "forks": 2726,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "Wazuh - The Open Source Security Platform. Unified XDR and SIEM protection for endpoints and cloud workloads.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "wazuh"
  },
  {
   "repo": "jpillora/chisel",
   "name": "chisel",
   "desc": "基于 HTTP 的 TCP/UDP 隧道工具",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "内网穿透与端口转发，比 nc 更稳定",
   "pm": {},
   "stars": 16931,
   "forks": 1648,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "A fast TCP/UDP tunnel over HTTP",
   "topics": [],
   "pushed": "2026-12-19",
   "owner": "jpillora"
  },
  {
   "repo": "cryptomator/cryptomator",
   "name": "Cryptomator",
   "desc": "给网盘文件加密，客户端加密更安全",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "放网盘前先加密，密钥自己保管",
   "pm": {
    "scoop": "cryptomator",
    "brew": "--cask cryptomator"
   },
   "stars": 16766,
   "forks": 1425,
   "lang": "Java",
   "license": "GPL-3.0",
   "home": "",
   "en": "Cryptomator for Windows, macOS, and Linux: Secure client-side encryption for your cloud storage, ensuring privacy and control over your data.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "cryptomator"
  },
  {
   "repo": "Flow-Launcher/Flow.Launcher",
   "name": "Flow Launcher",
   "desc": "Windows 上的快捷启动器，支持插件扩展",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "Alt+空格 搜文件、算式、翻译、查文档",
   "pm": {
    "winget": "Flow-Launcher.Flow-Launcher",
    "scoop": "flow-launcher"
   },
   "stars": 16439,
   "forks": 727,
   "lang": "C#",
   "license": "MIT",
   "home": "",
   "en": ":mag: Quick file search & app launcher for Windows with community-made plugins",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "Flow-Launcher"
  },
  {
   "repo": "zotero/zotero",
   "name": "Zotero",
   "desc": "文献管理与 PDF 批注，写论文必备",
   "cat": "browser",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "一键抓取文献信息，生成参考文献",
   "pm": {},
   "stars": 16304,
   "forks": 1222,
   "lang": "JavaScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "Zotero is a free, easy-to-use tool to help you collect, organize, annotate, cite, and share your research sources.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "zotero"
  },
  {
   "repo": "goreleaser/goreleaser",
   "name": "GoReleaser",
   "desc": "一键发布多平台安装包与更新源",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "打 tag 后自动发 Release、推 Homebrew",
   "pm": {
    "brew": "goreleaser"
   },
   "stars": 16222,
   "forks": 1248,
   "lang": "Go",
   "license": "MIT",
   "home": "",
   "en": "Release engineering, simplified",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "goreleaser"
  },
  {
   "repo": "electerm/electerm",
   "name": "electerm",
   "desc": "跨平台 SSH/SFTP 客户端，带书签与分屏",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "多台服务器管理、拖拽传文件很顺手",
   "pm": {
    "scoop": "electerm",
    "brew": "--cask electerm"
   },
   "stars": 15934,
   "forks": 1294,
   "lang": "JavaScript",
   "license": "MIT",
   "home": "https://electerm.org",
   "en": "Free and open-sourced terminal/ssh/sftp/ftp/telnet/serialport/RDP/VNC/Spice client(Linux, Mac, Windows, Android, HarmonyOS, iOS)",
   "topics": [
    "ai",
    "android",
    "electerm",
    "electron",
    "ftp",
    "harmonyos"
   ],
   "pushed": "2026-12-25",
   "owner": "electerm"
  },
  {
   "repo": "pre-commit/pre-commit",
   "name": "pre-commit",
   "desc": "Git 提交前自动跑格式化与检查",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "团队统一代码风格，防止脏提交",
   "pm": {
    "pip": "pre-commit"
   },
   "stars": 15746,
   "forks": 1031,
   "lang": "Python",
   "license": "MIT",
   "home": "",
   "en": "A framework for managing and maintaining multi-language pre-commit hooks.",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "pre-commit"
  },
  {
   "repo": "d2phap/ImageGlass",
   "name": "ImageGlass",
   "desc": "轻量快速的图片查看器",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "替代系统自带看图，支持大量格式",
   "pm": {
    "scoop": "imageglass"
   },
   "stars": 15431,
   "forks": 786,
   "lang": "C#",
   "license": "not identifiable by github",
   "home": "",
   "en": "🏞 A fast, open-source, modern image viewer for 90+ formats – including WEBP, GIF, SVG, AVIF, JXL, HEIC and more – built for smooth browsing across Windows, macOS, and Linux.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "d2phap"
  },
  {
   "repo": "OpenVPN/openvpn",
   "name": "OpenVPN",
   "desc": "老牌开源 VPN，兼容性与穿透能力强",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "对网络环境要求低，运维常备",
   "pm": {},
   "stars": 15031,
   "forks": 3474,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "OpenVPN  is  an open source VPN daemon",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "OpenVPN"
  },
  {
   "repo": "bitwarden/clients",
   "name": "Bitwarden",
   "desc": "开源密码管理器，多端同步",
   "cat": "browser",
   "plat": [
    "win",
    "mac",
    "linux",
    "web"
   ],
   "tip": "配合自建 Vaultwarden 服务端更省心",
   "pm": {
    "scoop": "bitwarden",
    "brew": "--cask bitwarden"
   },
   "stars": 14530,
   "forks": 2354,
   "lang": "TypeScript",
   "license": "not identifiable by github",
   "home": "",
   "en": "Bitwarden client apps (web, browser extension, desktop, and cli).",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "bitwarden"
  },
  {
   "repo": "nmap/nmap",
   "name": "Nmap",
   "desc": "网络扫描与资产发现，端口/服务/版本探测",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "nmap -sV -A 192.168.1.0/24 摸清网内设备",
   "pm": {
    "scoop": "nmap",
    "brew": "nmap",
    "apt": "nmap"
   },
   "stars": 14359,
   "forks": 3056,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "Nmap - the Network Mapper. Github mirror of official SVN repository.",
   "topics": [],
   "pushed": "2026-12-21",
   "owner": "nmap"
  },
  {
   "repo": "openwall/john",
   "name": "John the Ripper",
   "desc": "经典密码破解工具，支持种类极多",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "john --wordlist=rockyou.txt hash.txt",
   "pm": {},
   "stars": 14081,
   "forks": 2602,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "John the Ripper jumbo - advanced offline password cracker, which supports hundreds of hash and cipher types, and runs on many operating systems, CPUs, GPUs, and even some FPGAs",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "openwall"
  },
  {
   "repo": "Zettlr/Zettlr",
   "name": "Zettlr",
   "desc": "面向学术写作的 Markdown 编辑器，支持引用与导出",
   "cat": "editor",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "写论文草稿，可直接导出 Word / LaTeX",
   "pm": {},
   "stars": 14064,
   "forks": 892,
   "lang": "TypeScript",
   "license": "GPL-3.0",
   "home": "https://www.zettlr.com",
   "en": "Your One-Stop Publication Workbench",
   "topics": [
    "desktop",
    "docx",
    "electron",
    "html",
    "languages",
    "libreoffice"
   ],
   "pushed": "2026-12-24",
   "owner": "Zettlr"
  },
  {
   "repo": "sivel/speedtest-cli",
   "name": "speedtest-cli",
   "desc": "命令行测速，服务器上快速验证带宽",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "speedtest --simple 输出简洁结果",
   "pm": {
    "pip": "speedtest-cli"
   },
   "stars": 14021,
   "forks": 1895,
   "lang": "Python",
   "license": "Apache-2.0",
   "home": "",
   "en": "Command line interface for testing internet bandwidth using speedtest.net",
   "topics": [],
   "pushed": "2024-07-20",
   "owner": "sivel"
  },
  {
   "repo": "AutoHotkey/AutoHotkey",
   "name": "AutoHotkey",
   "desc": "Windows 自动化与热键脚本",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "把重复操作写成热键，一键完成",
   "pm": {
    "scoop": "autohotkey",
    "winget": "AutoHotkey.AutoHotkey"
   },
   "stars": 13698,
   "forks": 1214,
   "lang": "C++",
   "license": "GPL-2.0",
   "home": "",
   "en": "AutoHotkey - macro-creation and automation-oriented scripting utility for Windows.",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "AutoHotkey"
  },
  {
   "repo": "doocs/md",
   "name": "doocs/md",
   "desc": "微信公众号 Markdown 编辑器，样式一键排版",
   "cat": "docs",
   "plat": [
    "web"
   ],
   "tip": "写公众号文章直接复制成排版好的富文本",
   "pm": {},
   "stars": 13669,
   "forks": 2266,
   "lang": "TypeScript",
   "license": "WTFPL",
   "home": "",
   "en": "✍ WeChat Markdown Editor | 一款高度简洁的微信 Markdown 编辑器：支持 Markdown 语法、自定义主题样式、内容管理、多图床、AI 助手等特性",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "doocs"
  },
  {
   "repo": "jupyter/notebook",
   "name": "Jupyter",
   "desc": "交互式笔记本，边写代码边看结果",
   "cat": "auto",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "做数据分析、实验记录、可视化演示",
   "pm": {
    "pip": "notebook"
   },
   "stars": 13511,
   "forks": 5855,
   "lang": "Jupyter Notebook",
   "license": "BSD-3-Clause",
   "home": "",
   "en": "Jupyter Interactive Notebook",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "jupyter"
  },
  {
   "repo": "plantuml/plantuml",
   "name": "PlantUML",
   "desc": "文本生成 UML 图，适合放进版本管理",
   "cat": "design",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "代码即图，评审时改动可 diff",
   "pm": {},
   "stars": 13491,
   "forks": 1301,
   "lang": "Java",
   "license": "LGPL-3.0",
   "home": "",
   "en": "Generate diagrams from textual description",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "plantuml"
  },
  {
   "repo": "ninja-build/ninja",
   "name": "Ninja",
   "desc": "极速构建工具，配合 CMake 增量编译更快",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "cmake -G Ninja 让大型项目编译提速明显",
   "pm": {
    "scoop": "ninja",
    "brew": "ninja"
   },
   "stars": 13445,
   "forks": 1892,
   "lang": "C++",
   "license": "Apache-2.0",
   "home": "",
   "en": "a small build system with a focus on speed",
   "topics": [],
   "pushed": "2026-12-19",
   "owner": "ninja-build"
  },
  {
   "repo": "BishopFox/sliver",
   "name": "Sliver",
   "desc": "开源 C2 框架，支持多平台植入体",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "红队演练与对抗演练常用",
   "pm": {},
   "stars": 12604,
   "forks": 1739,
   "lang": "Go",
   "license": "GPL-3.0",
   "home": "",
   "en": "Adversary Emulation Framework",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "BishopFox"
  },
  {
   "repo": "veracrypt/VeraCrypt",
   "name": "VeraCrypt",
   "desc": "磁盘、分区与加密卷，支持隐藏卷",
   "cat": "files",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "敏感数据本地加密，强度可靠",
   "pm": {},
   "stars": 12469,
   "forks": 1447,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "Disk encryption with strong security based on TrueCrypt",
   "topics": [],
   "pushed": "2026-12-14",
   "owner": "veracrypt"
  },
  {
   "repo": "streamlink/streamlink",
   "name": "Streamlink",
   "desc": "把直播流导到本地播放器，避开网页广告",
   "cat": "media",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "streamlink url best 直接用 VLC 播放",
   "pm": {
    "pip": "streamlink"
   },
   "stars": 12069,
   "forks": 1223,
   "lang": "Python",
   "license": "BSD-2-Clause",
   "home": "",
   "en": "Streamlink is a CLI utility which pipes video streams from various services into a video player",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "streamlink"
  },
  {
   "repo": "chocolatey/choco",
   "name": "Chocolatey",
   "desc": "Windows 软件自动化安装与批量部署",
   "cat": "desktop",
   "plat": [
    "win"
   ],
   "tip": "适合企业批量装软件",
   "pm": {},
   "stars": 11591,
   "forks": 968,
   "lang": "C#",
   "license": "not identifiable by github",
   "home": "",
   "en": "Chocolatey - the package manager for Windows",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "chocolatey"
  },
  {
   "repo": "KDE/krita",
   "name": "Krita",
   "desc": "数字绘画与图像处理",
   "cat": "design",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "压感笔刷丰富，平板手写体验好",
   "pm": {
    "scoop": "krita",
    "brew": "--cask krita"
   },
   "stars": 11057,
   "forks": 980,
   "lang": "C++",
   "license": "GPL-3.0",
   "home": "",
   "en": "Krita is a free and open source cross-platform application that offers an end-to-end solution for creating digital art files from scratch built on the KDE and Qt frameworks.",
   "topics": [],
   "pushed": "2026-12-26",
   "owner": "KDE"
  },
  {
   "repo": "wireshark/wireshark",
   "name": "Wireshark",
   "desc": "网络抓包分析权威工具，协议解析最全",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "过滤表达式 + 追踪 TCP 流是排障核心技能",
   "pm": {
    "scoop": "wireshark",
    "brew": "--cask wireshark"
   },
   "stars": 10694,
   "forks": 2320,
   "lang": "C",
   "license": "GPL-2.0",
   "home": "",
   "en": "Read-only mirror of Wireshark's Git repository at https://gitlab.com/wireshark/wireshark. You're welcome to submit pull requests there.",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "wireshark"
  },
  {
   "repo": "VirusTotal/yara",
   "name": "YARA",
   "desc": "恶意样本特征匹配规则语言与工具",
   "cat": "sec",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "写规则批量识别恶意软件家族",
   "pm": {
    "brew": "yara"
   },
   "stars": 10131,
   "forks": 1620,
   "lang": "C",
   "license": "BSD-3-Clause",
   "home": "",
   "en": "The pattern matching swiss knife",
   "topics": [],
   "pushed": "2026-12-05",
   "owner": "VirusTotal"
  },
  {
   "repo": "jgraph/drawio",
   "name": "draw.io",
   "desc": "专业流程图与网络拓扑图工具",
   "cat": "design",
   "plat": [
    "web",
    "win",
    "mac",
    "linux"
   ],
   "tip": "网络拓扑、机房图、UML 都能画，可离线使用",
   "pm": {},
   "stars": 10037,
   "forks": 1457,
   "lang": "JavaScript",
   "license": "Apache-2.0",
   "home": "",
   "en": "draw.io is a JavaScript, client-side editor for general diagramming.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "jgraph"
  },
  {
   "repo": "esnet/iperf",
   "name": "iPerf",
   "desc": "网络带宽与质量测试工具",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "iperf3 -s / -c 测两台机器之间的实际带宽",
   "pm": {
    "scoop": "iperf3",
    "brew": "iperf3",
    "apt": "iperf3"
   },
   "stars": 8967,
   "forks": 1492,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "iperf3:  A TCP, UDP, and SCTP network bandwidth measurement tool",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "esnet"
  },
  {
   "repo": "zeek/zeek",
   "name": "Zeek",
   "desc": "网络流量分析框架，把流量转成结构化日志",
   "cat": "sec",
   "plat": [
    "linux"
   ],
   "tip": "安全分析、取证、流量画像",
   "pm": {},
   "stars": 8400,
   "forks": 1502,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "Zeek is a powerful network analysis framework that is much different from the typical IDS you may know.",
   "topics": [],
   "pushed": "2026-12-23",
   "owner": "zeek"
  },
  {
   "repo": "Kitware/CMake",
   "name": "CMake",
   "desc": "跨平台构建系统，C/C++ 项目标配",
   "cat": "dev",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "cmake -B build && cmake --build build 标准流程",
   "pm": {
    "scoop": "cmake",
    "brew": "cmake"
   },
   "stars": 8198,
   "forks": 2715,
   "lang": "C",
   "license": "BSD-3-Clause",
   "home": "",
   "en": "Mirror of CMake upstream repository",
   "topics": [],
   "pushed": "2026-12-25",
   "owner": "Kitware"
  },
  {
   "repo": "aircrack-ng/aircrack-ng",
   "name": "Aircrack-ng",
   "desc": "WiFi 安全审计工具套件",
   "cat": "sec",
   "plat": [
    "linux"
   ],
   "tip": "抓握手包 + 字典破解，测试自家无线安全",
   "pm": {
    "apt": "aircrack-ng"
   },
   "stars": 8117,
   "forks": 1443,
   "lang": "C",
   "license": "GPL-2.0",
   "home": "",
   "en": "WiFi security auditing tools suite",
   "topics": [],
   "pushed": "2026-10-09",
   "owner": "aircrack-ng"
  },
  {
   "repo": "watchexec/watchexec",
   "name": "watchexec",
   "desc": "文件变化自动执行命令，替代手写循环",
   "cat": "terminal",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "watchexec -e py 'python main.py' 保存即运行",
   "pm": {
    "scoop": "watchexec",
    "brew": "watchexec",
    "cargo": "watchexec-cli"
   },
   "stars": 7437,
   "forks": 233,
   "lang": "Rust",
   "license": "Apache-2.0",
   "home": "https://watchexec.github.io",
   "en": "Executes commands in response to file modifications",
   "topics": [
    "command-line",
    "developer-tools",
    "file-watchers",
    "linux",
    "macos",
    "rust"
   ],
   "pushed": "2026-12-18",
   "owner": "watchexec"
  },
  {
   "repo": "silverbulletmd/silverbullet",
   "name": "SilverBullet",
   "desc": "可编程的笔记应用，脚本扩展能力强",
   "cat": "docs",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "用模板和查询把笔记变成数据库",
   "pm": {},
   "stars": 6896,
   "forks": 603,
   "lang": "TypeScript",
   "license": "MIT",
   "home": "",
   "en": "The malleable knowledge base for you and your team. Powered by Markdown and Lua.",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "silverbulletmd"
  },
  {
   "repo": "MISP/MISP",
   "name": "MISP",
   "desc": "开源威胁情报共享平台",
   "cat": "sec",
   "plat": [
    "docker",
    "web"
   ],
   "tip": "IOC 管理与共享，安全运营常用",
   "pm": {},
   "stars": 6825,
   "forks": 1718,
   "lang": "PHP",
   "license": "AGPL-3.0",
   "home": "",
   "en": "MISP (core software) - Open Source Threat Intelligence and Sharing Platform",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "MISP"
  },
  {
   "repo": "zabbix/zabbix",
   "name": "Zabbix",
   "desc": "企业级监控，网络设备与主机全覆盖",
   "cat": "net",
   "plat": [
    "linux",
    "docker",
    "web"
   ],
   "tip": "通过 SNMP 监控交换机路由器，网络工程常用",
   "pm": {},
   "stars": 6723,
   "forks": 1304,
   "lang": "Go Template",
   "license": "AGPL-3.0",
   "home": "",
   "en": "Real-time monitoring of IT components and services, such as networks, servers, VMs, applications and the cloud.",
   "topics": [],
   "pushed": "2026-12-22",
   "owner": "zabbix"
  },
  {
   "repo": "ip7z/7zip",
   "name": "7-Zip",
   "desc": "高压缩比解压工具，支持几乎所有格式",
   "cat": "desktop",
   "plat": [
    "win",
    "linux"
   ],
   "tip": "右键菜单解压压缩首选",
   "pm": {
    "scoop": "7zip",
    "winget": "7zip.7zip"
   },
   "stars": 4885,
   "forks": 553,
   "lang": "C++",
   "license": "not specified",
   "home": "",
   "en": "7-Zip",
   "topics": [],
   "pushed": "2026-11-07",
   "owner": "ip7z"
  },
  {
   "repo": "inkscape/inkscape",
   "name": "Inkscape",
   "desc": "矢量图形编辑，SVG 编辑首选",
   "cat": "design",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "做图标、流程图、插画",
   "pm": {
    "scoop": "inkscape",
    "brew": "--cask inkscape"
   },
   "stars": 4232,
   "forks": 333,
   "lang": "Language",
   "license": "not specified",
   "home": "",
   "en": "Project Website: https://inkscape.org - Code Repository: https://gitlab.com/inkscape/inkscape - Draw freely. 🖌",
   "topics": [],
   "pushed": "2022-03-03",
   "owner": "inkscape"
  },
  {
   "repo": "snort3/snort3",
   "name": "Snort",
   "desc": "经典网络入侵检测/防御系统",
   "cat": "sec",
   "plat": [
    "linux"
   ],
   "tip": "分析流量并按规则告警阻断",
   "pm": {},
   "stars": 3516,
   "forks": 695,
   "lang": "C++",
   "license": "not identifiable by github",
   "home": "",
   "en": "Snort++",
   "topics": [],
   "pushed": "2026-12-08",
   "owner": "snort3"
  },
  {
   "repo": "the-tcpdump-group/tcpdump",
   "name": "tcpdump",
   "desc": "命令行抓包分析，服务器排障必备",
   "cat": "net",
   "plat": [
    "mac",
    "linux"
   ],
   "tip": "tcpdump -i eth0 port 80 -w a.pcap 抓包后再用 Wireshark 看",
   "pm": {
    "apt": "tcpdump"
   },
   "stars": 3289,
   "forks": 954,
   "lang": "C",
   "license": "not identifiable by github",
   "home": "",
   "en": "the TCPdump network dissector",
   "topics": [],
   "pushed": "2026-12-24",
   "owner": "the-tcpdump-group"
  },
  {
   "repo": "srl-labs/containerlab",
   "name": "containerlab",
   "desc": "用容器快速搭建真实网络设备拓扑",
   "cat": "net",
   "plat": [
    "linux",
    "docker"
   ],
   "tip": "FRR、cRPD、SR Linux 一条命令起拓扑，练 BGP/MPLS 极方便",
   "pm": {},
   "stars": 3030,
   "forks": 544,
   "lang": "Go",
   "license": "BSD-3-Clause",
   "home": "",
   "en": "container-based networking labs",
   "topics": [],
   "pushed": "2026-12-21",
   "owner": "srl-labs"
  },
  {
   "repo": "GNS3/gns3-gui",
   "name": "GNS3",
   "desc": "图形化网络模拟器，eNSP 的开源替代",
   "cat": "net",
   "plat": [
    "win",
    "mac",
    "linux"
   ],
   "tip": "配合 GNS3 Server + 镜像可模拟真实设备",
   "pm": {},
   "stars": 2702,
   "forks": 482,
   "lang": "Python",
   "license": "GPL-3.0",
   "home": "",
   "en": "GNS3 Graphical Network Simulator",
   "topics": [],
   "pushed": "2026-12-19",
   "owner": "GNS3"
  }
 ]
};
