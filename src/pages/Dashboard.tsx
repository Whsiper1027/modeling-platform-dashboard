import { models, dataTables } from '../data/mockData';
import { Users, Database, Activity, TrendingUp, Cpu, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

// 统计卡片组件
function StatCard({ title, value, icon: Icon, gradient, trend, trendValue }: {
  title: string;
  value: number | string;
  icon: any;
  gradient: string;
  trend?: string;
  trendValue?: 'up' | 'down';
}) {
  return (
    <div className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 overflow-hidden card-hover">
      {/* 背景渐变装饰 */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-10 rounded-bl-full transition-transform group-hover:scale-110`} />

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${gradient} shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          {trend && (
            <span className={`flex items-center gap-1 text-sm font-medium ${
              trendValue === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              <ArrowUpRight className={`w-4 h-4 ${trendValue === 'down' ? 'rotate-180' : ''}`} />
              {trend}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
      </div>
    </div>
  );
}

// 图表卡片组件
function ChartCard({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
      <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
        <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full" />
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function Dashboard() {
  // 统计数据（模拟）
  const totalUsers = 4000;
  const weeklyActiveUsers = 200;
  const weeklyNewUsers = 20;
  const totalTables = 600;
  const weeklyNewTables = 2;
  const totalOperators = 100;
  const totalModels = 40000;
  const weeklyNewModels = 210;

  // 广东 21 个地市数据（模拟）
  const guangdongCities = [
    { city: '广州', users: 850, models: 1200 },
    { city: '深圳', users: 920, models: 1450 },
    { city: '珠海', users: 180, models: 260 },
    { city: '汕头', users: 150, models: 190 },
    { city: '佛山', users: 320, models: 480 },
    { city: '韶关', users: 95, models: 120 },
    { city: '湛江', users: 180, models: 240 },
    { city: '肇庆', users: 110, models: 150 },
    { city: '江门', users: 140, models: 200 },
    { city: '茂名', users: 160, models: 210 },
    { city: '惠州', users: 220, models: 320 },
    { city: '梅州', users: 85, models: 100 },
    { city: '汕尾', users: 70, models: 90 },
    { city: '河源', users: 60, models: 75 },
    { city: '阳江', users: 75, models: 95 },
    { city: '清远', users: 90, models: 110 },
    { city: '东莞', users: 380, models: 560 },
    { city: '中山', users: 200, models: 290 },
    { city: '潮州', users: 65, models: 80 },
    { city: '揭阳', users: 100, models: 130 },
    { city: '云浮', users: 50, models: 60 },
  ];

  // 模型累积趋势数据
  const modelTrendData = [
    { month: '01 月', count: 5000 },
    { month: '02 月', count: 8000 },
    { month: '03 月', count: 12000 },
    { month: '04 月', count: 18000 },
    { month: '05 月', count: 25000 },
    { month: '06 月', count: 33000 },
    { month: '07 月', count: 40000 },
  ];

  // 热门数据表 TOP5
  const tableReferencedData = [
    { name: '人员基本信息表', '引用次数': 18 },
    { name: '案件信息表', '引用次数': 22 },
    { name: '企业工商信息', '引用次数': 12 },
    { name: '资金流水表', '引用次数': 10 },
    { name: '吸毒人员库', '引用次数': 15 },
  ];

  // 模型运行次数排行
  const modelRunData = [...models]
    .sort((a, b) => b.runCount - a.runCount)
    .slice(0, 5)
    .map(m => ({
      name: m.name.length > 10 ? m.name.slice(0, 10) + '...' : m.name,
      '运行次数': m.runCount
    }));

  // 渐变色定义
  const gradientColors = {
    blue: 'bg-gradient-to-br from-blue-500 to-blue-600',
    cyan: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
    green: 'bg-gradient-to-br from-green-500 to-green-600',
    indigo: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-600',
    orange: 'bg-gradient-to-br from-orange-500 to-orange-600',
  };

  // 图表配色
  const chartColors = {
    primary: '#6366f1',
    secondary: '#8b5cf6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#06b6d4',
  };

  const barGradientDefs = (
    <defs>
      <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.8} />
        <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.3} />
      </linearGradient>
      <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.8} />
        <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.3} />
      </linearGradient>
      <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#10B981" stopOpacity={0.8} />
        <stop offset="100%" stopColor="#10B981" stopOpacity={0.3} />
      </linearGradient>
    </defs>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="总用户数"
          value={totalUsers.toLocaleString()}
          icon={Users}
          gradient={gradientColors.blue}
          trend={`+${weeklyNewUsers}`}
          trendValue="up"
        />
        <StatCard
          title="本周活跃用户"
          value={`${weeklyActiveUsers}`}
          icon={Users}
          gradient={gradientColors.cyan}
        />
        <StatCard
          title="公共数据表"
          value={totalTables}
          icon={Database}
          gradient={gradientColors.green}
          trend={`+${weeklyNewTables}`}
          trendValue="up"
        />
        <StatCard
          title="公共算子"
          value={totalOperators}
          icon={Cpu}
          gradient={gradientColors.indigo}
        />
        <StatCard
          title="模型总数"
          value={totalModels.toLocaleString()}
          icon={Activity}
          gradient={gradientColors.purple}
          trend={`+${weeklyNewModels}`}
          trendValue="up"
        />
      </div>

      {/* 广东 21 个地市用户数、模型数柱状图 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="广东地市用户数分布">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={guangdongCities}>
              {barGradientDefs}
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="city" tick={{ fontSize: 10 }} interval={0} angle={-45} textAnchor="end" height={60} stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="users" fill="url(#blueGradient)" name="用户数" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="广东地市模型数分布">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={guangdongCities}>
              {barGradientDefs}
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="city" tick={{ fontSize: 10 }} interval={0} angle={-45} textAnchor="end" height={60} stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="models" fill="url(#purpleGradient)" name="模型数" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* 模型累积趋势 & 热门数据表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="模型累积趋势">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={modelTrendData}>
              <defs>
                <linearGradient id="countGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              />
              <Area type="monotone" dataKey="count" stroke="#6366f1" fill="url(#countGradient)" strokeWidth={3} name="累积模型数" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="热门数据表 TOP5">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tableReferencedData}>
              {barGradientDefs}
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="引用次数" fill="url(#greenGradient)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* 模型运行排行 */}
      <ChartCard title="模型活跃度 TOP5">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={modelRunData}>
            {barGradientDefs}
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
            <Bar dataKey="运行次数" radius={[4, 4, 0, 0]}>
              {modelRunData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={[chartColors.primary, chartColors.secondary, chartColors.success, chartColors.warning, chartColors.danger][index % 5]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
