import { useEffect, useState } from "react";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../api/accountApi";

function ServicePage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    username: "",
    password: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  function loadCustomers() {
    setLoading(true);
    getCustomers()
      .then(setCustomers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  function handleCreate(e) {
    e.preventDefault();
    createCustomer(newCustomer)
      .then(() => {
        setNewCustomer({ name: "", username: "", password: "" });
        loadCustomers();
      })
      .catch((err) => setError(err.message));
  }

  function startEdit(customer) {
    setEditingId(customer.id);
    setEditName(customer.name);
  }

  function saveEdit(id) {
    updateCustomer(id, { name: editName })
      .then(() => {
        setEditingId(null);
        loadCustomers();
      })
      .catch((err) => setError(err.message));
  }

  function handleDelete(id) {
    deleteCustomer(id)
      .then(loadCustomers)
      .catch((err) => setError(err.message));
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Services</h1>
      <p className="mt-2 text-slate-600">
        Manage customer accounts (create, view, update, delete).
      </p>

      {error && (
        <p className="mt-4 rounded bg-red-100 px-4 py-2 text-red-700">
          {error}
        </p>
      )}

      <form
        onSubmit={handleCreate}
        className="mt-6 flex flex-wrap gap-3 rounded border border-gray-200 bg-white p-4"
      >
        <input
          className="flex-1 rounded border border-gray-300 px-3 py-2"
          placeholder="Name"
          value={newCustomer.name}
          onChange={(e) =>
            setNewCustomer({ ...newCustomer, name: e.target.value })
          }
          required
        />
        <input
          className="flex-1 rounded border border-gray-300 px-3 py-2"
          placeholder="Username"
          value={newCustomer.username}
          onChange={(e) =>
            setNewCustomer({ ...newCustomer, username: e.target.value })
          }
          required
        />
        <input
          className="flex-1 rounded border border-gray-300 px-3 py-2"
          placeholder="Password"
          type="password"
          value={newCustomer.password}
          onChange={(e) =>
            setNewCustomer({ ...newCustomer, password: e.target.value })
          }
          required
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Add Customer
        </button>
      </form>

      {loading ? (
        <p className="mt-6 text-slate-600">Loading customers...</p>
      ) : (
        <table className="mt-6 w-full border-collapse overflow-hidden rounded border border-gray-200 bg-white text-left">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Username</th>
              <th className="px-4 py-2">Balance</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-t border-gray-200">
                <td className="px-4 py-2">{customer.id}</td>
                <td className="px-4 py-2">
                  {editingId === customer.id ? (
                    <input
                      className="rounded border border-gray-300 px-2 py-1"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    customer.name
                  )}
                </td>
                <td className="px-4 py-2">{customer.username}</td>
                <td className="px-4 py-2">{customer.balance}</td>
                <td className="px-4 py-2 space-x-2">
                  {editingId === customer.id ? (
                    <button
                      onClick={() => saveEdit(customer.id)}
                      className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEdit(customer)}
                      className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(customer.id)}
                    className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ServicePage;
