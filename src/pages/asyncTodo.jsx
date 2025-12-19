import React, { useState } from "react";
import {
  useAddCategoryMutation,
  useDeleteCategoryMutation,
  useEditCategoryMutation,
  useGetPokemonByNameQuery,
} from "../services/todo";
import DeleteButton from "../components/deleteButton";
import EditButton from "../components/editButton";
import { Input, Modal } from "antd";
import AddButton from "../components/addButton";
import InfoButton from "../components/infoButton";
import { Link } from "react-router";
const AsyncTodo = () => {
  const { data, loading, error } = useGetPokemonByNameQuery();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [editCategory] = useEditCategoryMutation();
  const [addCategory] = useAddCategoryMutation();

  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const [openAdd, setOpenAdd] = useState(false);
  const [newName, setNewName] = useState("");

  const [search, setSearch] = useState("");

  const handleEdit = () => {
    const updateUser = {
      id: editId,
      name: editName,
    };
    editCategory(updateUser);
    setOpenEdit(false);
    setEditId(null);
    setEditName("");
  };

  const handleAdd = () => {
    const newUser = {
      name: newName,
    };
    addCategory(newUser);
    setOpenAdd(false);
    setNewName("");
  };

  return (
    <>
      <main className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div
            onClick={() => setOpenAdd(true)}
            className="cursor-pointer hover:scale-105 transition"
          >
            <AddButton />
          </div>

          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs rounded-xl"
          />
        </div>


        <section className="flex flex-col gap-4">
          {error ? (
            <div className="text-red-500 text-center">Something went wrong</div>
          ) : loading ? (
            <div className="text-gray-400 text-center">Loading...</div>
          ) : data ? (
            data.data
              .filter((e) =>
                e.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((e) => (
                <div
                  key={e.id}
                  className="flex items-center justify-between p-4 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <h1 className="text-base font-medium text-gray-800">
                    {e.name}
                  </h1>

                  <div className="flex items-center gap-3">
                    <div
                      onClick={() => deleteCategory(e.id)}
                      className="cursor-pointer hover:opacity-70 transition"
                    >
                      <DeleteButton />
                    </div>

                    <div
                      onClick={() => {
                        setOpenEdit(true);
                        setEditId(e.id);
                        setEditName(e.name);
                      }}
                      className="cursor-pointer hover:opacity-70 transition"
                    >
                      <EditButton />
                    </div>
                    <Link to={`/infoTodo/${e.id}`}>
                      <InfoButton/>
                    </Link>
                  </div>
                </div>
              ))
          ) : null}
        </section>
      </main>

      <Modal
        title="Edit Category"
        open={openEdit}
        onOk={handleEdit}
        onCancel={() => setOpenEdit(false)}
      >
        <Input
          placeholder="Name..."
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="rounded-xl"
        />
      </Modal>


      <Modal
        title="Add Category"
        open={openAdd}
        onOk={handleAdd}
        onCancel={() => setOpenAdd(false)}
      >
        <Input
          placeholder="Name..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="rounded-xl"
        />
      </Modal>
    </>
  );
};

export default AsyncTodo;
