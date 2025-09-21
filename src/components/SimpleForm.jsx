import { useState } from "react";
import { Pencil, Trash2, Check, X } from "lucide-react"; // icônes modernes

export default function SimpleFormTable() {
  const [nom, setNom] = useState([{ id: 1, nom: "Claudia" }]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Ajouter ou modifier un item
  const handleClick = (e) => {
    e.preventDefault();
    if (!input.trim()) return; // éviter les valeurs vides

    if (editId) {
      // mode édition
      setNom(
        nom.map((item) =>
          item.id === editId ? { ...item, nom: input } : item
        )
      );
      setEditId(null);
    } else {
      // mode ajout
      const newItem = {
        id: nom.length ? nom[nom.length - 1].id + 1 : 1,
        nom: input,
      };
      setNom([...nom, newItem]);
    }

    setInput("");
  };

  // Remplir l'input pour édition
  const recupereValue = (item) => {
    setInput(item.nom);
    setEditId(item.id);
  };

  // Supprimer un item
  const supprimerItem = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet élément ?")) {
      setNom(nom.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-violet-100 p-6">
      {/* Form */}
      <form
        className="flex space-x-2 mb-8 bg-white shadow-lg rounded-xl p-4"
        onSubmit={handleClick}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Entrez un nom"
          className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className={`px-4 py-2 rounded-md transition ${
            editId
              ? "bg-green-500 hover:bg-green-600 text-white"
              : "bg-blue-500 hover:bg-pink-600 text-white"
          }`}
        >
          {editId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto w-full max-w-lg shadow-lg rounded-xl">
        <table className="table-auto w-full border-collapse bg-white rounded-xl">
          <thead>
            <tr className="bg-blue-200 text-gray-700">
              <th className="border px-4 py-2">Id</th>
              <th className="border px-4 py-2">Nom</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {nom.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-blue-50 transition text-gray-700"
              >
                <td className="border px-4 py-2">{item.id}</td>
                <td className="border px-4 py-2">{item.nom}</td>
                <td className="border px-4 py-2 flex justify-center gap-3">
                  <button
                    onClick={() => recupereValue(item)}
                    className="p-2 bg-green-100 rounded-full hover:bg-green-200 transition"
                  >
                    <Pencil className="w-4 h-4 text-green-600" />
                  </button>
                  <button
                    onClick={() => supprimerItem(item.id)}
                    className="p-2 bg-red-100 rounded-full hover:bg-red-200 transition"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
            {nom.length === 0 && (
              <tr>
                <td
                  colSpan="3"
                  className="px-4 py-3 text-gray-500 italic text-center"
                >
                  Aucun élément trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
