import { useItems } from "../hooks/useItems";
import { useDebounce } from "../hooks/useDebounce";
import { useState } from "react";
import { Search, ChevronLeft, ChevronRight, RefreshCw, CheckCircle2, Circle } from "lucide-react";

export default function Items() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);
  const { data, isLoading, isError, isFetching, refetch } = useItems(page, debouncedSearch);

  if (isError) return <div className="p-6 text-red-600 bg-red-50 rounded-lg">Error loading data</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Items</h1>
        <p className="text-slate-600">Manage and search your items</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search items..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Title</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {data?.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/50 transition-colors duration-150">
                    <td className="px-6 py-4 text-sm text-slate-600">#{item.id}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{item.title}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        {item.completed ? (
                          <>
                            <CheckCircle2 size={18} className="text-green-500" />
                            <span className="text-green-600 font-medium">Completed</span>
                          </>
                        ) : (
                          <>
                            <Circle size={18} className="text-slate-400" />
                            <span className="text-slate-600">Pending</span>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              Page <span className="font-semibold text-slate-900">{page}</span>
            </div>

            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft size={18} />
                Previous
              </button>

              <button
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-all"
              >
                Next
                <ChevronRight size={18} />
              </button>

              <button
                onClick={() => refetch()}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                <RefreshCw size={18} />
                Refresh
              </button>
            </div>
          </div>

          {isFetching && !isLoading && (
            <div className="flex items-center gap-2 text-sm text-blue-600 p-3 bg-blue-50 rounded-lg">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              Updating...
            </div>
          )}
        </>
      )}
    </div>
  );
}
