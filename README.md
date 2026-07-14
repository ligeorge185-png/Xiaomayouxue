# 小马优学 · 管理后台

React 18 + TypeScript + Vite + Ant Design 5。

## 启动

```bash
cp .env.example .env
npm install
npm run dev   # http://localhost:5173
```

## 构建

```bash
npm run build
npm run preview
```

## 默认账号

- 手机号：`13800000000`
- 密码：`admin123`

> 首次登录后请立即修改密码。

## 关键功能

| 页面 | 路径 | 说明 |
|---|---|---|
| 登录 | /login | JWT 鉴权 |
| 运营总览 | /dashboard | 用户/调用量/成功率/趋势 |
| 用户管理 | /users | 增删改查、搜索筛选、角色/状态 |
| 学员管理 | /students | 学员画像（占位，可在用户管理中下钻） |
| AI 配置 | /ai-config | **多厂商密钥加密托管**，连通性测试 |
| 知识点 | /knowledge | 知识点图谱 |
| 题库 | /exercise | 选择/填空/简答/论述 |
| 对话日志 | /chat-logs | 占位 |
| 数据分析 | /analytics | ECharts 多维图表 |
| 系统设置 | /settings | 演示页 |

## AI 配置安全设计

- 后端使用 `APP_MASTER_KEY` 派生 AES-256-GCM 加密，落库字段为 `apiKeyEncrypted`
- 列表接口仅返回 `apiKeyMasked`（如 `****-****-****-abcdef123456`）
- 创建/更新 API Key 才会上传明文，写入后立即被加密并从内存丢弃
- 前端绝不接触明文 Key，与 Git 仓库零泄露风险

## 目录结构

```
src/
├── api/          # Axios + 各业务 API
├── layouts/      # 主布局（侧边栏 + 顶栏）
├── pages/        # 页面
├── store/        # zustand
├── styles/       # 全局样式
├── App.tsx       # 路由
└── main.tsx      # 入口
```