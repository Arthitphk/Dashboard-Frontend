import { useItems } from "../hooks/useItems";
import { useDebounce } from "../hooks/useDebounce";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createItem, deleteItem } from "../services/itemapi";

export default function Items() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");


  const debouncedSearch = useDebounce(search, 500);
  const { data, isLoading, isError, isFetching, refetch } = useItems(page, debouncedSearch);
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: createItem,
    onSuccess: () => {
      // refetch ใหม่
      queryClient.invalidateQueries({ queryKey: ["items"] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deleteItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] });
    }
  })





  if (isError) return <p>Error loading data</p>;

  return (
    <div>
      <input
        type="text"
        placeholder="search"
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => {
          setPage(1); // reset page
          setSearch(e.target.value);
        }}
      />

      <h1 className="text-2xl font-bold mb-4">Items (Page {page})</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className="w-full bg-white shadow rounded">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-2">ID</th>
                <th className="p-2">Title</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>

            <tbody>
              {data?.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-2">{item.id}</td>
                  <td className="p-2">{item.title}</td>
                  <td className="p-2">
                    {item.completed ? "✅ Done" : "❌ Not Done"}
                  </td>
                  <td className="p-2">

                    <button
                      className="text-red-500"
                      onClick={() => {
                        if (confirm("Delete this item?")) {
                          deleteMutation.mutate(item.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>

              ))}
            </tbody>
          </table>


          <div className="flex gap-2 mt-4">
            <button
              disabled={page === 1}
              className="px-4 py-2 bg-gray-300 rounded"
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
            >
              Prev
            </button>

            <button
              className="px-4 py-2 bg-gray-300 rounded"
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Refresh
            </button>

            <button
              className="px-4 py-2 bg-green-500 text-white rounded mb-4"
              onClick={() =>
                createMutation.mutate({
                  title: "New Item",
                  completed: false,
                })
              }
            >
              Add item
            </button>





          </div>
          {createMutation.isPending && <p>Creating...</p>}
          {deleteMutation.isPending && <p>Deleting...</p>}

          {isFetching && !isLoading && (
            <p className="text-sm text-gray-500 mt-2">Updating...</p>
          )}
        </>
      )}

    </div>

  );
}