"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import axios from "axios";
import { api, getUsers } from "../services/api";

export default function TableTodo() {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["getdata"],
    queryFn: getUsers,
  });

  const deleteData = useMutation({
    mutationFn: (id: number) =>
      axios.delete(`${api}/${id}`),

    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["getdata"],
      }),
  });

  return (
    <table className="w-full border-collapse text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-4">ID</th>
          <th>Image</th>
          <th>Name</th>
          <th>Description</th>
          <th>Owner</th>
          <th>Priority</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {data?.data?.map((todo) => (
          <tr key={todo.id} className="border-b">
            <td className="p-4">{todo.id}</td>

            <td>
              {todo.images?.[0] && (
                <img
                  src={todo.images[0].url}
                  alt={todo.name}
                  width={50}
                />
              )}
            </td>

            <td>{todo.name}</td>
            <td>{todo.description}</td>
            <td>{todo.owner?.name}</td>
            <td>{todo.priority}</td>

            <td>
              {todo.isCompleted ? "Completed" : "Pending"}
            </td>

            <td>
              <button
                className="rounded bg-red-500 px-4 py-2 text-white"
                onClick={() => deleteData.mutate(todo.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}