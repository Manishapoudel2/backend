import axios from "axios";
import React, { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";

const ViewTask = () => {
  const [data, setData] = useState([]);
  const [edit, setEdit] = useState(null);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/task");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/task/${id}`);
    fetchData();
  };

  const handleEdit = (task) => {
    setEdit(task);
  };

  const handleUpdate = async (id) => {

    await axios.put(`http://localhost:3000/task/${id}`, {
      title: edit.title,
      description: edit.description
    });
    fetchData();
    setEdit(null);
  };

  return (
    <div className="p-10">
      <table className="w-full bg-white shadow-2xl">
        <thead>
          <tr className="border">
            <th className="border px-3 py-3">Id</th>
            <th className="border px-3 py-3">Title</th>
            <th className="border px-3 py-3">Description</th>
            <th className="border px-3 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((val,i) => (
            <tr key={i}>
              <td className="border px-3 py-3">{val.id}</td>
              <td className="border px-3 py-3">{val.title}</td>
              <td className="border px-3 py-3">{val.description}</td>
              <td className="border space-x-9 text-center px-2 py-2">
                <button
                  onClick={() => handleDelete(val.id)}
                  className="text-2xl text-red-600"
                >
                  <AiFillDelete />
                </button>
                <button
                  className="text-2xl text-green-600"
                  onClick={() => handleEdit(val)}
                >
                  <CiEdit />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {edit && (
        <div className="flex items-center justify-center h-screen text-xl font-semibold">
          <div className="border p-7 rounded-sm">
            <form  >
              <div className="flex px-3 py-3 flex-col">
                <label>Title :</label>
                <input
                  type="text"
                  value={edit.title}
                  onChange={(e) =>
                          setEdit({ ...edit, title:e.target.value })
                  }
                  className="w-65 border rounded-sm"
                />
              </div>

              <div className="flex px-3 py-3 flex-col">
                <label>Description :</label>
                <input
                  type="text"
                  value={edit.description}
                  onChange={(e) =>
                    setEdit({ ...edit, description:e.target.value })
                  }
                  className="w-65 border rounded-sm"
                />
              </div>

              <div className="flex justify-center items-center py-3">
                <button
                  type="submit" onClick={()=>{
                    handleUpdate(edit.id)
                  }}
                  className="w-35 flex items-center justify-center p-3 h-8 bg-green-600 text-white rounded-sm"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewTask;
