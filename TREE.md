# 小马优学 · 项目目录树

> 生成于 2026-07-10。命令：`Get-ChildItem -Recurse | Where-Object { !$_.PSIsContainer -or ($_.GetFileSystemInfos().Count -gt 0) }`

```
D:\pony-smart-edu
├── README.md
├── .gitignore
├── docker-compose.yml
│
├── docs\                                         全套文档
│   ├── README.md
│   ├── architecture.md
│   ├── ai-integration.md
│   ├── deployment.md
│   ├── api-reference.md
│   └── database.md
│
├── backend\                                      NestJS 后端
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.build.json
│   ├── nest-cli.json
│   ├── .env.example
│   ├── .eslintrc.js
│   ├── .prettierrc
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── CONFIG.md
│   └── src\
│       ├── main.ts
│       ├── app.module.ts
│       ├── config\                               配置层
│       │   ├── index.ts
│       │   ├── app.config.ts
│       │   ├── database.config.ts
│       │   ├── redis.config.ts
│       │   └── jwt.config.ts
│       ├── common\                               通用层
│       │   ├── crypto\
│       │   │   ├── crypto.module.ts
│       │   │   └── crypto.service.ts            AES-256-GCM 加密
│       │   ├── dto\page.dto.ts
│       │   ├── decorators\
│       │   │   ├── roles.decorator.ts
│       │   │   └── current-user.decorator.ts
│       │   ├── filters\global-exception.filter.ts
│       │   ├── guards\
│       │   │   ├── jwt-auth.guard.ts
│       │   │   └── roles.guard.ts
│       │   ├── interceptors\transform.interceptor.ts
│       │   └── response.ts
│       ├── database\
│       │   ├── data-source.ts
│       │   ├── migrations\
│       │   │   ├── 1700000000000-InitSchema.sql
│       │   │   └── 1700000000000-InitSchema.ts
│       │   └── seeds\index.ts                    种子数据
│       └── modules\                              业务模块
│           ├── auth\
│           │   ├── auth.module.ts
│           │   ├── auth.controller.ts
│           │   ├── jwt.strategy.ts
│           │   ├── token.service.ts
│           │   └── dto\auth.dto.ts
│           ├── user\
│           │   ├── user.module.ts
│           │   ├── admin-users.controller.ts
│           │   ├── entities\
│           │   │   ├── user.entity.ts
│           │   │   └── audit-log.entity.ts
│           │   └── dto\admin-user.dto.ts
│           ├── student\
│           │   ├── student.module.ts
│           │   ├── student.controller.ts
│           │   ├── entities\student-profile.entity.ts
│           │   └── dto\student.dto.ts
│           ├── ai\                               AI 适配层
│           │   ├── ai.module.ts
│           │   ├── ai.service.ts
│           │   ├── ai-provider.factory.ts
│           │   ├── entities\ai-call-log.entity.ts
│           │   └── providers\
│           │       ├── ai-provider.interface.ts
│           │       ├── openai-compatible.provider.ts
│           │       └── wenxin.provider.ts
│           ├── ai-config\                        管理后台 AI 配置
│           │   ├── ai-config.module.ts
│           │   ├── ai-config.controller.ts
│           │   ├── entities\ai-provider-config.entity.ts
│           │   └── dto\ai-provider.dto.ts
│           ├── chat\
│           │   ├── chat.module.ts
│           │   ├── chat.controller.ts
│           │   ├── entities\
│           │   │   ├── chat-session.entity.ts
│           │   │   └── chat-message.entity.ts
│           │   └── dto\chat.dto.ts
│           ├── knowledge\
│           │   ├── knowledge.module.ts
│           │   ├── knowledge.controller.ts
│           │   ├── entities\knowledge-point.entity.ts
│           │   └── dto\knowledge.dto.ts
│           ├── exercise\
│           │   ├── exercise.module.ts
│           │   ├── exercise.controller.ts
│           │   ├── entities\
│           │   │   ├── exercise.entity.ts
│           │   │   └── wrong-book.entity.ts
│           │   └── dto\exercise.dto.ts
│           ├── progress\
│           │   ├── progress.module.ts
│           │   ├── progress.controller.ts
│           │   └── entities\learning-progress.entity.ts
│           ├── upload\
│           │   ├── upload.module.ts
│           │   └── upload.controller.ts
│           ├── analytics\
│           │   ├── analytics.module.ts
│           │   └── analytics.controller.ts
│           └── notification\
│               ├── notification.module.ts
│               └── notification.service.ts
│
├── mobile\                                       Flutter 学生端
│   ├── pubspec.yaml
│   ├── analysis_options.yaml
│   ├── README.md
│   ├── android\                                  Android 平台
│   │   ├── build.gradle
│   │   ├── settings.gradle
│   │   ├── gradle.properties
│   │   ├── gradle\wrapper\gradle-wrapper.properties
│   │   └── app\
│   │       ├── build.gradle
│   │       └── src\main\
│   │           ├── AndroidManifest.xml
│   │           ├── kotlin\com\pony\smartedu\MainActivity.kt
│   │           └── res\
│   │               ├── drawable\launch_background.xml
│   │               ├── values\colors.xml
│   │               ├── values\strings.xml
│   │               ├── values\styles.xml
│   │               └── xml\network_security_config.xml
│   ├── ios\                                     iOS 平台
│   │   ├── Podfile
│   │   └── Runner\
│   │       ├── AppDelegate.swift
│   │       ├── Info.plist
│   │       ├── Runner.entitlements
│   │       ├── Assets.xcassets\AppIcon.appiconset\Contents.json
│   │       ├── Assets.xcassets\Contents.json
│   │       └── Base.lproj\
│   │           ├── LaunchScreen.storyboard
│   │           └── Main.storyboard
│   └── lib\
│       ├── main.dart
│       ├── core\
│       │   ├── constants\app_constants.dart
│       │   ├── theme\
│       │   │   ├── app_tokens.dart               设计 Token
│       │   │   └── app_theme.dart                Material 3 主题
│       │   ├── storage\
│       │   │   ├── storage_service.dart
│       │   │   └── secure_storage.dart
│       │   ├── network\api_client.dart           Dio + 拦截器
│       │   ├── api\api_services.dart
│       │   ├── models\models.dart
│       │   ├── auth\auth_controller.dart         Riverpod 鉴权
│       │   └── router\app_router.dart
│       └── features\
│           ├── splash\splash_page.dart
│           ├── onboarding\onboarding_page.dart
│           ├── auth\
│           │   ├── login_page.dart
│           │   └── register_page.dart
│           ├── home\
│           │   ├── home_page.dart
│           │   └── widgets\
│           │       ├── dashboard_header.dart
│           │       ├── today_focus_section.dart
│           │       ├── quick_actions_section.dart
│           │       └── radar_section.dart
│           ├── chat\chat_page.dart
│           ├── learning\learning_page.dart
│           ├── exercise\exercise_page.dart
│           └── profile\profile_page.dart
│
└── admin\                                        React 管理后台
    ├── package.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    ├── vite.config.ts
    ├── index.html
    ├── .env.example
    ├── .gitignore
    ├── README.md
    ├── public\logo.svg
    └── src\
        ├── main.tsx
        ├── App.tsx
        ├── styles\global.css
        ├── api\
        │   ├── http.ts
        │   └── index.ts
        ├── store\auth.ts                         zustand
        ├── layouts\MainLayout.tsx
        └── pages\
            ├── login\index.tsx
            ├── dashboard\index.tsx
            ├── users\index.tsx
            ├── students\index.tsx
            ├── ai-config\index.tsx               ★ 密钥加密管理
            ├── knowledge\index.tsx
            ├── exercise\index.tsx
            ├── chat-logs\index.tsx
            ├── analytics\index.tsx
            └── settings\index.tsx
```

## 文件统计

| 端 | 文件数（不含 lock/node_modules/build） |
|---|---|
| 后端 TypeScript | 60+ |
| 移动端 Dart + 平台 | 40+ |
| 管理后台 TS/TSX | 25+ |
| 文档 Markdown | 7 |
| **合计** | **130+** |

> 此为骨架 + 关键业务实现，可直接 `npm install` 后 `npm run dev` 跑通。要上线还需按 `docs/deployment.md` 完成签名/备案/安全加固。