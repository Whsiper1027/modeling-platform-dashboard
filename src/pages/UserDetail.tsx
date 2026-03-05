import { useParams, useNavigate } from 'react-router-dom';
import { userProfiles, dataAuthorizations, models, dataTables } from '../data/mockData';
import { User, Calendar, Activity, Database, TrendingUp, Clock, Shield, PlayCircle } from 'lucide-react';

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

  return (
    <div className="space-y-6">
      {/* 用户头部 */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                user.role === '管理员' ? 'bg-red-100 text-red-700' :
                user.role === '二级管理员' ? 'bg-orange-100 text-orange-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {user.role}
              </span>
            </div>
            <p className="text-gray-500 mt-2">{user.organization} - {user.policeType}</p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                账号创建：{user.accountCreatedAt}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                最后登录：{user.lastLoginAt}
              </span>
            </div>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Activity className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold text-gray-800">{user.operationCount}</p>
            <p className="text-xs text-gray-500">操作次数</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Calendar className="w-6 h-6 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold text-gray-800">{user.loginDays}</p>
            <p className="text-xs text-gray-500">登录天数</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl font-bold text-gray-800">{user.modelCount}</p>
            <p className="text-xs text-gray-500">模型数</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Database className="w-6 h-6 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl font-bold text-gray-800">{user.dataTableCount}</p>
            <p className="text-xs text-gray-500">数据表</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Shield className="w-6 h-6 mx-auto mb-2 text-cyan-500" />
            <p className="text-2xl font-bold text-gray-800">{user.publicOperatorCount}</p>
            <p className="text-xs text-gray-500">公共算子</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Database className="w-6 h-6 mx-auto mb-2 text-indigo-500" />
            <p className="text-2xl font-bold text-gray-800">{userAuthorizations.length}</p>
            <p className="text-xs text-gray-500">已授权数据</p>
          </div>
        </div>
      </div>

      {/* 数据使用情况 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">数据使用情况</h2>
        {userAuthorizations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600">数据表名称</th>
                  <th className="text-left py-3 px-4 text-gray-600">授权时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">截止时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">授权范围</th>
                  <th className="text-left py-3 px-4 text-gray-600">引用次数</th>
                </tr>
              </thead>
              <tbody>
                {userAuthorizations.map((auth) => {
                  const table = dataTables.find(t => t.id === auth.tableId);
                  return (
                    <tr key={auth.id} className="border-b border-gray-100">
                      <td className="py-3 px-4">
                        <span
                          className="font-medium text-gray-800 hover:text-blue-600 hover:underline cursor-pointer"
                          onClick={() => table && navigate(`/tables/${table.id}`)}
                        >
                          {auth.tableName}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{auth.authorizedAt}</td>
                      <td className="py-3 px-4 text-gray-600">{auth.expiresAt}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          auth.permissionScope === '全省'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {auth.permissionScope}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{auth.referencedCount}</td>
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
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">公共算子使用情况</h2>
        {userAuthorizations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600">算子名称</th>
                  <th className="text-left py-3 px-4 text-gray-600">授权时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">被模型引用次数</th>
                </tr>
              </thead>
              <tbody>
                {userAuthorizations.map((auth) => {
                  const table = dataTables.find(t => t.id === auth.tableId);
                  return (
                    <tr key={auth.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div
                          className="flex items-center gap-2 cursor-pointer"
                          onClick={() => table && navigate(`/tables/${table.id}`)}
                        >
                          <Shield className="w-4 h-4 text-purple-500" />
                          <span className="font-medium text-gray-800 hover:text-blue-600">{auth.tableName} 算子</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{auth.authorizedAt}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <TrendingUp className="w-4 h-4" />
                          {auth.referencedCount} 次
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
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">模型创建情况</h2>
        {userModels.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600">模型名称</th>
                  <th className="text-left py-3 px-4 text-gray-600">创建时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">更新策略</th>
                  <th className="text-left py-3 px-4 text-gray-600">运行次数</th>
                  <th className="text-left py-3 px-4 text-gray-600">输入/输出表</th>
                  <th className="text-left py-3 px-4 text-gray-600">最后运行</th>
                </tr>
              </thead>
              <tbody>
                {userModels.map((model) => (
                  <tr key={model.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => navigate(`/models/${model.id}`)}
                      >
                        <Activity className="w-4 h-4 text-purple-500" />
                        <span className="font-medium text-gray-800 hover:text-blue-600">{model.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{model.createdAt}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                        {model.updateStrategy}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <PlayCircle className="w-4 h-4" />
                        {model.runCount}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      输入 {model.inputTableCount} / 输出 {model.outputTableCount}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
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
