# Mock Interview App - 部署指南

## 部署到 Vercel

### 前端部署

1. **创建 Vercel 账号**
   - 访问 [Vercel](https://vercel.com/) 并注册账号

2. **部署前端**
   - 在 Vercel 控制台点击 "New Project"
   - 选择 "Import Git Repository"
   - 连接你的 GitHub 仓库（包含这个项目）
   - 选择 `mock-interview` 目录作为部署根目录
   - 配置环境变量：
     - `VITE_API_URL` = 后端 API 地址（部署后端后获取）
   - 点击 "Deploy"

### 后端部署

1. **部署后端**
   - 在 Vercel 控制台点击 "New Project"
   - 选择同一个 GitHub 仓库
   - 选择 `mock-interview/server` 目录作为部署根目录
   - 配置环境变量：
     - `DEEPSEEK_API_KEY` = 你的 DeepSeek API Key
   - 点击 "Deploy"

2. **获取后端 URL**
   - 部署完成后，Vercel 会提供一个 URL，类似 `https://your-backend.vercel.app`
   - 这个 URL 就是你的 API 地址

3. **更新前端配置**
   - 回到前端项目的 Vercel 配置
   - 更新 `VITE_API_URL` 为后端的 Vercel URL
   - 重新部署前端

## 本地运行

### 启动后端

```bash
cd mock-interview/server
npm install
node server.js
```

### 启动前端

```bash
cd mock-interview
npm install
npm run dev
```

## 环境变量

### 前端
- `VITE_API_URL` - 后端 API 地址（默认：http://localhost:3001）

### 后端
- `DEEPSEEK_API_KEY` - DeepSeek API Key
- `PORT` - 服务器端口（默认：3001）

## 功能说明

1. **简历上传**：支持 PDF/Word 文件或直接粘贴文本
2. **JD 输入**：可选，用于生成业务相关问题
3. **10轮面试**：
   - 简历深挖（6题）
   - 业务题（2题）
   - 行业题（2题）
4. **AI 润色**：生成可直接背诵的逐字稿

## 技术栈

- **前端**：React + Vite
- **后端**：Node.js + Express
- **AI**：DeepSeek API
- **文件处理**：pdf-parse, mammoth
