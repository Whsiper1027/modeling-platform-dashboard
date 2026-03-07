import { models, dataTables } from '../data/mockData';
import { Users, Database, Activity, TrendingUp, Cpu, Server, Shield, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

// 统计卡片组件 - 按设计稿样式
function StatCard({ title, value, subtitle, icon: Icon, color }: {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: any;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center shrink-0`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">较上月</span>
          <span className="text-green-600 font-medium">+12.5%</span>
        </div>
      </div>
    </div>
  );
}

// 图表卡片组件
function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <h3 className="text-base font-semibold text-gray-800 mb-4">{title}</h3>
      {children}
    </div>
  );
}

// 模型卡片组件 - 按设计稿
function ModelCard({ model }: { model: any }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all hover:border-blue-300 cursor-pointer">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shrink-0">
          <Activity className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-gray-800 truncate">{model.name}</h4>
          <p className="text-xs text-gray-400 mt-0.5">{model.id}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs font-medium">
              {model.policeType}
            </span>
            <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded text-xs font-medium">
              {model.updateStrategy}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span>运行 {model.runCount} 次</span>
        <span>{model.lastRunAt}</span>
      </div>
    </div>
  );
}

// 数据表卡片组件
function TableCard({ table }: { table: any }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all hover:border-green-300 cursor-pointer">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shrink-0">
          <Database className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-gray-800 truncate">{table.name}</h4>
          <p className="text-xs text-gray-400 mt-0.5">{table.id}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs font-medium">
              {table.policeType}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span>数据量：{(table.dataVolume / 1000).toFixed(0)}K</span>
        <span>授权 {table.authorizedUserCount} 人</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  // 统计数据
  const stats = {
    totalUsers: 4000,
    weeklyActiveUsers: 200,
    totalTables: 600,
    totalModels: 40000,
    totalOperators: 100,
    weeklyNewModels: 210,
  };

  // 广东 21 个地市数据
  const guangdongCities = [
    { city: '广州', users: 850, models: 1200 },
    { city: '深圳', users: 920, models: 1450 },
    { city: '珠海', users: 180, models: 260 },
    { city: '佛山', users: 320, models: 480 },
    { city: '东莞', users: 380, models: 560 },
    { city: '中山', users: 200, models: 290 },
    { city: '惠州', users: 220, models: 320 },
  ];

  // 模型累积趋势
  const modelTrendData = [
    { month: '01 月', count: 5000 },
    { month: '02 月', count: 8000 },
    { month: '03 月', count: 12000 },
    { month: '04 月', count: 18000 },
    { month: '05 月', count: 25000 },
    { month: '06 月', count: 33000 },
    { month: '07 月', count: 40000 },
  ];

  // 热门数据表
  const tableReferencedData = [
    { name: '人员基本信息表', count: 18 },
    { name: '案件信息表', count: 22 },
    { name: '企业工商信息', count: 12 },
    { name: '资金流水表', count: 10 },
    { name: '吸毒人员库', count: 15 },
  ];

  // 模型运行排行
  const modelRunData = [...models]
    .sort((a, b) => b.runCount - a.runCount)
    .slice(0, 5)
    .map(m => ({
      name: m.name.length > 8 ? m.name.slice(0, 8) + '...' : m.name,
      count: m.runCount
    }));

  return (
    <div className="space-y-5 animate-fade-in">
      {/* 统计卡片区 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="总用户数"
          value={stats.totalUsers.toLocaleString()}
          subtitle="本周活跃 200 人"
          icon={Users}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard
          title="模型总数"
          value={stats.totalModels.toLocaleString()}
          subtitle={`本周新增 ${stats.weeklyNewModels}`}
          icon={Activity}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <StatCard
          title="公共数据表"
          value={stats.totalTables}
          subtitle="已授权 156 个"
          icon={Database}
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
        <StatCard
          title="公共算子"
          value={stats.totalOperators}
          subtitle="可用 89 个"
          icon={Cpu}
          color="bg-gradient-to-br from-orange-500 to-orange-600"
        />
      </div>

      {/* 地图和趋势图 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard title="广东地市模型分布">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={guangdongCities}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="city" tick={{ fontSize: 11 }} stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="models" fill="#3b5998" radius={[4, 4, 0, 0]} name="模型数" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="模型累积趋势">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={modelTrendData}>
              <defs>
                <linearGradient id="countGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b5998" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3b5998" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              />
              <Area type="monotone" dataKey="count" stroke="#3b5998" fill="url(#countGradient)" strokeWidth={2} name="累积模型数" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* 热门数据和模型排行 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard title="热门数据表 TOP5">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tableReferencedData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={100} stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="count" fill="#10b981" radius={[0, 4, 4, 0]} name="引用次数" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="模型运行次数 TOP5">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={modelRunData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="运行次数" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* 推荐模型和数据表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">推荐模型</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">查看全部</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {models.slice(0, 4).map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">热门数据表</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">查看全部</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dataTables.slice(0, 4).map((table) => (
              <TableCard key={table.id} table={table} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
