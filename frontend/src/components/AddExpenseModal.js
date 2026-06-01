import React, { useState } from "react";
import { toast } from "react-toastify";

function AddExpenseModal({
  onClose,
  refreshExpenses
}) {

  const [category, setCategory] =
    useState("Food");

  const [amount, setAmount] =
    useState("");

  const [description,
    setDescription] =
    useState("");

  const [date, setDate] =
    useState("");

  /* SUBMIT */

  const handleSubmit =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem("user")
          );

        await fetch(
          "http://localhost:5000/add-expense",
          {

            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

              user_id:
                user.user_id,

              category,

              amount:
                parseFloat(amount),

              description,

              date

            })

          }
        );

        refreshExpenses();

toast.success(
  "Expense added successfully!",
  {
    style: {
      background: "#f97316",
      color: "white",
      borderRadius: "12px"
    }
  }
);

onClose();

      } catch (error) {

        console.error(
          "Expense Add Error:",
          error
        );

      }

    };

  return (

    /* BACKDROP */

    <div
      style={{

        position: "fixed",

        top: 0,

        left: 0,

        width: "100%",

        height: "100%",

        background:
          "rgba(0,0,0,0.6)",

        display: "flex",

        justifyContent:
          "center",

        alignItems:
          "center",

        zIndex: 999

      }}
    >

      {/* MODAL */}

      <div
        style={{

          background: "#fff200",

          padding: "30px",

          borderRadius: "16px",

          width: "420px",

          position: "relative"

        }}
      >

        {/* CLOSE BUTTON */}

        <span
          onClick={onClose}
          style={{

            position: "absolute",

            right: "18px",

            top: "12px",

            cursor: "pointer",

            fontSize: "18px",

            fontWeight: "bold"

          }}
        >

          ✕

        </span>

        {/* TITLE */}

        <h5
          style={{
            fontWeight: "700"
          }}
        >

          Add New Expense

        </h5>

        {/* CATEGORY */}

        <label className="mt-3">
          Category
        </label>

        <select

          className="form-control mt-2"

          value={category}

          onChange={(e) =>
            setCategory(e.target.value)
          }

          style={{

            borderRadius: "12px",

            padding: "10px"

          }}

        >

          <option>
            Food
          </option>

          <option>
            Transport
          </option>

          <option>
            Entertainment
          </option>

          <option>
            Shopping
          </option>

          <option>
            Bills
          </option>

          <option>
            Health
          </option>

          <option>
            Education
          </option>

          <option>
            Other
          </option>

        </select>

        {/* AMOUNT */}

        <label className="mt-3">
          Amount (₹)
        </label>

        <input

          type="number"

          placeholder="0.00"

          className="form-control mt-2"

          value={amount}

          onChange={(e) =>
            setAmount(e.target.value)
          }

          style={{
            borderRadius: "12px",
            padding: "10px"
          }}

        />

        {/* DESCRIPTION */}

        <label className="mt-3">
          Description
        </label>

        <input

          type="text"

          placeholder="Brief description"

          className="form-control mt-2"

          value={description}

          onChange={(e) =>
            setDescription(e.target.value)
          }

          style={{
            borderRadius: "12px",
            padding: "10px"
          }}

        />

        {/* DATE */}

        <label className="mt-3">
          Date
        </label>

        <input

          type="date"

          className="form-control mt-2"

          value={date}

          onChange={(e) =>
            setDate(e.target.value)
          }

          style={{
            borderRadius: "12px",
            padding: "10px"
          }}

        />

        {/* BUTTON */}

        <button

          onClick={handleSubmit}

          style={{

            background: "#b45309",

            color: "white",

            border: "none",

            borderRadius: "25px",

            padding: "12px",

            width: "100%",

            marginTop: "20px",

            fontWeight: "600"

          }}

        >

          Add Expense

        </button>

      </div>

    </div>

  );

}

export default AddExpenseModal;