import { api } from "./api";
import type { Item } from "../types/item";

// CREATE
export const createItem = async (item: Partial<Item>) => {
    const { data }  = await api.post("/todos", item);
    return data
}


// DELETE
export const deleteItem = async (id: number) => {
    await api.delete(`/todos/${id}`);
    return id
}

