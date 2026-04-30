import { useQuery } from "@tanstack/react-query";
import { api } from "../Services/api"; // API import
import type { Item } from "../Types/item"; //Type import

export const useItems = () => {
   // จัดการ data fetching ทั้งระบบ
  return useQuery<Item[]>({
    // identity ของ dataที่เรากำลัง fetch
    queryKey: ["items"],
    //วิธีไปเอาข้อมูล
    queryFn: async () => {
      const { data } = await api.get("/todos?_limit=20");
      return data;
    },
  });
};