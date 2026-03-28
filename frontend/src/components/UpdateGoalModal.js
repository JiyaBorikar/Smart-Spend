import React, { useState } from "react";

function UpdateGoalModal({
  goal,
  onClose,
  refreshGoals
}) {

  const [amount, setAmount] =
    useState(goal.current_amount);

  const handleSubmit =
    async () => {

      await fetch(
        `http://localhost:5000/update-goal/${goal.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({

            current_amount:
              parseFloat(amount)

          })

        }
      );

      refreshGoals();

      onClose();

    };

  return (

    <div
      style={{

        position: "fixed",

        top: 0,
        left: 0,

        width: "100%",
        height: "100%",

        background:
          "rgba(0,0,0,0.5)",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        zIndex: 999

      }}
    >

      <div
        style={{

          background: "#fff200",

          padding: "30px",

          borderRadius: "14px",

          width: "420px",

          position: "relative"

        }}
      >

        {/* ✅ CROSS BUTTON */}

        <span
          onClick={onClose}
          style={{

            position: "absolute",

            right: "15px",

            top: "10px",

            cursor: "pointer",

            fontSize: "20px",

            fontWeight: "bold"

          }}
        >
          ×
        </span>

        <h5 className="fw-bold mb-3">
          Update Goal Progress
        </h5>

        {/* Goal Name */}

        <p>

          Goal:
          {" "}
          <strong>
            {goal.name}
          </strong>

        </p>

        <p className="text-muted">

          Target:
          {" "}
          ₹{goal.target_amount}

        </p>

        {/* Amount */}

        <label>
          Current Amount (₹)
        </label>

        <input
          type="number"
          className="form-control mt-2"

          value={amount}

          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        {/* Button */}

        <button
          className="orange-btn w-100 mt-4"

          onClick={handleSubmit}
        >
          Update Progress
        </button>

      </div>

    </div>

  );

}

export default UpdateGoalModal;