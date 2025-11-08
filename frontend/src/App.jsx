import { useEffect, useState } from "react";

const API_URL = "http://localhost:3001/items";

export default function App() {
  const [items, setItems] = useState([]);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [fileInput, setFileInput] = useState(null);


  // Load all items on mount
  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    const res = await fetch(API_URL);
    const data = await res.json();
    setItems(data);
  }

  async function addItem(e) {
    e.preventDefault();
    if (!newName) {
        alert("⚠️ Please enter an item name before adding.");
        return;
    }
  
    const formData = new FormData();
    formData.append("name", newName);
    if (fileInput) {
      formData.append("file", fileInput);
    }
  
    await fetch(API_URL, {
      method: "POST",
      body: formData,
    });
  
    setNewName("");
    setFileInput(null);
    document.getElementById("fileInput").value = "";
    fetchItems();
  }
  

  async function deleteItem(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchItems();
  }

  async function updateItem(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editingName }),
    });
    setEditingId(null);
    fetchItems();
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">📦 Item Manager</h1>

      <form onSubmit={addItem} className="flex flex-col gap-2 mb-6">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter item name"
          className="border rounded px-3 py-2"
        />
        <input
          id="fileInput"
          type="file"
          onChange={(e) => setFileInput(e.target.files[0])}
          className="border rounded px-3 py-2"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Item
        </button>
      </form>


      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between border px-4 py-2 rounded"
          >
            {editingId === item.id ? (
              <>
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="flex-1 border rounded px-2 py-1 mr-2"
                />
                <button
                  onClick={() => updateItem(item.id)}
                  className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-gray-400 text-white px-3 py-1 rounded"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <div className="flex flex-col">
                  <span className="font-semibold">{item.name}</span>
                  {item.filePath && (
                    <a
                      href={`http://localhost:3001/uploads/${item.filePath}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline text-sm"
                    >
                      View file
                    </a>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(item.id);
                      setEditingName(item.name);
                    }}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
