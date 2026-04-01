import { useState, useEffect } from "react";
import { useStatesQuery, useNewSaveStateMutation } from "./queries";

interface StateRow {
  id?: number;
  name: string;
  code: string;
  isDeleted?: boolean;
}

export default function State() {
  const { data: states, isLoading } = useStatesQuery();
  const { mutateAsync: saveState } = useNewSaveStateMutation();

  const [rows, setRows] = useState<StateRow[]>([]);

  useEffect(() => {
    if (states) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRows(states.map((state) => ({ ...state, isDeleted: false })));
    }
  }, [states]);

  const handleChange = (
    index: number,
    field: keyof StateRow,
    value: string,
  ) => {
    const updatedRows = [...rows];
    updatedRows[index] = { ...updatedRows[index], [field]: value };
    setRows(updatedRows);
  };

  const addRow = () => {
    setRows([...rows, { name: "", code: "", isDeleted: false }]);
  };

  const deleteRow = (index: number) => {
    const updatedRows = [...rows];
    const targetRow = updatedRows[index];

    if (targetRow.id) {
      updatedRows[index] = { ...targetRow, isDeleted: true };
    } else {
      updatedRows.splice(index, 1);
    }
    setRows(updatedRows);
  };

  const handleSave = async () => {
    try {
      await saveState(rows);
      alert("States saved successfully!");
    } catch (error) {
      console.error("Error saving states:", error);
      alert("Error saving states!");
    }
  };

  if (isLoading)
    return (
      <div className="p-10 text-center font-semibold text-gray-600">
        Loading states...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">State Management</h1>
        <button
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-md transition duration-200 shadow-md flex items-center gap-2"
          onClick={addRow}
        >
          <span className="text-xl">+</span> Add State
        </button>
      </div>

      <div className="overflow-x-auto rounded-md border border-gray-300">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 border-2 border-gray-950">
            <tr>
              <th className="px-6 py-3 text-left text-2xl font-medium text-gray-900 tracking-wider">
                STATE NAME
              </th>
              <th className="px-6 py-3 text-left text-2xl font-medium text-gray-900 tracking-wider">
                CODE
              </th>
              <th className="px-6 py-3 text-center text-2xl font-medium text-gray-900 tracking-wider">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 border-2 border-gray-950">
            {rows.map((row, index) => {
              if (row.isDeleted) return null;

              return (
                <tr
                  key={index}
                  className="hover:bg-gray-50 transition-colors border-b border-gray-950"
                >
                  <td className="px-4 py-3 text-xl">
                    <input
                      className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g. Madhya Pradesh"
                      value={row.name}
                      onChange={(e) =>
                        handleChange(index, "name", e.target.value)
                      }
                    />
                  </td>
                  <td className="px-4 py-3 text-xl">
                    <input
                      className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g. MP"
                      value={row.code}
                      onChange={(e) =>
                        handleChange(index, "code", e.target.value)
                      }
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      className="text-red-600 hover:text-white hover:bg-red-600 border border-red-600 font-semibold py-1 px-4 rounded transition duration-200"
                      onClick={() => deleteRow(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-10 rounded-md shadow-lg transform active:scale-95 transition-all disabled:opacity-50"
          onClick={handleSave}
          disabled={rows.length === 0}
        >
          Save All Changes
        </button>
      </div>
    </div>
  );
}
