import { useItems } from "../Hooks/useItems";

export default function Items() {
  const { data, isLoading, isError } = useItems();

  if (isLoading) return <p className="animate-pulse">Loading...</p>;
  if (isError) return <p>Error loading data</p>;

  return (
    <div>
      
      <h1 className="text-2xl font-bold mb-4">Items</h1>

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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}