import { useEffect, useState } from "react";
import {
  getAccount,
  deposit as depositRequest,
  withdraw as withdrawRequest,
  getTransactions,
} from "../api/accountApi";
import { useAuth } from "../context/AuthContext";

function CustomerDashboard() {
  const { auth } = useAuth();

  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState(null);
  const [amount, setAmount] = useState("");

  function refresh() {
    getAccount(auth.accountId, auth.token).then(setAccount).catch((err) => setError(err.message));
    getTransactions(auth.accountId, auth.token)
      .then(setTransactions)
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDeposit(e) {
    e.preventDefault();
    setError(null);
    depositRequest(auth.accountId, Number(amount), auth.token)
      .then(() => {
        setAmount("");
        refresh();
      })
      .catch((err) => setError(err.message));
  }

  function handleWithdraw(e) {
    e.preventDefault();
    setError(null);
    withdrawRequest(auth.accountId, Number(amount), auth.token)
      .then(() => {
        setAmount("");
        refresh();
      })
      .catch((err) => setError(err.message));
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[#234d35]">My Account</h1>
      <p className="mt-2 text-stone-600">
        Welcome back, {auth.name}. Manage your balance below.
      </p>

      {error && (
        <p className="mt-4 rounded border border-[#d9c6a3] bg-[#f5ecdc] px-4 py-2 text-[#8b5e34]">
          {error}
        </p>
      )}

      <div className="mt-6 rounded-lg border border-[#d9c6a3] bg-[#234d35] px-8 py-6 text-white">
        <p className="text-sm text-[#d9c6a3]">Current Balance</p>
        <p className="mt-1 text-4xl font-semibold">
          ${account ? account.balance.toFixed(2) : "..."}
        </p>
      </div>

      <form className="mt-6 flex flex-wrap items-end gap-3 rounded border border-[#d9c6a3] bg-[#faf6ee] p-4">
        <label className="flex-1 text-sm font-medium text-stone-700">
          Amount
          <input
            className="mt-1 w-full rounded border border-[#d9c6a3] bg-white px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#234d35]"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </label>
        <button
          onClick={handleDeposit}
          className="rounded bg-[#234d35] px-4 py-2 font-medium text-white hover:bg-[#1a3a28]"
        >
          Deposit
        </button>
        <button
          onClick={handleWithdraw}
          className="rounded bg-[#b89b6b] px-4 py-2 font-medium text-white hover:bg-[#a3874f]"
        >
          Withdraw
        </button>
      </form>

      <h2 className="mt-8 text-xl font-semibold text-[#234d35]">
        Transaction History
      </h2>
      {transactions.length === 0 ? (
        <p className="mt-2 text-stone-600">No transactions yet.</p>
      ) : (
        <ul className="mt-2 divide-y divide-[#d9c6a3] rounded border border-[#d9c6a3] bg-white">
          {transactions.map((entry, i) => (
            <li key={i} className="px-4 py-2 text-sm text-stone-700">
              {entry}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CustomerDashboard;
