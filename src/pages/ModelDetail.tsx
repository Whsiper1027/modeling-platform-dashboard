import { useParams, useNavigate } from 'react-router-dom';
import { models, modelRunRecords, dataTables, userProfiles } from '../data/mockData';
import {
  Activity,
  Calendar,
  TrendingUp,
  Clock,
  ArrowLeft,
  Database,
  FileDown,
  Users,
  PlayCircle,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function ModelDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const model = models.find(m => m.id === id);

  if (!model) {
    return (
      <div className="text-center py-12 text-gray-500">
        <Activity className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p>模型不存在</p>
      </div>
    );
  }

  // 模拟该模型引用的数据表（根据模型所有者的警种匹配）
  const referencedTables = dataTables
    .filter(t => t.policeType === getModelOwnerPoliceType(model.owner))
    .slice(0, model.inputTableCount);

  // 筛选该模型的运行记录
  const modelRecords = modelRunRecords.filter(r => r.modelId === model.id);

  // 获取模型所有者的警种
  function getModelOwnerPoliceType(ownerName: string): string {
    const owner = userProfiles.find(u => u.name === ownerName);
    return owner?.policeType || '';
  }

  return (
    <div className="space-y-6">
      {/* 返回按钮 */}
      <button
        onClick={() => navigate('/models')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        返回模型列表
      </button>

      {/* 模型头部 */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
            <Activity className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-800">{model.name}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                model.updateStrategy.includes('实时')
                  ? 'bg-green-100 text-green-700'
                  : model.updateStrategy.includes('自动')
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {model.updateStrategy}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                运行中
              </span>
            </div>
            <p className="text-gray-500 mt-2">模型 ID: {model.id}</p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                所有者：
                <span
                  className="font-medium text-blue-600 hover:underline cursor-pointer"
                  onClick={() => {
                    const owner = userProfiles.find(u => u.name === model.owner);
                    if (owner) navigate(`/users/${owner.id}`);
                  }}
                >
                  {model.owner}
                </span>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                创建时间：{model.createdAt}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                最后更新：{model.lastUpdatedAt}
              </span>
            </div>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl font-bold text-gray-800">{model.runCount.toLocaleString()}</p>
            <p className="text-xs text-gray-500">总运行次数</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Database className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold text-gray-800">{model.inputTableCount}</p>
            <p className="text-xs text-gray-500">输入表数量</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <FileDown className="w-6 h-6 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold text-gray-800">{model.outputTableCount}</p>
            <p className="text-xs text-gray-500">输出表数量</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <PlayCircle className="w-6 h-6 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl font-bold text-gray-800">{model.lastRunAt}</p>
            <p className="text-xs text-gray-500">最后运行时间</p>
          </div>
        </div>
      </div>

      {/* 模型结构画布 */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-purple-500" />
          模型结构
        </h2>
        <div className="relative min-h-[400px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8">
          {/* 模型结构画布 - 使用 flex 布局展示输入表 → 模型 → 输出表的流程 */}
          <div className="flex items-center justify-around">
            {/* 输入表区域 */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-600 text-center mb-4">输入数据表</h3>
              {referencedTables.map((table) => (
                <div
                  key={table.id}
                  className="bg-white border-2 border-blue-200 rounded-lg p-4 w-48 cursor-pointer hover:border-blue-400 hover:shadow-md transition-all"
                  onClick={() => navigate(`/tables/${table.id}`)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                      <Database className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-800 text-sm truncate">{table.name}</span>
                  </div>
                  <div className="text-xs text-gray-500 space-y-1">
                    <p>{table.policeType}</p>
                    <p>{table.dataVolume >= 1000000 ? `${(table.dataVolume / 1000000).toFixed(1)}M` : `${(table.dataVolume / 1000).toFixed(0)}K`}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 箭头指向模型 */}
            <div className="flex items-center">
              <div className="w-16 h-0.5 bg-gradient-to-r from-blue-300 to-purple-300"></div>
              <PlayCircle className="w-5 h-5 text-purple-400 ml-2" />
            </div>

            {/* 模型节点 */}
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 w-56 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-white text-sm">{model.name}</span>
              </div>
              <div className="text-xs text-white/80 space-y-1">
                <p>所有者：{model.owner}</p>
                <p>更新策略：{model.updateStrategy}</p>
                <p>运行次数：{model.runCount}</p>
              </div>
            </div>

            {/* 箭头指向输出表 */}
            <div className="flex items-center">
              <PlayCircle className="w-5 h-5 text-green-400 mr-2" />
              <div className="w-16 h-0.5 bg-gradient-to-r from-purple-300 to-green-300"></div>
            </div>

            {/* 输出表区域 */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-600 text-center mb-4">输出结果表</h3>
              {Array.from({ length: model.outputTableCount }).map((_, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-green-200 rounded-lg p-4 w-48"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                      <FileDown className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-800 text-sm truncate">{model.name}_结果_{index + 1}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    <p>模型生成</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 图例说明 */}
          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded"></div>
              <span>输入数据表</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span>模型节点</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
              <span>输出结果表</span>
            </div>
          </div>
        </div>
      </div>

      {/* 模型运行记录 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <PlayCircle className="w-5 h-5 text-orange-500" />
          模型运行记录
        </h2>
        {modelRecords.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">开始时间</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">结束时间</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">模型运行状态</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">耗时</th>
                </tr>
              </thead>
              <tbody>
                {modelRecords.map((record) => (
                  <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        {record.startTime}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        {record.endTime}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        record.status === 'success'
                          ? 'bg-green-100 text-green-700'
                          : record.status === 'running'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {record.status === 'success' ? '成功' : record.status === 'running' ? '运行中' : '失败'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-800 font-medium">
                        <TrendingUp className="w-4 h-4" />
                        {record.duration}秒
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">暂无运行记录</p>
        )}
      </div>
    </div>
  );
}
