import { useState } from "react";

export default function SimpleFormTable() {
  const [nom, setNom] = useState([
    {
      id: 1,
      nom: "claudia",
    },
  ]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Ajouter ou modifier un item
  const handleClick = (e) => {
    e.preventDefault();

    if (!input) return; // éviter les valeurs vides

    if (editId) {
      // mode édition
      setNom(
        nom.map((item) => (item.id === editId ? { ...item, nom: input } : item))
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
    const confirmation = window.confirm("Voulez-vous vraiment supprimer cette mpdification")
    if(confirmation){
        setNom(nom.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      {/* Form */}
      <form className="flex space-x-2 mb-6" onSubmit={handleClick}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Entrez quelque chose"
          className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          {editId ? "Modifier" : "Envoyer"}
        </button>
      </form>

      {/* Table */}
      <table className="table-auto border-collapse border border-gray-300 text-center">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">Id</th>
            <th className="border border-gray-300 px-4 py-2">Nom</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {nom.map((item) => (
            <tr key={item.id}>
              <td className="border border-gray-300 px-4 py-2">{item.id}</td>
              <td className="border border-gray-300 px-4 py-2">{item.nom}</td>
              <td className="border border-gray-300 px-4 py-2 flex justify-center gap-2">
                <button
                  onClick={() => recupereValue(item)}
                  className="px-2 py-1 bg-green-300 text-black rounded hover:bg-green-400 transition"
                >
                  Editer
                </button>
                <button
                  onClick={() => supprimerItem(item.id)}
                  className="px-2 py-1 bg-red-400 text-white rounded hover:bg-red-500 transition"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
