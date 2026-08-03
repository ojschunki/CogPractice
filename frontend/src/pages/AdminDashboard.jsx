import { useEffect, useState } from "react";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../api/accountApi";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { auth } = useAuth();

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
    getCustomers(auth.token)
      .then(setCustomers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadCustomers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    updateCustomer(id, { name: editName }, auth.token)
      .then(() => {
        setEditingId(null);
        loadCustomers();
      })
      .catch((err) => setError(err.message));
  }

  function handleDelete(id) {
    deleteCustomer(id, auth.token)
      .then(loadCustomers)
      .catch((err) => setError(err.message));
  }

  function formatCurrency(amount) {
    return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }

  const totalBalance = customers.reduce((sum, c) => sum + c.balance, 0);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[#234d35]">Admin Dashboard</h1>
      <p className="mt-2 text-stone-600">
        Manage customer accounts (create, view, update, delete).
      </p>

      {error && (
        <p className="mt-4 rounded border border-[#d9c6a3] bg-[#f5ecdc] px-4 py-2 text-[#8b5e34]">
          {error}
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-[#d9c6a3] bg-white px-5 py-4">
          <p className="text-sm text-stone-500">Total Customers</p>
          <p className="mt-1 text-2xl font-bold text-[#234d35]">
            {customers.length}
          </p>
        </div>
        <div className="rounded-lg border border-[#d9c6a3] bg-white px-5 py-4">
          <p className="text-sm text-stone-500">Total Balance</p>
          <p className="mt-1 text-2xl font-bold text-[#234d35]">
            {formatCurrency(totalBalance)}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleCreate}
        className="mt-6 flex flex-wrap gap-3 rounded border border-[#d9c6a3] bg-[#faf6ee] p-4"
      >
        <input
          className="flex-1 rounded border border-[#d9c6a3] bg-white px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#234d35]"
          placeholder="Name"
          value={newCustomer.name}
          onChange={(e) =>
            setNewCustomer({ ...newCustomer, name: e.target.value })
          }
          required
        />
        <input
          className="flex-1 rounded border border-[#d9c6a3] bg-white px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#234d35]"
          placeholder="Username"
          value={newCustomer.username}
          onChange={(e) =>
            setNewCustomer({ ...newCustomer, username: e.target.value })
          }
          required
        />
        <input
          className="flex-1 rounded border border-[#d9c6a3] bg-white px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#234d35]"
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
          className="rounded bg-[#234d35] px-4 py-2 font-medium text-white hover:bg-[#1a3a28]"
        >
          Add Customer
        </button>
      </form>

      {loading ? (
        <p className="mt-6 text-stone-600">Loading customers...</p>
      ) : (
        <table className="mt-6 w-full border-collapse overflow-hidden rounded border border-[#d9c6a3] bg-white text-left">
          <thead className="bg-[#234d35] text-white">
            <tr>
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Username</th>
              <th className="px-4 py-2">Balance</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, i) => (
              <tr
                key={customer.id}
                className={`border-t border-[#d9c6a3] hover:bg-[#f0e9d8] ${
                  i % 2 === 1 ? "bg-[#faf6ee]" : "bg-white"
                }`}
              >
                <td className="px-4 py-2 text-stone-500">{customer.id}</td>
                <td className="px-4 py-2 font-medium text-stone-800">
                  {editingId === customer.id ? (
                    <input
                      className="rounded border border-[#d9c6a3] px-2 py-1 focus:outline-none focus:ring-1 focus:ring-[#234d35]"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    customer.name
                  )}
                </td>
                <td className="px-4 py-2 text-stone-600">{customer.username}</td>
                <td className="px-4 py-2 font-medium text-[#234d35]">
                  {formatCurrency(customer.balance)}
                </td>
                <td className="px-4 py-2 space-x-2">
                  {editingId === customer.id ? (
                    <button
                      onClick={() => saveEdit(customer.id)}
                      className="rounded bg-[#234d35] px-3 py-1 text-white hover:bg-[#1a3a28]"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEdit(customer)}
                      className="rounded bg-[#b89b6b] px-3 py-1 text-white hover:bg-[#a3874f]"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(customer.id)}
                    className="rounded border border-[#8b5e34] px-3 py-1 text-[#8b5e34] hover:bg-[#8b5e34] hover:text-white"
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

export default AdminDashboard;
