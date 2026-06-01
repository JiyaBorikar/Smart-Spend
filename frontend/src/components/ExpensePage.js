import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

import Sidebar from "./Sidebar";
import AddExpenseModal from "./AddExpenseModal";

function ExpensePage() {

  const [showModal, setShowModal] =
    useState(false);

  const [expenses, setExpenses] =
    useState([]);

  /* FETCH EXPENSES */

  const fetchExpenses = async () => {

    try {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const res = await fetch(
        `http://localhost:5000/expense-history/${user.user_id}`
      );

      const data = await res.json();

      setExpenses(data);

    } catch (error) {

      console.error(
        "Expense fetch error:",
        error
      );

    }

  };

  useEffect(() => {

    fetchExpenses();

  }, []);

  /* DELETE EXPENSE */

  const deleteExpense =
    async (id) => {

      await fetch(
        `http://localhost:5000/delete-expense/${id}`,
        {
          method: "DELETE"
        }
      );

      fetchExpenses();

toast.success(
  "Expense deleted successfully!",
  {
    style: {
      background: "#f97316",
      color: "white",
      borderRadius: "12px"
    }
  }
);
         
    };

  /* TOTAL CALCULATION */

  const totalExpense =
    expenses.reduce(
      (sum, e) =>
        sum + e.amount,
      0
    );

  return (

    <div style={{ display: "flex" }}>

      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#f9fafb",
          minHeight: "100vh"
        }}
      >

        {/* HEADER */}

        <div className="d-flex justify-content-between align-items-center">

          <div>

            <h2 className="fw-bold">
              Expenses
            </h2>

            <p className="text-muted">
              Track your spending across categories
            </p>

          </div>

          {/* STANDARD BUTTON */}

          <button
            className="orange-btn"
            onClick={() =>
              setShowModal(true)
            }
          >

            + Add Expense

          </button>

        </div>

        {/* TOTAL CARD */}

        <div
          className="mt-4 p-4"
          style={{

            background:
              "linear-gradient(90deg,#ef4444,#dc2626)",

            color: "white",

            borderRadius: "16px"

          }}
        >

          <h6>Total Expenses</h6>

          <h1
            style={{
              fontWeight: "700"
            }}
          >

            ₹{totalExpense}

          </h1>

          <p>

            {expenses.length} transactions

          </p>

        </div>

        {/* ALL EXPENSES BOX */}

        <div
          className="mt-4"
          style={{

            background: "white",

            borderRadius: "16px",

            border:
              "2px solid #fde047",

            overflow: "hidden"

          }}
        >

          {/* HEADER */}

          <div
            style={{
              padding: "18px 20px",

              borderBottom:
                "2px solid #fde047"
            }}
          >

            <h5 className="fw-bold m-0">

              All Expenses

            </h5>

          </div>

          {/* EMPTY STATE */}

          {expenses.length === 0 ? (

            <p
              className="text-muted text-center"
              style={{
                padding: "30px"
              }}
            >

              No expenses yet.
              Start tracking your spending!

            </p>

          ) : (

            /* EXPENSE LIST */

            expenses.map(
              (exp, index) => (

              <div key={exp.id}>

                <div
                  className="d-flex justify-content-between align-items-center"
                  style={{
                    padding: "18px 20px"
                  }}
                >

                  {/* LEFT SIDE */}

                  <div>

                    {/* CATEGORY */}

                    <span
                      style={{

                        background: "#fff200",

                        padding: "4px 12px",

                        borderRadius: "20px",

                        fontSize: "13px",

                        fontWeight: "500",

                        marginRight: "10px"

                      }}
                    >

                      {exp.category}

                    </span>

                    {/* DESCRIPTION */}

                    <span
                      style={{
                        fontWeight: "500",
                        fontSize: "16px"
                      }}
                    >

                      {exp.description}

                    </span>

                    {/* DATE */}

                    <div
                      style={{
                        fontSize: "14px",
                        color: "#6b7280",
                        marginTop: "4px"
                      }}
                    >

                      {exp.date}

                    </div>

                  </div>

                  {/* RIGHT SIDE */}

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "18px"
                    }}
                  >

                    {/* AMOUNT */}

                    <span
                      style={{

                        color: "#dc2626",

                        fontWeight: "700",

                        fontSize: "20px"

                      }}
                    >

                      ₹{exp.amount}

                    </span>

                    {/* DELETE */}

                    <span
                      style={{

                        cursor: "pointer",

                        fontSize: "18px",

                        color: "#ef4444"

                      }}
                      onClick={() =>
                        deleteExpense(exp.id)
                      }
                    >

                      🗑

                    </span>

                  </div>

                </div>

                {/* YELLOW DIVIDER */}

                {index !== expenses.length - 1 && (

                  <div
                    style={{
                      height: "1px",
                      background: "#fde047"
                    }}
                  />

                )}

              </div>

            ))

          )}

        </div>

        {/* MODAL */}

        {showModal && (

          <AddExpenseModal

            onClose={() =>
              setShowModal(false)
            }

            refreshExpenses={
              fetchExpenses
            }

          />

        )}

      </div>

    </div>

  );

}

export default ExpensePage;