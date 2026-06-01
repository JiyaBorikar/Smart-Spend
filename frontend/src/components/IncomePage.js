import React,
{
  useEffect,
  useState
}
from "react";

import Sidebar from "./Sidebar";
import AddIncomeModal from "./AddIncomeModal";
import { toast } from "react-toastify";

function IncomePage() {

  const [incomes, setIncomes] =
    useState([]);

  const [showModal,
  setShowModal] =
    useState(false);

  const fetchIncome =
    async () => {

      const user =
        JSON.parse(
          localStorage.getItem("user")
        );

      const res =
        await fetch(
`http://localhost:5000/income-history/${user.user_id}`
        );

      const data =
        await res.json();

      setIncomes(data);

    };

  useEffect(() => {

    fetchIncome();

  }, []);

  /* DELETE */

  const deleteIncome =
  async (id) => {

    await fetch(
`http://localhost:5000/delete-income/${id}`,
      { method: "DELETE" }
    );

    fetchIncome();

    toast.success(
      "Income deleted successfully!",
      {
        style: {
          background: "#f97316",
          color: "white",
          borderRadius: "12px"
        }
      }
    );

  };

  /* TOTAL */

  const totalIncome =
    incomes.reduce(
      (sum, i) =>
        sum + i.amount,
      0
    );

  return (

    <div style={{ display: "flex" }}>

      <Sidebar />

      <div style={{
        flex: 1,
        padding: "30px"
      }}>

        {/* HEADER */}

        <div className="d-flex justify-content-between align-items-center">

          <div>

            <h2 className="fw-bold">
              Income
            </h2>

            <p className="text-muted">
              Track all your income sources
            </p>

          </div>

          <button
            className="orange-btn"
            onClick={() =>
              setShowModal(true)
            }
          >

            + Add Income

          </button>

        </div>

        {/* TOTAL CARD */}

        <div
          className="mt-4 p-4"
          style={{

            background:
              "#16a34a",

            color: "white",

            borderRadius:
              "16px"

          }}
        >

          <h5>
            Total Income
          </h5>

          <h1>

            ₹{totalIncome}

          </h1>

          <p>

            {incomes.length}
            {" "}
            income entries

          </p>

        </div>

        {/* LIST */}

        <div
  className="mt-4"
  style={{

    background: "white",

    borderRadius: "16px",

    border:
      "2px solid #fde047",  // yellow border

    overflow: "hidden"

  }}
>

         <div
  style={{
    padding: "18px 20px",

    borderBottom:
      "2px solid #fde047"
  }}
>

  <h5 className="fw-bold m-0">

    All Income Entries

  </h5>

</div>

{incomes.map((income, index) => (

  <div key={income.id}>

    <div
      className="d-flex justify-content-between align-items-center"
      style={{
        padding: "18px 20px"
      }}
    >

      {/* LEFT SIDE */}

      <div>

        <div
          style={{
            fontWeight: "600",
            fontSize: "16px"
          }}
        >

          {income.source}

        </div>

        <div
          style={{
            color: "#6b7280",
            fontSize: "14px"
          }}
        >

          {income.date}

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

        <span
          style={{
            color: "#16a34a",
            fontWeight: "700",
            fontSize: "20px"
          }}
        >

          ₹{income.amount}

        </span>

        <span
          style={{
            cursor: "pointer",
            fontSize: "18px",
            color: "#ef4444"
          }}
          onClick={() =>
            deleteIncome(income.id)
          }
        >

          🗑

        </span>

      </div>

    </div>

    {/* ⭐ YELLOW DIVIDER BETWEEN ITEMS */}

    {index !== incomes.length - 1 && (

      <div
        style={{
          height: "1px",
          background: "#fde047"
        }}
      />

    )}

  </div>

))}

        </div>

      </div>

      {/* MODAL */}

      {showModal && (

        <AddIncomeModal

          onClose={() =>
            setShowModal(false)
          }

          refreshIncome={
            fetchIncome
          }

        />

      )}

    </div>

  );

}

export default IncomePage;