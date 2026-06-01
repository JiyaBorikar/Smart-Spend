import React, { useState } from "react";
import { toast } from "react-toastify";

function AddGoalModal({
  onClose,
  refreshGoals
}) {

  const [name, setName] =
    useState("");

  const [target, setTarget] =
    useState("");

  const [current, setCurrent] =
    useState("");

  const [deadline, setDeadline] =
    useState("");

  const handleSubmit =
    async () => {

      const user =
        JSON.parse(
          localStorage.getItem("user")
        );

      await fetch(
        "http://localhost:5000/add-goal",
        {

          method: "POST",

          headers: {

            "Content-Type":
            "application/json"

          },

          body: JSON.stringify({

            user_id: user.user_id,

            name,

            target_amount:
              parseFloat(target),

            current_amount:
              parseFloat(current),

            deadline

          })

        }
      );

      refreshGoals();
       toast.success(
  "Goal added successfully!",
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

          borderRadius: "12px",

          width: "420px",

          position: "relative"

        }}
      >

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

          ×

        </span>

        <h5 className="fw-bold mb-3">

          Create Savings Goal

        </h5>

        {/* NAME */}

        <label>

          Goal Name

        </label>

        <input

          className="form-control mt-2"

          placeholder="e.g., Vacation, New Laptop"

          onChange={(e) =>
            setName(e.target.value)
          }

        />

        {/* TARGET */}

        <label className="mt-3">

          Target Amount (₹)

        </label>

        <input

          type="number"

          className="form-control mt-2"

          placeholder="0.00"

          onChange={(e) =>
            setTarget(e.target.value)
          }

        />

        {/* CURRENT */}

        <label className="mt-3">

          Current Amount (₹)

        </label>

        <input

          type="number"

          className="form-control mt-2"

          placeholder="0"

          onChange={(e) =>
            setCurrent(e.target.value)
          }

        />

        {/* DEADLINE */}

        <label className="mt-3">

          Deadline

        </label>

        <input

          type="date"

          className="form-control mt-2"

          onChange={(e) =>
            setDeadline(e.target.value)
          }

        />

        {/* BUTTON */}

        <button

          className="orange-btn w-100 mt-4"

          onClick={handleSubmit}

        >

          Create Goal

        </button>

      </div>

    </div>

  );

}

export default AddGoalModal;