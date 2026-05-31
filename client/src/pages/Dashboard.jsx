import { useEffect, useState } from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import ExpensePieChart from "../components/ExpensePieChart";
import MonthlyChart from "../components/MonthlyChart";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    transactionCount: 0
  });

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchTransactions();
  }, []);

  const getToken = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem(
        "token"
      )}`
    }
  });

  const fetchDashboard = async () => {
    try {
      const res = await API.get(
        "/dashboard",
        getToken()
      );

      setSummary(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTransactions = async () => {
    try {
      const res = await API.get(
        "/transactions",
        getToken()
      );

      setTransactions(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTransaction = async (data) => {
    try {
      await API.post(
        "/transactions",
        data,
        getToken()
      );

      fetchDashboard();
      fetchTransactions();

      alert("Transaction Added");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await API.delete(
        `/transactions/${id}`,
        getToken()
      );

      fetchDashboard();
      fetchTransactions();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <SummaryCards
          income={summary.totalIncome}
          expense={summary.totalExpense}
          balance={summary.balance}
        />

        <TransactionForm
          onAdd={addTransaction}
        />

        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />

        <div className="row mt-4">

          <div className="col-md-6">
            <ExpensePieChart
              transactions={transactions}
            />
          </div>

          <div className="col-md-6">
            <MonthlyChart
              transactions={transactions}
            />
          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;