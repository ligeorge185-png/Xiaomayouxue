# 🚀 小马优学 · 5 分钟快速启动

## 0. 前置依赖

| 工具 | 版本 | 检查命令 |
|---|---|---|
| Node.js | >= 20 | `node -v` |
| npm | >= 10 | `npm -v` |
| Flutter | >= 3.22 | `flutter --version` |
| MySQL | 8.0+ | `mysql --version` |
| Redis | 7.0+ | `redis-cli -v` |
| Docker Desktop | 任意 | `docker -v` |

> 没有 Docker 也可以手动跑后端 + MySQL + Redis。

---

## 1. 一键 Docker 体验（最快）

```powershell
# 进入项目根
cd D:\pony-smart-edu

# 生成主密钥（base64 32 字节）
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
# 把输出复制下来

# 设置环境变量
$env:APP_MASTER_KEY = "<上面那串>"
$env:JWT_SECRET = "pony_jwt_$(Get-Random)"
$env:JWT_REFRESH_SECRET = "pony_refresh_$(Get-Random)"

# 启动
docker compose up -d

# 看后端日志
docker compose logs -f backend
# 看到 🚀 Server listening on http://localhost:3000 即成功
```

打开浏览器：
- API 文档：http://localhost:3000/docs
- 管理后台：需要单独启动（见 §3）

---

## 2. 后端手动启动

```powershell
cd D:\pony-smart-edu\backend
copy .env.example .env
notepad .env
# 修改：
#   APP_MASTER_KEY=<base64 32 字节>
#   DB_PASSWORD=你的 MySQL 密码
#   REDIS_PASSWORD=你的 Redis 密码

# 装依赖
npm install --legacy-peer-deps

# 创建数据库（MySQL 客户端执行）
mysql -uroot -p -e "CREATE DATABASE IF NOT EXISTS pony_smart_edu DEFAULT CHARSET utf8mb4;"

# 初始化（手动执行 SQL，文件已写好）
mysql -uroot -p pony_smart_edu < src\database\migrations\1700000000000-InitSchema.sql

# 跑种子
npm run seed

# 启动开发模式
npm run start:dev
# 看到 🚀 Server listening on http://localhost:3000 即成功
```

访问 http://localhost:3000/docs 看 Swagger 文档。

---

## 3. 管理后台

```powershell
cd D:\pony-smart-edu\admin
copy .env.example .env
npm install
npm run dev
# 打开 http://localhost:5173
# 默认账号：13800000000 / admin123
```

首次登录后：
1. 左侧菜单「AI 配置」
2. 新增厂商（如 openai）
3. 填入 API Key → 保存（后端自动加密）
4. 点 ⚡ 测试连通性

---

## 4. Flutter 学生端

```powershell
cd D:\pony-smart-edu\mobile
flutter pub get

# 启动（iOS 模拟器 / Android 模拟器 / 真机任选）
flutter run

# 自定义 API 地址
flutter run --dart-define=API_BASE_URL=http://你的电脑IP:3000/api
```

> 真机调试时，把 `localhost` 改成电脑的局域网 IP（如 `192.168.1.100:3000`）。

---

## 5. 端到端体验流程

1. **后端启动** → `:3000` 健康
2. **管理后台** → 用超管登录
3. **管理后台** → AI 配置 → 录入 OpenAI Key
4. **学生端** → 启动后注册或登录
   - 开发环境验证码直接填 `000000` 即可
   - 示例账号：`13900000001 / test123`（由 seed 创建）
5. **首页 Dashboard** → 看今日任务
6. **AI 辅导** → 问 "125+378=?"
7. **学习中心** → 看知识点
8. **练习中心** → 智能组卷做题

---

## 6. 常见问题速查

| 现象 | 解决 |
|---|---|
| 启动报 "APP_MASTER_KEY is required" | 检查 .env 里 APP_MASTER_KEY 是否 base64 32 字节 |
| AI 调用 50010 未配置 | 后台「AI 配置」录入厂商 |
| 学生端登录后白屏 | 确认 API_BASE_URL 正确、HTTPS 证书有效 |
| MySQL 中文乱码 | 连接串加 `charset=utf8mb4` |
| Flutter 找不到屏宽适配 | 把 `flutter_screenutil` 改回 5.x 或移除 |
| 管理后台 401 | 重新登录；Token 失效 |

---

## 7. 上线

参考 `docs\deployment.md`：
- 后端用 PM2 / Docker 部署
- 管理后台 dist/ 目录上 CDN
- 学生端用 Xcode / Android Studio 打包
- 必备：HTTPS、主密钥轮换、数据库备份、监控告警