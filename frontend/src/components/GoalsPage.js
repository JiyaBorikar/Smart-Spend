import React,
{
  useState,
  useEffect
} from "react";
import { toast } from "react-toastify";


import Sidebar from "./Sidebar";
import AddGoalModal from "./AddGoalModal";
import UpdateGoalModal from "./UpdateGoalModal";

function GoalsPage() {

  const [goals,
    setGoals] =
    useState([]);

  const [showModal,
    setShowModal] =
    useState(false);

  const [selectedGoal,
    setSelectedGoal] =
    useState(null);

  /* FETCH GOALS */

  const fetchGoals =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem("user")
          );

        const res =
          await fetch(
`http://localhost:5000/goals/${user.user_id}`
          );

        const data =
          await res.json();

        setGoals(data);

      } catch (error) {

        console.error(
          "Goal fetch error:",
          error
        );

      }

    };

  useEffect(() => {

    fetchGoals();

  }, []);

  /* DELETE */

  const deleteGoal =
    async (id) => {

      await fetch(
`http://localhost:5000/delete-goal/${id}`,
        {
          method: "DELETE"
        }
      );

      fetchGoals();

toast.success(
  "Goal deleted successfully!",
  {
    style: {
      background: "#f97316",
      color: "white",
      borderRadius: "12px"
    }
  }
);

    };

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

              Savings Goals

            </h2>

            <p className="text-muted">

              Track your progress toward financial milestones

            </p>

          </div>

          <button
  className="orange-btn"
  style={{
    padding: "8px 18px",
    borderRadius: "20px",
    fontSize: "14px",
    height: "38px"
  }}
  onClick={() =>
    setShowModal(true)
  }
>
  + New Goal
</button>

        </div>

        {/* GOALS LIST */}

{/* GOALS LIST */}

<div
  className="mt-4"
  style={{

    maxWidth: "750px"

  }}
>

  {goals.length === 0 ? (

    <div
      style={{
        textAlign: "center",
        marginTop: "120px",
        color: "#9ca3af",
        fontSize: "18px"
      }}
    >

      No savings goals yet. Create your first goal!

    </div>

  ) : (

    goals.map((goal) => {

      const percent =
        Math.round(
          (goal.current_amount /
            goal.target_amount) * 100
        );

      const remaining =
        goal.target_amount -
        goal.current_amount;

      return (

        <div
          key={goal.id}
          style={{

            border: "1.5px solid #fde047",

            borderRadius: "16px",

            padding: "20px",

            marginBottom: "20px",

            maxWidth: "700px",

            position: "relative"

          }}
        >

          {/* DELETE BUTTON */}

          <span
            onClick={() =>
              deleteGoal(goal.id)
            }
            style={{

              position: "absolute",

              right: "15px",

              top: "15px",

              color: "red",

              cursor: "pointer"

            }}
          >
            🗑
          </span>

          {/* GOAL NAME */}

          <h5
            className="fw-bold"
            style={{
              marginBottom: "5px"
            }}
          >
            {goal.name}
          </h5>

          {/* Deadline */}

          <p className="text-muted">

            Deadline:
            {" "}
            {goal.deadline}

          </p>

          {/* Percentage */}

          <h3
            className="fw-bold"
            style={{
              marginTop: "10px"
            }}
          >
            {percent}%
          </h3>

          {/* Progress Bar */}

          <div
            style={{

              background: "#e5e7eb",

              height: "8px",

              borderRadius: "8px",

              marginBottom: "10px"

            }}
          >

            <div
              style={{

                width: `${percent}%`,

                background: "#b45309",

                height: "8px",

                borderRadius: "8px"

              }}
            />

          </div>

          {/* Amount */}

          <p>

            ₹{goal.current_amount}
            {" / "}
            ₹{goal.target_amount}

          </p>

          {/* Remaining */}

          <div
            className="d-flex justify-content-between align-items-center"
          >

            <div>

              <small className="text-muted">
                Remaining
              </small>

              <br />

              <strong>
                ₹{remaining}
              </strong>

            </div>

            {/* Update Button */}

            <button
              className="yellow-btn"
              onClick={() =>
                setSelectedGoal(goal)
              }
            >
              Update Progress
            </button>

          </div>

        </div>

      );

    })

  )}

</div>

        {/* ADD MODAL */}

        {showModal && (

          <AddGoalModal

            onClose={() =>
              setShowModal(false)
            }

            refreshGoals={
              fetchGoals
            }

          />

        )}

        {/* UPDATE MODAL */}

        {selectedGoal && (

  <UpdateGoalModal

    goal={selectedGoal}

    onClose={() =>
      setSelectedGoal(null)
    }

    refreshGoals={
      fetchGoals
    }

  />

)}

      </div>

    </div>

  );

}

export default GoalsPage;