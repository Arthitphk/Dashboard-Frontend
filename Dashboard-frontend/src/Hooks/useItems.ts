import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api"; // API import
import type { Item } from "../types/item"; //Type import

export const useItems = (page: number, search: string) => {
   // จัดการ data fetching ทั้งระบบ
  return useQuery<Item[]>({
    // identity ของ dataที่เรากำลัง fetch
    queryKey: ["items", page, search], 
    //วิธีไปเอาข้อมูล
    queryFn: async () => {
      const { data } = await api.get(`/todos?_limit=10&_page=${page}&q=${search}`);
      return data;
    },
    placeholderData: (prev) => prev, //เก็บข้อมูลเดิมไว้ในขณะที่กำลัง fetch ข้อมูลใหม่
  });
};