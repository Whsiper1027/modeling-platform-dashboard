import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Database, Activity, Sparkles } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '总览', icon: LayoutDashboard },
    { path: '/users', label: '用户', icon: Users },
    { path: '/tables', label: '数据表', icon: Database },
    { path: '/models', label: '模型', icon: Activity },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* 侧边栏 */}
      <aside className="w-72 glass border-r border-white/20 shadow-xl flex flex-col">
        {/* Logo 区域 */}
        <div className="p-6 border-b border-gray-200/50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text">建模平台</h1>
              <p className="text-xs text-gray-500">数据分析与建模系统</p>
            </div>
          </div>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30'
                    : 'text-gray-600 hover:bg-white/80 hover:shadow-md'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-indigo-500'
                }`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 底部信息 */}
        <div className="shrink-0 p-4 border-t border-gray-200/50">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
            <p className="text-xs text-gray-600 font-medium">数据分析可视化</p>
            <p className="text-xs text-gray-400 mt-1">让数据更有价值</p>
          </div>
        </div>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 overflow-auto">
        {/* 头部 */}
        <header className="glass border-b border-white/20 shadow-sm">
          <div className="px-8 py-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {navItems.find(item => item.path === location.pathname)?.label}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {location.pathname === '/' && '查看平台整体数据统计'}
                {location.pathname === '/users' && '管理系统用户信息'}
                {location.pathname === '/tables' && '查看数据表详情'}
                {location.pathname === '/models' && '管理AI 模型'}
                {location.pathname?.includes('/users/') && '用户详细信息'}
                {location.pathname?.includes('/tables/') && '数据表详细信息'}
                {location.pathname?.includes('/models/') && '模型详细信息'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* 内容区域 */}
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
