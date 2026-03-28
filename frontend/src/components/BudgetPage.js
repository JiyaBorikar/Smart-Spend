import React,
{
  useState,
  useEffect,
  useCallback
} from "react";

import Sidebar from "./Sidebar";
import AddBudgetModal from "./AddBudgetModal";

function BudgetPage() {

  /* STATES */

  const [budgets,
    setBudgets] =
    useState([]);

  const [month,
    setMonth] =
    useState(
      new Date()
        .toISOString()
        .slice(0, 7) // YYYY-MM
    );

  const [showModal,
    setShowModal] =
    useState(false);

  /* FETCH BUDGETS */

  const fetchBudgets =
    useCallback(async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem("user")
          );

        const res =
          await fetch(
`http://localhost:5000/budgets/${user.user_id}/${month}`
          );

        const data =
          await res.json();

        setBudgets(data);

      } catch (error) {

        console.error(
          "Budget fetch error:",
          error
        );

      }

    }, [month]);

  useEffect(() => {

    fetchBudgets();

  }, [fetchBudgets]);

  /* TOTAL CALC */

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

              Budgets

            </h2>

            <p className="text-muted">

              Set spending limits and track your progress

            </p>

          </div>

          <button
            className="orange-btn"
            onClick={() =>
              setShowModal(true)
            }
          >

            + Set Budget

          </button>

        </div>

        {/* MONTH SELECT */}

        <div className="mt-3">

          <label>

            Select Month

          </label>

          <input

            type="month"

            value={month}

            className="form-control"

            style={{

              maxWidth: "250px",

              border:
                "2px solid #fde047",

              borderRadius: "10px"

            }}

            onChange={(e) => {

              setMonth(
                e.target.value
              );

            }}

          />

        </div>

        {/* BUDGET VS ACTUAL */}

        <div
          className="mt-4"
          style={{

            background: "white",

            borderRadius: "16px",

            border:
              "2px solid #fde047",

            padding: "20px"

          }}
        >

          <h5>

            Budget vs Actual Spending

          </h5>

          {budgets.length === 0 ? (

            <p className="text-muted mt-3">

              No budgets set for this month.

            </p>

          ) : (

            budgets.map(
              (b, index) => (

              <div
                key={index}
                className="mt-4"
              >

                {/* HEADER */}

                <div
                  className="d-flex justify-content-between"
                >

                  <h6>

                    {b.category}

                  </h6>

                  <div>

                    <span
                      style={{

                        color: "#16a34a",

                        fontWeight: "600"

                      }}
                    >

                      {b.percent}%

                    </span>

                    <div
                      style={{
                        fontSize: "14px"
                      }}
                    >

                      ₹{b.spent}
                      / ₹{b.amount}

                    </div>

                  </div>

                </div>

                {/* PROGRESS BAR */}

                <div
                  style={{

                    height: "8px",

                    background: "#e5e7eb",

                    borderRadius: "10px",

                    marginTop: "6px"

                  }}
                >

                  <div
                    style={{

                      width:
                        `${b.percent}%`,

                      height: "8px",

                      background:
                        "#22c55e",

                      borderRadius: "10px"

                    }}
                  />

                </div>

                <p
                  style={{

                    fontSize: "14px",

                    marginTop: "5px"

                  }}
                >

                  ₹{b.remaining} remaining

                </p>

                {/* DIVIDER */}

                {index !==
                  budgets.length - 1 && (

                  <div
                    style={{

                      height: "1px",

                      background:
                        "#fde047",

                      marginTop: "12px"

                    }}
                  />

                )}

              </div>

            ))

          )}

        </div>

        {/* YOUR BUDGET LIST */}

        <div
          className="mt-4"
          style={{

            background: "white",

            borderRadius: "16px",

            border:
              "2px solid #fde047",

            padding: "20px"

          }}
        >

          <h5>

            Your Budgets for {month}

          </h5>

          {budgets.map(
            (b, i) => (

            <div
              key={i}
              style={{

                background: "#f3f4f6",

                padding: "12px",

                borderRadius: "10px",

                marginTop: "12px",

                display: "flex",

                justifyContent:
                  "space-between"

              }}
            >

              <span>

                {b.category}

              </span>

              <span
                style={{

                  color: "#b45309",

                  fontWeight: "600"

                }}
              >

                ₹{b.amount}

              </span>

            </div>

          ))

          }

        </div>

        {/* MODAL */}

        {showModal && (

          <AddBudgetModal

            onClose={() =>
              setShowModal(false)
            }

            refreshBudgets={
              fetchBudgets
            }

            month={month}

          />

        )}

      </div>

    </div>

  );

}

export default BudgetPage;