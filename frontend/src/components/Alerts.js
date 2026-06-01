import React,
{
  useEffect,
  useState
}
from "react";
import { toast } from "react-toastify";

import Sidebar from "./Sidebar";

import {
  FiBell,
  FiAlertTriangle
}
from "react-icons/fi";

function Alerts() {

  const [alerts,
    setAlerts] =
    useState([]);

  const fetchAlerts =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          );

        const res =
          await fetch(

            `http://localhost:5000/alerts/${user.user_id}`

          );

        const data =
          await res.json();

        setAlerts(
  data.alerts || []
);

// SHOW TOAST FOR EACH ALERT

(data.alerts || []).forEach(
  (alert) => {

    toast.error(
      alert.message,
      {

        position: "top-right",

        autoClose: 5000,

        closeOnClick: true,

        pauseOnHover: true,

        draggable: true,

        style: {

          background: "#f97316",

          color: "white",

          borderRadius: "12px"

        }

      }
    );

  }
);

      }

      catch (error) {

        console.error(
          error
        );

      }

    };

  useEffect(() => {

    fetchAlerts();

  }, []);

  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh"
      }}
    >

      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#f9fafb"
        }}
      >

        {/* HEADER */}

        <h2 className="fw-bold">

          Alerts & Notifications

        </h2>

        <p className="text-muted">

          Stay informed about your budget
          and spending patterns

        </p>

        {/* ALERT BOX */}

        <div
          className="p-5 mt-4"
          style={{

            border:
              "1.5px solid #fde047",

            borderRadius:
              "16px",

            background:
              "white",

            textAlign:
              "center"

          }}
        >

          {alerts.length === 0 ? (

            <>

              <FiBell
                size={40}
                color="#9ca3af"
              />

              <p
                className="mt-3 text-muted"
              >

                No alerts yet.
                You'll be notified when
                budgets are exceeded
                or unusual activity is detected.

              </p>

            </>

          ) : (

            alerts.map(
              (alert, index) => (

                <div

                  key={index}

                  className="p-3 mb-3"

                  style={{

                    background:
                      "#fee2e2",

                    borderRadius:
                      "10px",

                    display:
                      "flex",

                    alignItems:
                      "center",

                    gap: "10px"

                  }}

                >

                  <FiAlertTriangle
                    color="red"
                  />

                  <span>

                    {alert.message}

                  </span>

                </div>

              )
            )

          )}

        </div>

      </div>

    </div>

  );

}

export default Alerts;