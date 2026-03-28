import React from "react";
import {
  useNavigate,
  useLocation
} from "react-router-dom";

/* ICONS */

import {
  FiHome,
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiTarget,
  FiBarChart2,
  FiBell,
  FiLogOut
} from "react-icons/fi";

function Sidebar() {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const menuItems = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiHome />
    },

    {
      name: "Income",
      path: "/income",
      icon: <FiTrendingUp />
    },

    {
      name: "Expenses",
      path: "/expenses",
      icon: <FiTrendingDown />
    },

    {
      name: "Transactions",
      path: "/transactions",
      icon: <FiDollarSign />
    },

    {
      name: "Budgets",
      path: "/budgets",
      icon: <FiTarget />
    },

    {
      name: "Goals",
      path: "/goals",
      icon: <FiTarget />
    },

    {
      name: "AI Insights",
      path: "/ai",
      icon: <FiBarChart2 />
    },

    {
      name: "Alerts",
      path: "/alerts",
      icon: <FiBell />
    }

  ];

  return (

    <div
      style={{

        width: "250px",

        background: "#ffffff",

        borderRight:
          "2px solid #fde047",

        height: "100vh",
        position: "sticky",
        top: "0",

        padding: "20px",

        display: "flex",

        flexDirection: "column",

        justifyContent:
          "space-between"

      }}
    >

      {/* TOP */}

      <div>

        {/* LOGO */}

        <div
          className="d-flex align-items-center mb-4"
        >

          <div
            style={{

              width: "42px",

              height: "42px",

              background: "#b45309",

              borderRadius: "10px",

              display: "flex",

              alignItems: "center",

              justifyContent: "center",

              color: "white",

              marginRight: "10px"

            }}
          >

            <FiTrendingUp />

          </div>

          <h5
            className="fw-bold m-0"
          >

            SmartSpend

          </h5>

        </div>

        {/* USER */}

        <div
          className="mb-4"
          style={{
            borderBottom:
              "2px solid #fde047",
            paddingBottom: "15px"
          }}
        >

          <div
            style={{
              fontWeight: "600"
            }}
          >

            {user?.name}

          </div>

          <div
            style={{
              color: "#6b7280",
              fontSize: "14px"
            }}
          >

            {user?.email}

          </div>

        </div>

        {/* MENU */}

        {menuItems.map(
          (item) => (

          <div

            key={item.path}

            onClick={() =>
              navigate(item.path)
            }

            style={{

              display: "flex",

              alignItems: "center",

              gap: "12px",

              padding: "12px",

              borderRadius: "14px",

              cursor: "pointer",

              marginBottom: "8px",

              background:

                location.pathname
                === item.path

                ? "#fff200"

                : "transparent"

            }}

          >

            <span
              style={{
                fontSize: "18px"
              }}
            >

              {item.icon}

            </span>

            <span
              style={{
                fontWeight:
                  location.pathname
                  === item.path

                  ? "600"

                  : "500"
              }}
            >

              {item.name}

            </span>

          </div>

        ))}

      </div>

      {/* LOGOUT */}

      <button

        onClick={() => {

          localStorage.removeItem(
            "user"
          );

          navigate("/login");

        }}

        style={{

          border:
            "2px solid #fde047",

          borderRadius: "30px",

          padding: "10px",

          background: "white",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          gap: "10px"

        }}

      >

        <FiLogOut />

        Logout

      </button>

    </div>

  );

}

export default Sidebar;