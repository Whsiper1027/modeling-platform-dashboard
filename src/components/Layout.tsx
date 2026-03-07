import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Database, Activity, Search, Bell, ChevronRight, Folder, FolderOpen } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '总览', icon: LayoutDashboard },
    { path: '/users', label: '用户', icon: Users },
    { path: '/tables', label: '数据表', icon: Database },
    { path: '/models', label: '模型', icon: Activity },
  ];

  // 模拟警种分类数据
  const policeTypes = [
    { id: 'xz', name: '刑侦', count: 12 },
    { id: 'jz', name: '经侦', count: 8 },
    { id: 'jd', name: '禁毒', count: 5 },
    { id: 'za', name: '治安', count: 15 },
    { id: 'wa', name: '网安', count: 10 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* 顶部导航栏 */}
      <header className="h-16 bg-gradient-to-r from-blue-900 to-blue-800 shadow-lg flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">公安大数据建模平台</h1>
              <p className="text-xs text-blue-200">Public Security Data Modeling Platform</p>
            </div>
          </div>

          {/* 导航菜单 */}
          <nav className="flex items-center gap-1 ml-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* 右侧工具栏 */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
            <input
              type="text"
              placeholder="搜索模型、数据表..."
              className="w-64 pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
          </div>
          <button className="relative p-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-white/20">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-white font-medium">管理员</span>
          </div>
        </div>
      </header>

      {/* 主体内容 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧边栏 - 警种分类 */}
        <aside className="w-56 bg-white border-r border-gray-200 overflow-y-auto shrink-0">
          <div className="p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">警种分类</h3>
            <nav className="space-y-1">
              <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium bg-blue-50 text-blue-700">
                <span className="flex items-center gap-2">
                  <FolderOpen className="w-4 h-4" />
                  全部模型
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
              {policeTypes.map((type) => (
                <button
                  key={type.id}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Folder className="w-4 h-4 text-gray-400" />
                    {type.name}
                  </span>
                  <span className="text-xs text-gray-400">{type.count}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="px-4 py-4 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">快捷访问</h3>
            <nav className="space-y-1">
              <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                <Activity className="w-4 h-4 text-purple-500" />
                我的模型
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                <Database className="w-4 h-4 text-green-500" />
                授权数据
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                <Users className="w-4 h-4 text-blue-500" />
                协作共享
              </button>
            </nav>
          </div>
        </aside>

        {/* 主内容区 */}
        <main className="flex-1 overflow-auto bg-gray-100">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
