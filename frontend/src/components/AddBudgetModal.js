import React, { useState } from "react";
import { toast } from "react-toastify";

function AddBudgetModal({
  onClose,
  refreshBudgets,
  month
}) {

const [category, setCategory] =
  useState("Food");

  const [amount, setAmount] =
    useState("");

  const [selectedMonth, setSelectedMonth] =
  useState(month || "");

  const handleSubmit =
    async () => {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      await fetch(
        "http://localhost:5000/add-budget",
        {
          method: "POST",
          headers: {
            "Content-Type":
            "application/json"
          },
          body: JSON.stringify({
  user_id: user.user_id,
  category,
  amount: parseFloat(amount),

  month: selectedMonth   // ✅ FIXED
}),
        }
      );

      refreshBudgets();
        toast.success(
  "Budget added successfully!",
  {
    style: {
      background: "#f97316",
      color: "white",
      borderRadius: "12px"
    }
  }
);
      onClose();
    };

  return (

    /* DARK BACKGROUND */

    <div
      style={{

        position: "fixed",

        top: 0,
        left: 0,

        width: "100%",
        height: "100%",

        background: "rgba(0,0,0,0.5)",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        zIndex: 999

      }}
    >

      {/* MODAL BOX */}

      <div
        style={{

          background: "#fff200",

          padding: "30px",

          borderRadius: "12px",

          width: "420px",

          position: "relative"

        }}
      >

        {/* CLOSE BUTTON */}

        <span
          onClick={onClose}
          style={{

            position: "absolute",

            right: "15px",

            top: "10px",

            cursor: "pointer",

            fontSize: "18px"

          }}
        >
          ×
        </span>

        <h5 className="fw-bold mb-3">
          Set Category Budget
        </h5>

        {/* CATEGORY */}

        <label>
          Category
        </label>

        <select
  className="form-control mt-2"

  value={category}

  onChange={(e) =>
    setCategory(e.target.value)
  }
>

  <option value="Food">
    Food
  </option>

  <option value="Transport">
    Transport
  </option>

  <option value="Shopping">
    Shopping
  </option>

  <option value="Bills">
    Bills
  </option>

  <option value="Entertainment">
    Entertainment
  </option>

</select>

        {/* AMOUNT */}

        <label className="mt-3">
          Budget Limit (₹)
        </label>

        <input
          type="number"
          className="form-control mt-2"
          placeholder="0.00"
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        {/* MONTH */}

        <label className="mt-3">
  Month
</label>

<input
  type="month"
  className="form-control mt-2"

  value={selectedMonth}

  onChange={(e) =>
    setSelectedMonth(e.target.value)
  }
/>


        {/* BUTTON */}

        <button

          className="orange-btn w-100 mt-4"

          onClick={handleSubmit}

        >
          Set Budget
        </button>

      </div>

    </div>

  );

}

export default AddBudgetModal;