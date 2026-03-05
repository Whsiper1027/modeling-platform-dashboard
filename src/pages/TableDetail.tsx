import { useParams, useNavigate } from 'react-router-dom';
import { dataTables, dataAuthorizations, models, userProfiles } from '../data/mockData';
import { Database, Calendar, TrendingUp, Users, ArrowLeft, Shield, Activity, Lock } from 'lucide-react';

export default function TableDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const table = dataTables.find(t => t.id === id);

  if (!table) {
    return (
      <div className="text-center py-12 text-gray-500">
        <Database className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p>数据表不存在</p>
      </div>
    );
  }

  // 筛选该数据表的授权记录
  const tableAuthorizations = dataAuthorizations.filter(a => a.tableId === table.id);

  // 筛选引用该数据表的模型（通过模型名称匹配，实际应该通过模型 - 表关联表）
  // 这里简化处理，假设所有模型都可能引用该表
  const referencingModels = models.filter((_m) => {
    // 简化逻辑：根据数据表的警种和模型的 owner 来推测是否可能引用
    return true; // 实际应该有模型 - 表关联数据
  }).slice(0, table.referencedByModelCount);

  return (
    <div className="space-y-6">
      {/* 返回按钮 */}
      <button
        onClick={() => navigate('/tables')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        返回数据表列表
      </button>

      {/* 数据表头部 */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
            <Database className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-800">{table.name}</h1>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {table.policeType}
              </span>
            </div>
            <p className="text-gray-500 mt-2">数据表 ID: {table.id}</p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                创建时间：{table.createdAt}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                最后更新：{table.updatedAt}
              </span>
            </div>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl font-bold text-gray-800">
              {table.dataVolume >= 1000000
                ? `${(table.dataVolume / 1000000).toFixed(1)}M`
                : `${(table.dataVolume / 1000).toFixed(0)}K`}
            </p>
            <p className="text-xs text-gray-500">数据总量</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold text-gray-800">{table.authorizedUserCount}</p>
            <p className="text-xs text-gray-500">授权人数</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Activity className="w-6 h-6 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl font-bold text-gray-800">{table.referencedByModelCount}</p>
            <p className="text-xs text-gray-500">被模型引用</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Lock className="w-6 h-6 mx-auto mb-2 text-pink-500" />
            <p className="text-2xl font-bold text-gray-800">{tableAuthorizations.length}</p>
            <p className="text-xs text-gray-500">授权记录</p>
          </div>
        </div>

        {/* 基本信息 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">更新策略</p>
            <p className="text-base font-medium text-gray-800 mt-1">{table.updateStrategy}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">权限范围</p>
            <p className="text-base font-medium text-gray-800 mt-1">{table.permissionScope}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">所属警种</p>
            <p className="text-base font-medium text-gray-800 mt-1">{table.policeType}</p>
          </div>
        </div>
      </div>

      {/* 数据授权情况 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-500" />
          数据授权情况
        </h2>
        {tableAuthorizations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600">用户</th>
                  <th className="text-left py-3 px-4 text-gray-600">授权时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">截止时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">授权范围</th>
                  <th className="text-left py-3 px-4 text-gray-600">引用次数</th>
                </tr>
              </thead>
              <tbody>
                {tableAuthorizations.map((auth) => {
                  const user = userProfiles.find(u => u.name === auth.userName);
                  return (
                    <tr key={auth.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <span
                          className="font-medium text-gray-800 hover:text-blue-600 hover:underline cursor-pointer"
                          onClick={() => user && navigate(`/users/${user.id}`)}
                        >
                          {auth.userName}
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
          <p className="text-gray-500 text-center py-8">暂无授权记录</p>
        )}
      </div>

      {/* 公共算子引用情况 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-purple-500" />
          公共算子引用情况
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-600">算子名称</th>
                <th className="text-left py-3 px-4 text-gray-600">算子创建时间</th>
                <th className="text-left py-3 px-4 text-gray-600">算子授权人数</th>
                <th className="text-left py-3 px-4 text-gray-600">算子使用次数</th>
              </tr>
            </thead>
            <tbody>
              {tableAuthorizations.map((auth) => (
                <tr key={auth.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-800">{auth.tableName} 算子</td>
                  <td className="py-3 px-4 text-gray-600">{auth.authorizedAt}</td>
                  <td className="py-3 px-4 text-gray-600">1 人</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <TrendingUp className="w-4 h-4" />
                      {auth.referencedCount} 次
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 被模型引用情况 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-purple-500" />
          被模型引用情况
        </h2>
        {table.referencedByModelCount > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600">用户名</th>
                  <th className="text-left py-3 px-4 text-gray-600">模型名称</th>
                  <th className="text-left py-3 px-4 text-gray-600">模型创建时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">模型运行次数</th>
                  <th className="text-left py-3 px-4 text-gray-600">模型最后一次运行时间</th>
                </tr>
              </thead>
              <tbody>
                {referencingModels.map((model) => {
                  const owner = userProfiles.find(u => u.name === model.owner);
                  return (
                    <tr key={model.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div
                          className="flex items-center gap-2 cursor-pointer"
                          onClick={() => owner && navigate(`/users/${owner.id}`)}
                        >
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-800 hover:text-blue-600">{model.owner}</span>
                        </div>
                      </td>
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
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <TrendingUp className="w-4 h-4" />
                          {model.runCount} 次
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{model.lastRunAt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">暂无模型引用</p>
        )}
      </div>
    </div>
  );
}
