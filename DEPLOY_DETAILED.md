# Mock Interview App - 详细部署流程

## 准备工作

### 1. 创建 GitHub 仓库
1. 访问 [GitHub](https://github.com/) 并登录
2. 点击 "New repository"
3. 输入仓库名称（如 `mock-interview-app`）
4. 选择 "Public" 或 "Private"
5. 点击 "Create repository"

### 2. 推送代码到 GitHub
```bash
# 进入项目目录
cd d:\ai项目\mock app\mock-interview

# 初始化 git
git init

# 添加远程仓库
git remote add origin https://github.com/你的用户名/mock-interview-app.git

# 添加文件
git add .

# 提交代码
git commit -m "Initial commit"

# 推送代码
git push -u origin main
```

## 部署后端（Vercel）

### 1. 登录 Vercel
- 访问 [Vercel](https://vercel.com/)
- 使用 GitHub 账号登录

### 2. 创建后端项目
1. 点击 "New Project"
2. 选择 "Import Git Repository"
3. 找到你的 `mock-interview-app` 仓库并点击 "Import"
4. 在 "Configure Project" 页面：
   - **Root Directory**: 选择 `mock-interview/server`
   - **Framework Preset**: 选择 "Other"
   - 点击 "Continue"

### 3. 配置环境变量
1. 在 "Environment Variables" 部分点击 "Add"
2. 添加以下变量：
   - **Name**: `DEEPSEEK_API_KEY`
   - **Value**: 你的 DeepSeek API Key
3. 点击 "Deploy"

### 4. 获取后端 URL
- 部署完成后，Vercel 会显示一个成功页面
- 复制页面顶部的 URL（如：`https://mock-interview-backend.vercel.app`）

## 部署前端（Vercel）

### 1. 创建前端项目
1. 再次点击 "New Project"
2. 选择同一个 `mock-interview-app` 仓库
3. 在 "Configure Project" 页面：
   - **Root Directory**: 选择 `mock-interview`
   - **Framework Preset**: 选择 "Vite"
   - 点击 "Continue"

### 2. 配置环境变量
1. 在 "Environment Variables" 部分点击 "Add"
2. 添加以下变量：
   - **Name**: `VITE_API_URL`
   - **Value**: 后端 URL（如：`https://mock-interview-backend.vercel.app`）
3. 点击 "Deploy"

### 3. 访问前端网站
- 部署完成后，Vercel 会显示前端的 URL
- 打开该 URL 即可访问你的模拟面试应用

## 测试部署

### 1. 测试前端
- 打开前端 URL
- 尝试上传简历或粘贴简历内容
- 输入 JD（可选）
- 点击 "开始模拟面试"

### 2. 测试后端
- 检查控制台是否有 API 调用错误
- 验证问题是否生成
- 测试逐字稿生成功能

## 常见问题

### 1. API 调用失败
- 检查 `VITE_API_URL` 是否正确
- 检查 `DEEPSEEK_API_KEY` 是否有效
- 查看 Vercel 日志获取详细错误信息

### 2. 文件上传失败
- 检查 Vercel 函数执行时间限制
- 对于大文件，考虑增加超时设置

### 3. 环境变量配置
- 确保所有环境变量都正确设置
- 重新部署项目以应用新的环境变量

## 本地开发与部署对比

| 环境 | 前端 URL | 后端 URL |
|------|----------|----------|
| 本地 | http://localhost:5173 | http://localhost:3001 |
| 部署 | https://your-frontend.vercel.app | https://your-backend.vercel.app |

## 技术支持

如果遇到部署问题：
1. 查看 Vercel 文档：[Vercel Documentation](https://vercel.com/docs)
2. 检查项目日志获取详细错误信息
3. 确保所有依赖已正确安装
