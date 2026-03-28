import React,
{
  useEffect,
  useState
} from "react";

import Sidebar from "./Sidebar";

function TransactionPage() {

  const [transactions,
    setTransactions] =
    useState([]);

  const [filter,
    setFilter] =
    useState("All");

  /* FETCH */

  const fetchTransactions =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem("user")
          );

        const res =
          await fetch(
            `http://localhost:5000/transactions/${user.user_id}`
          );

        const data =
          await res.json();

        setTransactions(data);

      } catch (error) {

        console.error(
          "Transaction fetch error:",
          error
        );

      }

    };

  useEffect(() => {

    fetchTransactions();

  }, []);

  /* FILTER */

  const filteredTransactions =
    filter === "All"

      ? transactions

      : transactions.filter(
          t => t.type === filter.toLowerCase()
        );

  /* CALCULATIONS */

  const totalIncome =
    transactions
      .filter(t => t.type === "income")
      .reduce(
        (sum, t) =>
          sum + t.amount,
        0
      );

  const totalExpense =
    transactions
      .filter(t => t.type === "expense")
      .reduce(
        (sum, t) =>
          sum + t.amount,
        0
      );

  return (

    <div style={{ display: "flex" }}>

      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#f9fafb"
        }}
      >

        {/* HEADER */}

        <div className="d-flex justify-content-between">

          <div>

            <h2 className="fw-bold">

              Transaction History

            </h2>

            <p className="text-muted">

              Complete view of your financial activities

            </p>

          </div>

          {/* FILTER */}

          <select
      value={filter}
      onChange={(e) =>
        setFilter(e.target.value)
      }
      style={{

        height: "36px",

        padding: "4px 10px",

        borderRadius: "8px",

        border:
          "2px solid #fde047",

        fontSize: "14px",

        background: "white",

        cursor: "pointer"

      }}
    >

            <option>
              All
            </option>

            <option>
              Income
            </option>

            <option>
              Expense
            </option>

          </select>

        </div>

        {/* SUMMARY CARDS */}

        <div className="row mt-4">

          <div className="col-md-4">

            <div
              style={{
                padding: "20px",
                borderRadius: "16px",
                border:
                  "2px solid #fde047",
                background: "white"
              }}
            >

              <p>Total Transactions</p>

              <h2>
                {transactions.length}
              </h2>

            </div>

          </div>

          <div className="col-md-4">

            <div
              style={{
                padding: "20px",
                borderRadius: "16px",
                background: "#d1fae5"
              }}
            >

              <p>Total Income</p>

              <h2
                style={{
                  color: "#16a34a"
                }}
              >

                ₹{totalIncome}

              </h2>

            </div>

          </div>

          <div className="col-md-4">

            <div
              style={{
                padding: "20px",
                borderRadius: "16px",
                background: "#fee2e2"
              }}
            >

              <p>Total Expenses</p>

              <h2
                style={{
                  color: "#dc2626"
                }}
              >

                ₹{totalExpense}

              </h2>

            </div>

          </div>

        </div>

        {/* ALL TRANSACTIONS */}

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

          <div
            style={{
              padding: "18px",
              borderBottom:
                "2px solid #fde047"
            }}
          >

            <h5>
              All Transactions
            </h5>

          </div>

          {filteredTransactions.map(
            (t, index) => (

            <div key={index}>

              <div
                className="d-flex justify-content-between"
                style={{
                  padding: "18px"
                }}
              >

                {/* LEFT */}

                <div>

                  <h6>
                    {t.title}
                  </h6>

                  <small>

                    {t.category &&
                      <span
                        style={{
                          background:
                            "#fff200",

                          padding:
                            "3px 10px",

                          borderRadius:
                            "20px",

                          marginRight:
                            "8px"
                        }}
                      >
                        {t.category}
                      </span>
                    }

                    {t.date}

                  </small>

                </div>

                {/* RIGHT */}

                <h5
                  style={{

                    color:
                      t.type === "income"
                        ? "#16a34a"
                        : "#dc2626"

                  }}
                >

                  {t.type === "income"
                    ? "+"
                    : "-"}

                  ₹{t.amount}

                </h5>

              </div>

              {index !==
                filteredTransactions.length - 1 && (

                <div
                  style={{
                    height: "1px",
                    background:
                      "#fde047"
                  }}
                />

              )}

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default TransactionPage;