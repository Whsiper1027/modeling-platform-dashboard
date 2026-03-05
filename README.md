# 建模平台使用情况展示系统

基于 XMind 思维导图内容构建的建模平台运维展示系统。

## 技术栈

- **React 19** + **TypeScript**
- **Vite** - 构建工具
- **Tailwind CSS** - 样式
- **Recharts** - 图表库
- **React Router** - 路由管理
- **Lucide Icons** - 图标库

## 功能模块

### 1. 总览仪表盘 (`/`)
- 统计卡片：用户数、数据表、模型数、运行次数、数据总量、活跃用户
- 用户角色分布饼图
- 警种分布饼图
- 模型累积趋势线图
- 热门数据表 TOP5 柱状图
- 模型活跃度 TOP5
- 最近运行记录表格

### 2. 用户档案 (`/users`)
- 用户列表卡片展示
- 搜索功能（姓名、组织、警种）
- 用户详情页面 (`/users/:id`)
  - 个人基本信息
  - 统计数据概览
  - 数据授权情况
  - 个人算子列表

### 3. 数据表档案 (`/tables`)
- 数据表列表表格
- 搜索和筛选（按警种）
- 显示字段：名称、警种、更新策略、数据量、授权人数、引用次数、权限范围、更新时间

### 4. 模型档案 (`/models`)
- 模型列表（可点击查看详情）
- 搜索功能
- 模型详情侧边栏
  - 基本信息
  - 输入/输出表数量
  - 运行统计
  - 最近运行记录

### 5. 导出记录 (`/exports`)
- 数据导出历史表格
- 显示字段：数据表、导出时间、数据量、导出人、状态

## 项目结构

```
modeling-platform-dashboard/
├── src/
│   ├── components/
│   │   └── Layout.tsx         # 主布局（侧边栏 + 内容区）
│   ├── data/
│   │   └── mockData.ts        # 静态演示数据
│   ├── pages/
│   │   ├── Dashboard.tsx      # 总览仪表盘
│   │   ├── Users.tsx          # 用户列表
│   │   ├── UserDetail.tsx     # 用户详情
│   │   ├── Tables.tsx         # 数据表列表
│   │   ├── Models.tsx         # 模型列表
│   │   └── Exports.tsx        # 导出记录
│   ├── types/
│   │   └── index.ts           # TypeScript 类型定义
│   ├── App.tsx                # 应用入口（路由配置）
│   ├── index.css              # 全局样式
│   └── main.tsx               # React 入口
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 开发

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:5173/

### 构建生产版本
```bash
npm run build
```

## 数据对接

当前使用的是 `src/data/mockData.ts` 中的静态演示数据。

对接真实数据时，需要：

1. 修改 `src/data/mockData.ts` 为 API 调用
2. 创建 `src/api/` 目录，添加 API 请求函数
3. 在页面中使用 `useEffect` 和 `useState` 获取和存储数据
4. 添加加载状态和错误处理

## 从 XMind 到系统

本项目的数据结构来自 `../myagents_files/建模平台使用情况.xmind` 思维导图，已转换为：
- `src/types/index.ts` - 类型定义
- `src/data/mockData.ts` - 演示数据
- Markdown 文档 `../myagents_files/建模平台使用情况.md`

---

*Built with ❤️ using React + TypeScript + Tailwind CSS*
