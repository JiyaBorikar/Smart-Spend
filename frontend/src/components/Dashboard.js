import React, { useEffect, useState } from "react";

import Sidebar from "./Sidebar";
import SpendingChart from "./SpendingChart";

function Dashboard() {

  const [summary, setSummary] = useState({
    total_income: 0,
    total_expense: 0,
    balance: 0
  });

  const [recentTransactions, setRecentTransactions] =
    useState([]);

  const [budgets, setBudgets] =
    useState([]);

  const [goals, setGoals] =
    useState([]);

  /* FETCH SUMMARY */

  const fetchSummary = async () => {

    try {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const res = await fetch(
        `http://localhost:5000/summary/${user.user_id}`
      );

      const data = await res.json();

      setSummary(data);

    } catch (error) {

      console.error(error);

    }

  };

  /* FETCH RECENT TRANSACTIONS */

  const fetchRecentTransactions =
    async () => {

      try {

        const user = JSON.parse(
          localStorage.getItem("user")
        );

        const res = await fetch(
          `http://localhost:5000/recent-transactions/${user.user_id}`
        );

        const data = await res.json();

        setRecentTransactions(data);

      } catch (error) {

        console.error(error);

      }

    };

  /* FETCH BUDGETS */

  const fetchBudgets = async () => {

  try {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    // Get current month (YYYY-MM)

    const today = new Date();

    const month =
      today.toISOString().slice(0, 7);

    const res = await fetch(
      `http://localhost:5000/budgets/${user.user_id}/${month}`
    );

    const data = await res.json();

    console.log("Budgets:", data); // Debug

    setBudgets(data);

  } catch (error) {

    console.error(error);

  }

};

  /* FETCH GOALS */

  const fetchGoals =
    async () => {

      try {

        const user = JSON.parse(
          localStorage.getItem("user")
        );

        const res = await fetch(
          `http://localhost:5000/goals/${user.user_id}`
        );

        const data = await res.json();

        setGoals(data);

      } catch (error) {

        console.error(error);

      }

    };

  useEffect(() => {

    fetchSummary();
    fetchRecentTransactions();
    fetchBudgets();
    fetchGoals();

  }, []);

  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh"
      }}
    >

      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#f9fafb"
        }}
      >

        {/* HEADER */}

        <h2 className="fw-bold">
          Dashboard
        </h2>

        <p className="text-muted mb-4">
          Welcome back! Here's your financial overview.
        </p>

        {/* TOP CARDS */}

        <div className="row">

          <div className="col-md-4">

            <div
              className="p-3"
              style={{
                border: "1.5px solid #fde047",
                borderRadius: "14px",
                background: "white"
              }}
            >

              <p className="text-muted">
                Current Balance
              </p>

              <h3 className="fw-bold">
                ₹{summary.balance}
              </h3>

              <small className="text-muted">
                Total Income - Expenses
              </small>

            </div>

          </div>

          <div className="col-md-4">

            <div
              className="p-3"
              style={{
                border: "1.5px solid #fde047",
                borderRadius: "14px",
                background: "#ecfdf5"
              }}
            >

              <p className="text-muted">
                This Month's Income
              </p>

              <h3 style={{ color: "#16a34a" }}>
                ₹{summary.total_income}
              </h3>

              <small className="text-muted">
                Income sources tracked
              </small>

            </div>

          </div>

          <div className="col-md-4">

            <div
              className="p-3"
              style={{
                border: "1.5px solid #fde047",
                borderRadius: "14px",
                background: "#fef2f2"
              }}
            >

              <p className="text-muted">
                This Month's Expenses
              </p>

              <h3 style={{ color: "#dc2626" }}>
                ₹{summary.total_expense}
              </h3>

              <small className="text-muted">
                Across all categories
              </small>

            </div>

          </div>

        </div>

        {/* CHART + RECENT */}

        <div className="row mt-4">

          {/* CHART */}

          <div className="col-md-8">

            <div
              className="p-3"
              style={{
                border: "1.5px solid #fde047",
                borderRadius: "14px",
                background: "white",
                padding: "18px",
                height: "350px"
              }}
            >

              <h5 className="fw-bold">
                Spending Trend (Last 7 Days)
              </h5>

              <div style={{ height: "260px" }}>
                <SpendingChart />
              </div>

            </div>

          </div>

          {/* RECENT */}

          <div className="col-md-4">

            <div
              className="p-3"
              style={{
                border: "1.5px solid #fde047",
                borderRadius: "14px",
                background: "white",
                padding: "18px",
                height: "350px",
                overflowY: "auto"
              }}
            >

              <h5 className="fw-bold">
                Recent Transactions
              </h5>

              {recentTransactions.length === 0 ? (

                <p className="text-muted mt-3">
                  No transactions yet
                </p>

              ) : (

                recentTransactions.map(
                  (txn, index) => (

                    <div
                      key={index}
                      className="border-bottom py-2"
                    >

                      <strong>
                        {txn.category}
                      </strong>

                      <br />

                      <small className="text-muted">
                        {txn.date}
                      </small>

                      <span
                        style={{
                          float: "right",
                          color:
                            txn.type === "expense"
                              ? "red"
                              : "green"
                        }}
                      >

                        {txn.type === "expense"
                          ? "-"
                          : "+"}

                        ₹{txn.amount}

                      </span>

                    </div>

                  )
                )

              )}

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="row mt-4">

          {/* BUDGET */}

          <div className="col-md-6">

            <div
              className="p-3"
              style={{
                border: "1.5px solid #fde047",
                borderRadius: "14px",
                background: "white"
              }}
            >

              <h5 className="fw-bold">
                Budget Overview
              </h5>

              {budgets.length === 0 ? (

                <p className="text-muted mt-3">
                  No budgets yet
                </p>

              ) : (

                budgets.map(
                  (b, index) => {

                    const spent =
                      b.spent || 0;

                    const percent =
                      (spent / b.amount) * 100;

                    return (

                      <div
                        key={index}
                        className="mt-3"
                      >

                        <p>
                          {b.category}
                        </p>

                        <div
                          style={{
                            background: "#e5e7eb",
                            height: "8px",
                            borderRadius: "8px"
                          }}
                        >

                          <div
                            style={{
                              width:
                                `${percent}%`,
                              background:
                                "#16a34a",
                              height: "8px",
                              borderRadius:
                                "8px"
                            }}
                          />

                        </div>

                        <small>
                          ₹{spent} / ₹{b.amount}
                        </small>

                      </div>

                    );

                  }
                )

              )}

            </div>

          </div>

          {/* GOALS */}

          <div className="col-md-6">

            <div
              className="p-3"
              style={{
                border: "1.5px solid #fde047",
                borderRadius: "14px",
                background: "white"
              }}
            >

              <h5 className="fw-bold">
                Savings Goals
              </h5>

              {goals.length === 0 ? (

                <p className="text-muted mt-3">
                  No goals yet
                </p>

              ) : (

                goals.map(
                  (g, index) => {

                    const percent =
                      (g.current_amount /
                        g.target_amount) * 100;

                    return (

                      <div
                        key={index}
                        className="mt-3"
                      >

                        <p>
                          {g.name}
                        </p>

                        <div
                          style={{
                            background: "#e5e7eb",
                            height: "8px",
                            borderRadius: "8px"
                          }}
                        >

                          <div
                            style={{
                              width:
                                `${percent}%`,
                              background:
                                "#b45309",
                              height: "8px",
                              borderRadius:
                                "8px"
                            }}
                          />

                        </div>

                        <small>
                          ₹{g.current_amount}
                          /
                          ₹{g.target_amount}
                        </small>

                      </div>

                    );

                  }
                )

              )}

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;