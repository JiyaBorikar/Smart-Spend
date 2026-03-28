import React from "react";
import { useNavigate } from "react-router-dom";
import { FaChartLine, FaShieldAlt, FaRobot } from "react-icons/fa";
import { FiTrendingUp } from "react-icons/fi";
import "./styles.css";

function Home() {
  const navigate = useNavigate();

  return (

  <div
    style={{

      background: "#e6f4ef",

      minHeight: "100vh"

    }}
  >

      {/* NAVBAR */}

      <nav
  style={{

    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    padding: "14px 30px",

    background: "#e6f4ef",   // light green bg

    borderBottom:
      "2px solid #f97316"   // orange border

  }}
>

  {/* LEFT — LOGO */}

  <div
    style={{

      display: "flex",

      alignItems: "center",

      gap: "10px"

    }}
  >

    {/* Orange Logo Box */}

   <div
  style={{

    width: "42px",

    height: "42px",

    borderRadius: "10px",

    background: "#b45309",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    color: "white"

  }}
>
  <FiTrendingUp size={18} />
</div>

    {/* SmartSpend Text */}

    <h5
      style={{

        margin: 0,

        fontWeight: "700",

        color: "#1f2937"

      }}
    >
      SmartSpend
    </h5>

  </div>


  {/* RIGHT — LOGIN BUTTON */}

  <button
    onClick={() => navigate("/login")}
    style={{

      border:
        "1.5px solid #f97316",

      background: "white",

      padding: "6px 18px",

      borderRadius: "20px",

      fontWeight: "500",

      color: "#1f2937"

    }}
  >

    Login

  </button>

</nav>

{/* HERO */}

<div
  style={{

    background: "#e6f4ef",

    paddingTop: "60px",

    paddingBottom: "80px"

  }}
>

  <div className="container">

    <div className="row align-items-center">

      {/* LEFT TEXT */}

      <div className="col-md-6">

        <h1
          style={{

            fontSize: "64px",

            fontWeight: "800",

            color: "#5b4636",

            lineHeight: "1.1"

          }}
        >

          Your Smart
          <br />

          Financial
          <br />

          Companion

        </h1>

        <p
          style={{

            marginTop: "20px",

            fontSize: "18px",

            color: "#475569",

            lineHeight: "1.7"

          }}
        >

          Transform basic expense tracking into a proactive financial assistant.
          SmartSpend uses AI to analyze spending patterns,
          predict expenses, and help you achieve savings goals.

        </p>

        {/* BUTTON */}

        <button
          onClick={() =>
            navigate("/signup")
          }
          style={{

            marginTop: "25px",

            background:
              "linear-gradient(135deg,#f97316,#ea580c)",

            border: "none",

            color: "white",

            padding: "12px 28px",

            borderRadius: "28px",

            fontWeight: "600",

            fontSize: "16px"

          }}
        >

          Get Started →

        </button>

      </div>

      {/* RIGHT IMAGE */}

      <div className="col-md-6 text-center">

        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"

          alt="hero"

          style={{

            width: "90%",

            borderRadius: "20px",

            boxShadow:
              "0px 10px 25px rgba(0,0,0,0.1)"

          }}
        />

      </div>

    </div>

  </div>

</div>


      {/* FEATURES */}

      <div className="container py-5 text-center">

        <h2 className="fw-bold mb-3">
          Smart Features for Smart Spending
        </h2>

        <p className="text-muted mb-5">
          Everything you need to take control of your finances
        </p>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="feature-card shadow-sm">

              <FaChartLine size={30} color="#f97316" />

              <h5 className="fw-bold mt-3">
                Income & Expense Tracking
              </h5>

              <p className="text-muted">
                Record all your financial transactions with ease.
                Keep track of income sources and expenses across categories.
              </p>

            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="feature-card shadow-sm">

              <FaShieldAlt size={30} color="#f97316" />

              <h5 className="fw-bold mt-3">
                Smart Budgets & Alerts
              </h5>

              <p className="text-muted">
                Set category-wise budgets and get instant alerts
                when you exceed limits.
              </p>

            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="feature-card shadow-sm">

              <FaRobot size={30} color="#f97316" />

              <h5 className="fw-bold mt-3">
                AI Insights & Forecasting
              </h5>

              <p className="text-muted">
                Machine learning analyzes spending patterns,
                predicts expenses, and detects unusual transactions.
              </p>

            </div>
          </div>

        </div>

      </div>


      {/* HOW IT WORKS */}

      <div className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          How It Works
        </h2>

        <div className="row text-center">

          <div className="col-md-4">

            <div className="step-circle mx-auto mb-3">
              1
            </div>

            <h5>Create Your Account</h5>

            <p className="text-muted">
              Signup in seconds and start your financial journey.
            </p>

          </div>

          <div className="col-md-4">

            <div className="step-circle mx-auto mb-3">
              2
            </div>

            <h5>Log Your Transactions</h5>

            <p className="text-muted">
              Record income and expenses as they happen.
              Set budgets for different categories.
            </p>

          </div>

          <div className="col-md-4">

            <div className="step-circle mx-auto mb-3">
              3
            </div>

            <h5>Get AI-Powered Insights</h5>

            <p className="text-muted">
              Let AI analyze your spending
              and provide personalized recommendations.
            </p>

          </div>

        </div>

      </div>


      {/* CTA */}

      <div className="container py-5">

        <div className="cta-card shadow text-center">

          <h3 className="fw-bold mb-3">
            Ready to Take Control?
          </h3>

          <p className="text-muted mb-4">
            Join students and young professionals
            who are already achieving their financial goals.
          </p>

          <button
            className="orange-btn"
            onClick={() => navigate("/dashboard")}
          >
            Get Started Free →
          </button>

        </div>

      </div>


      {/* FOOTER */}

      <div className="footer text-center">
        © 2026 SmartSpend. Your Eco-Smart Financial Companion.
      </div>

    </div>
  );
}

export default Home;