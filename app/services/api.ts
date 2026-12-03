import axios from "axios";
export const api="https://to-dos-api.softclub.tj/api/todos"

export async function getUsers() {
   const {data}=await axios.get(api)
   return data.data
}