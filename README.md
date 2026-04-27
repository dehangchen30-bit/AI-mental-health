# 心理健康AI助手

一个基于 Vue 3 + Vite 构建的心理健康AI助手应用，为用户提供便捷的心理健康咨询和情绪管理服务。

## 功能特性

- **AI 智能咨询**：与AI助手进行实时对话，获取心理健康建议和支持
- **情绪日记**：记录每日情绪状态，跟踪情绪变化趋势
- **情绪分析**：基于对话内容进行情绪分析，提供个性化建议
- **用户认证**：完整的用户注册和登录系统

## 技术栈

- **前端框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **路由管理**：Vue Router
- **UI 组件库**：Element Plus
- **Markdown 渲染**：markdown-it
- **样式预处理**：SCSS

## 项目结构

```
src/
├── api/              # API 接口封装
├── assets/          # 静态资源
├── components/      # 公共组件
│   ├── AuthLayout.vue       # 认证页面布局
│   ├── FrontendLayout.vue   # 前台页面布局
│   └── ...
├── config/          # 配置文件
├── router/          # 路由配置
├── stores/          # 状态管理
├── utils/           # 工具函数
└── views/           # 页面组件
    ├── consultation.vue     # AI咨询页面
    ├── emotionDiary.vue     # 情绪日记页面
    ├── home.vue             # 首页
    └── ...
```

## 开发命令

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 页面路由

| 路径                | 描述          | 权限  |
| ----------------- | ----------- | --- |
| `/auth/login`     | 登录页面        | 公开  |
| `/auth/register`  | 注册页面        | 公开  |
| `/`               | 首页 → 自动跳转登录 | -   |
| `/consultation`   | AI咨询页面      | 需登录 |
| `/emotion-diary`  | 情绪日志页面      | 需登录 |
| `/knowledge`      | 知识文章列表      | 公开  |
| `/back/dashboard` | 后台管理仪表盘     | 管理员 |

## 响应式支持

应用支持多种设备访问：

- 桌面端 (Desktop)
- 平板设备 (Tablet)
- 移动端 (Mobile)

## 环境要求

- Node.js >= 16.x
- npm >= 8.x

## 许可证

MIT License
