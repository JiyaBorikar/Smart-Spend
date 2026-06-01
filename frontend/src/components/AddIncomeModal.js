import React,
{ useState }
from "react";

import { toast } from "react-toastify";

function AddIncomeModal({
  onClose,
  refreshIncome
}) {

  const [source,
  setSource] =
    useState("");

  const [amount,
  setAmount] =
    useState("");

  const [date,
  setDate] =
    useState("");

  const handleSubmit =
    async () => {

      const user =
        JSON.parse(
          localStorage.getItem("user")
        );

      await fetch(
        "http://localhost:5000/add-income",
        {

          method: "POST",

          headers: {

            "Content-Type":
            "application/json"

          },

          body: JSON.stringify({

            user_id:
              user.user_id,

            source,

            amount:
              parseFloat(amount),

            date

          })

        }
      );

      refreshIncome();

toast.success(
  "Income added successfully!",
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

    <div style={{

      position: "fixed",

      top: 0,
      left: 0,

      width: "100%",
      height: "100%",

      background:
        "rgba(0,0,0,0.5)",

      display: "flex",

      justifyContent:
        "center",

      alignItems:
        "center"

    }}>

      <div style={{

        background: "#fff200",

        padding: "30px",

        borderRadius: "12px",

        width: "420px",

        position: "relative"

      }}>

        {/* CLOSE */}

        <span
          onClick={onClose}
          style={{

            position: "absolute",

            right: "15px",

            top: "10px",

            cursor: "pointer"

          }}
        >

          ✕

        </span>

        <h5>

          Add New Income

        </h5>

        <label className="mt-3">

          Source

        </label>

        <input

          className="form-control mt-2"

          placeholder="e.g., Salary, Freelance, Gift"

          onChange={(e) =>
            setSource(e.target.value)
          }

        />

        <label className="mt-3">

          Amount (₹)

        </label>

        <input

          type="number"

          className="form-control mt-2"

          placeholder="0.00"

          onChange={(e) =>
            setAmount(e.target.value)
          }

        />

        <label className="mt-3">

          Date

        </label>

        <input

          type="date"

          className="form-control mt-2"

          onChange={(e) =>
            setDate(e.target.value)
          }

        />

        <button

          className="orange-btn w-100 mt-4"

          onClick={handleSubmit}

        >

          Add Income

        </button>

      </div>

    </div>

  );

}

export default AddIncomeModal;