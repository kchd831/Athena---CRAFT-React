# CRAFT · 御用文书（Vite + React + TS）

CRAFT 是面向 PR 与企业传播场景的 AI 文书工作台，提供「原创撰写 / 润色改写 / 中英互译」三大能力，并支持 TXT / PDF / Word 参考资料提取与 Word 导出。

## 本地运行

1. 安装依赖

```bash
npm install
```

2. 配置环境变量（二选一）

- 推荐：创建 `.env.local`：

```bash
VITE_DEEPSEEK_API_KEY=sk-xxx
```

- 或在页面左侧直接输入 API Key（30 分钟无操作会自动清除）

3. 启动

```bash
npm run dev
```

## 部署

- Vercel：项目根目录已包含 `vercel.json`（SPA 重写）

## 版权

© 2026 PR智能中心 · Developed by Kevin · Powered by DeepSeek

