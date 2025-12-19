import { useState } from "react";

import DeleteButton from "../components/deleteButton";
import EditButton from "../components/editButton";
import { Checkbox, Input, Modal } from "antd";
import AddButton from "../components/addButton";
import InfoButton from "../components/infoButton";
import { Link } from "react-router";
import {
  useAddImageMutation,
  useAddUserMutation,
  useDeleteImageMutation,
  useDeleteUserMutation,
  useEditUserMutation,
  useGetUserQuery,
  useToggleStatusMutation,
} from "../services/todos";

const AsyncTodos = () => {
  const { data, error, loading } = useGetUserQuery();
  const [deleteUser] = useDeleteUserMutation();
  const [addUser] = useAddUserMutation();
  const [editUser] = useEditUserMutation();
  const [deleteImage] = useDeleteImageMutation();

  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editIsCompleted, setEditIsCompleted] = useState(false);
  const [editDesc, setEditDesc] = useState("");
  const [newAddImage, setNewAddImage] = useState(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newIsCompleted, setNewIsCompleted] = useState(false);
  const [newDesc, setNewDesc] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [idx, setIdx] = useState(null);
  const [openAddImage, setOpenAddImage] = useState(false);

  const [search, setSearch] = useState("");

  const [toggleStatus] = useToggleStatusMutation();
  const [addImage] = useAddImageMutation();

  const handleEdit = () => {
    editUser({
      id: editId,
      name: editName,
      isCompleted: editIsCompleted,
      description: editDesc,
    });
    setOpenEdit(false);
    setEditId(null);
    setEditIsCompleted(false);
    setEditName("");
    setEditDesc("");
  };

  const handleAdd = () => {
    const formData = new FormData();
    formData.append("Name", newName);
    formData.append("Description", newDesc);
    formData.append("IsCompleted", newIsCompleted);
    if (newImage) {
      formData.append("Images", newImage);
    }

    addUser(formData);
    setOpenAdd(false);
    setNewName("");
    setNewIsCompleted(false);
    setNewDesc("");
    setNewImage(null);
  };

  const handleAddImage = () => {
    const formData = new FormData();

    for (let i = 0; i < newAddImage.length; i++) {
      formData.append("Images", newAddImage[i]);
    }

    addImage({ id: idx, formData });
    setOpenAddImage(false);
    setNewAddImage(null);
  };

  return (
    <>
      <main>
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

        <section className="flex flex-col  gap-4">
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
                  <div className="flex items-center gap-[5px]">
                    {e.images.map((img) => {
                      return (
                        <div key={img.id} className="flex items-center">
                          <img
                            className="w-20 h-20"
                            src={`https://to-dos-api.softclub.tj/images/${img.imageName}`}
                            alt=""
                          />
                          <button onClick={() => deleteImage(img.id)}>
                            Delete
                          </button>
                        </div>
                      );
                    })}
                    <button
                      onClick={() => {
                        setOpenAddImage(true);
                        setIdx(e.id);
                      }}
                    >
                      Add Image
                    </button>
                  </div>
                  <h1 className="text-base font-medium text-gray-800">
                    {e.name}
                  </h1>
                  <p>{e.description}</p>
                  <Checkbox
                    checked={e.isCompleted}
                    onChange={() =>
                      toggleStatus({ id: e.id, currentStatus: e.isCompleted })
                    }
                  >
                    Status
                  </Checkbox>

                  <p
                    className={
                      e.isCompleted ? "text-green-500" : "text-red-500"
                    }
                  >
                    {e.isCompleted ? "Active" : "Inactive"}
                  </p>

                  <div className="flex items-center gap-3">
                    <div
                      onClick={() => deleteUser(e.id)}
                      className="cursor-pointer hover:opacity-70 transition"
                    >
                      <DeleteButton />
                    </div>

                    <div
                      onClick={() => {
                        setOpenEdit(true);
                        setEditId(e.id);
                        setEditIsCompleted(e.isCompleted);
                        setEditName(e.name);
                        setEditDesc(e.description);
                      }}
                      className="cursor-pointer hover:opacity-70 transition"
                    >
                      <EditButton />
                    </div>
                    <Link to={`/infoTodos/${e.id}`}>
                      <InfoButton />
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
        <Input
          placeholder="Desc..."
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          className="rounded-xl"
        />
        <Checkbox
          checked={editIsCompleted}
          onChange={(e) => setEditIsCompleted(e.target.checked)}
        />
      </Modal>

      <Modal
        open={openAddImage}
        onCancel={() => setOpenAddImage(false)}
        onOk={handleAddImage}
      >
        <input type="file" onChange={(e) => setNewAddImage(e.target.files)} />
      </Modal>

      <Modal
        title="Add Todo"
        open={openAdd}
        onOk={handleAdd}
        onCancel={() => setOpenAdd(false)}
      >
        <div className="flex flex-col gap-3">
          <Input
            placeholder="Name..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="rounded-xl"
          />

          <Input
            placeholder="Description..."
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="rounded-xl"
          />

          <Checkbox
            checked={newIsCompleted}
            onChange={(e) => setNewIsCompleted(e.target.checked)}
          />

          <input type="file" onChange={(e) => setNewImage(e.target.files[0])} />
        </div>
      </Modal>
    </>
  );
};

export default AsyncTodos;
