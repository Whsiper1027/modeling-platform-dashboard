import { models, dataTables } from '../data/mockData';
import { Users, Database, Activity, TrendingUp, Cpu } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';

// 统计卡片组件
function StatCard({ title, value, icon: Icon, color, trend }: { title: string; value: number | string; icon: any; color: string; trend?: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
          {trend && <p className="text-sm text-green-600 mt-2 flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            {trend}
          </p>}
        </div>
        <div className={`p-4 rounded-full ${color}`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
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

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

  return (
    <div className="space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="总用户数"
          value={totalUsers.toLocaleString()}
          icon={Users}
          color="bg-blue-500"
          trend={`本周新增 ${weeklyNewUsers} 人`}
        />
        <StatCard
          title="本周活跃用户"
          value={`${weeklyActiveUsers} 人`}
          icon={Users}
          color="bg-cyan-500"
        />
        <StatCard
          title="公共数据表数量"
          value={totalTables}
          icon={Database}
          color="bg-green-500"
          trend={`本周新增 ${weeklyNewTables}`}
        />
        <StatCard
          title="公共算子数"
          value={totalOperators}
          icon={Cpu}
          color="bg-indigo-500"
        />
        <StatCard
          title="模型数量"
          value={totalModels.toLocaleString()}
          icon={Activity}
          color="bg-purple-500"
          trend={`本周新增 ${weeklyNewModels}`}
        />
      </div>

      {/* 广东 21 个地市用户数、模型数柱状图 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 用户数分布 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">广东地市用户数分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={guangdongCities}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" tick={{ fontSize: 10 }} interval={0} angle={-45} textAnchor="end" height={60} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#3B82F6" name="用户数" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 模型数分布 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">广东地市模型数分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={guangdongCities}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" tick={{ fontSize: 10 }} interval={0} angle={-45} textAnchor="end" height={60} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="models" fill="#8B5CF6" name="模型数" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 模型累积趋势 & 热门数据表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 模型累积趋势 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">模型累积趋势</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={modelTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#3B82F6" name="累积模型数" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 热门数据表 TOP5 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">热门数据表 TOP5</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tableReferencedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="引用次数" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 模型运行排行 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">模型活跃度 TOP5</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={modelRunData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="运行次数" fill="#8B5CF6">
              {modelRunData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
