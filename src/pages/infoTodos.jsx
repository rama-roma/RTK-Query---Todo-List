import React from "react";
import { useParams } from "react-router-dom";
import { useGetUserQuery } from "../services/todos";

const InfoTodos = () => {
  const { id } = useParams();
  const { data, error, isLoading } = useGetUserQuery(id);

  return (
    <main className="max-w-3xl mx-auto p-6">
      {error ? (
        <div>Error</div>
      ) : isLoading ? (
        <div>Loading...</div>
      ) : data ? (
        <div className="p-6 rounded-2xl bg-white shadow-sm">
          <h1 className="text-2xl font-semibold">{data?.data.name}</h1>
          <p className="text-gray-500 mt-2">ID: {data?.data.id}</p>
        </div>
      ) : null}
    </main>
  );
};

export default InfoTodos;
