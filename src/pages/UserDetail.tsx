import { useParams, useNavigate } from 'react-router-dom';
import { userProfiles, dataAuthorizations, models, dataTables } from '../data/mockData';
import { User, Calendar, Activity, Database, TrendingUp, Clock, Shield, PlayCircle, ArrowLeft, Crown } from 'lucide-react';

export default function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = userProfiles.find(u => u.id === id);

  if (!user) {
    return (
      <div className="text-center py-12 text-gray-500">
        <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p>用户不存在</p>
      </div>
    );
  }

  const userAuthorizations = dataAuthorizations.filter(a => a.userId === user.id);
  const userModels = models.filter(m => m.ownerId === user.id);

  // 统计卡片数据
  const stats = [
    { label: '操作次数', value: user.operationCount, icon: Activity, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50' },
    { label: '登录天数', value: user.loginDays, icon: Calendar, color: 'from-green-500 to-green-600', bg: 'bg-green-50' },
    { label: '模型数', value: user.modelCount, icon: TrendingUp, color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50' },
    { label: '数据表', value: user.dataTableCount, icon: Database, color: 'from-orange-500 to-orange-600', bg: 'bg-orange-50' },
    { label: '公共算子', value: user.publicOperatorCount, icon: Shield, color: 'from-cyan-500 to-cyan-600', bg: 'bg-cyan-50' },
    { label: '已授权数据', value: userAuthorizations.length, icon: Database, color: 'from-indigo-500 to-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 返回按钮 */}
      <button
        onClick={() => navigate('/users')}
        className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        返回用户列表
      </button>

      {/* 用户头部 */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
              {user.role === '管理员' && <Crown className="w-6 h-6 text-red-500" />}
              <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                user.role === '管理员' ? 'bg-red-50 text-red-700' :
                user.role === '二级管理员' ? 'bg-orange-50 text-orange-700' :
                'bg-gray-50 text-gray-700'
              }`}>
                {user.role}
              </span>
            </div>
            <p className="text-gray-500 mt-2">{user.organization} - {user.policeType}</p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                账号创建：{user.accountCreatedAt}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                最后登录：{user.lastLoginAt}
              </span>
            </div>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className={`${stat.bg} rounded-xl p-4 text-center card-hover`}>
                <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-2 shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 数据使用情况 */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full" />
          数据使用情况
        </h2>
        {userAuthorizations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">数据表名称</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">授权时间</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">截止时间</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">授权范围</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">引用次数</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {userAuthorizations.map((auth) => {
                  const table = dataTables.find(t => t.id === auth.tableId);
                  return (
                    <tr key={auth.id} className="group hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <span
                          className="font-medium text-gray-800 hover:text-indigo-600 hover:underline cursor-pointer"
                          onClick={() => table && navigate(`/tables/${table.id}`)}
                        >
                          {auth.tableName}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{auth.authorizedAt}</td>
                      <td className="py-3 px-4 text-gray-600">{auth.expiresAt}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                          auth.permissionScope === '全省'
                            ? 'bg-purple-50 text-purple-700'
                            : 'bg-orange-50 text-orange-700'
                        }`}>
                          {auth.permissionScope}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5 text-sm text-gray-600">
                          <TrendingUp className="w-4 h-4 text-purple-400" />
                          <span className="font-medium">{auth.referencedCount}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">暂无数据使用记录</p>
        )}
      </div>

      {/* 公共算子使用情况 */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
          公共算子使用情况
        </h2>
        {userAuthorizations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">算子名称</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">授权时间</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">被模型引用次数</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {userAuthorizations.map((auth) => {
                  const table = dataTables.find(t => t.id === auth.tableId);
                  return (
                    <tr key={auth.id} className="group hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div
                          className="flex items-center gap-2 cursor-pointer"
                          onClick={() => table && navigate(`/tables/${table.id}`)}
                        >
                          <Shield className="w-4 h-4 text-purple-400" />
                          <span className="font-medium text-gray-800 hover:text-indigo-600">{auth.tableName} 算子</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{auth.authorizedAt}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5 text-sm text-gray-600">
                          <TrendingUp className="w-4 h-4 text-purple-400" />
                          <span className="font-medium">{auth.referencedCount}</span> 次
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">暂无公共算子使用记录</p>
        )}
      </div>

      {/* 模型创建情况 */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-orange-500 to-red-500 rounded-full" />
          模型创建情况
        </h2>
        {userModels.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">模型名称</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">创建时间</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">更新策略</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">运行次数</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">输入/输出表</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">最后运行</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {userModels.map((model) => (
                  <tr key={model.id} className="group hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => navigate(`/models/${model.id}`)}
                      >
                        <Activity className="w-4 h-4 text-purple-400" />
                        <span className="font-medium text-gray-800 hover:text-indigo-600">{model.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{model.createdAt}</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1.5 bg-gray-50 text-gray-700 rounded-full text-xs font-medium">
                        {model.updateStrategy}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <PlayCircle className="w-4 h-4 text-orange-400" />
                        <span className="font-medium">{model.runCount}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      输入 {model.inputTableCount} / 输出 {model.outputTableCount}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <Clock className="w-4 h-4 text-gray-400" />
                        {model.lastRunAt}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">暂无模型创建记录</p>
        )}
      </div>
    </div>
  );
}
