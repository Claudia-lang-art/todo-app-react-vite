import { useState } from "react";

export default function SimpleFormTable() {
    const [nom, setNom] = useState([]);
    const [input, setInput] = useState("")

    const handleClick = (e) => {
        e.preventDefault();

        const newItem = {
            id: nom.length + 1,
            nom: input
        }

        setNom([...nom, newItem ])
        
       setInput("")
        console.log(nom)
    }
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
          Envoyer
        </button>
      </form>

      {/* Table */}
      <table className="table-auto border-collapse border border-gray-300 text-center">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">Id</th>
            <th className="border border-gray-300 px-4 py-2"> Nom</th>
          </tr>
        </thead>
        <tbody>   
            {nom.map((item) => {
                return (
                    <tr key={item.id}>
                        <td className="border border-gray-300 px-4 py-2">{item.id}</td>
                        <td className="border border-gray-300 px-4 py-2">{item.nom}</td>
                    </tr>
                )
            })}
        </tbody>
      </table>
    </div>
  );
}
