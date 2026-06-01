import React, { useState } from "react";
import { FiTrendingUp } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

const handleReset = async () => {

  try {

    const res = await fetch(
      "http://localhost:5000/forgot-password",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email
        })
      }
    );

    const data = await res.json();

    if (res.ok) {

      alert(data.message);

    } else {

      alert(data.message);

    }

  } catch (error) {

    alert("Server error");

  }

};

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#fdfdfc",
        padding: "40px"
      }}
    >

      {/* TOP LOGO */}

      <div
        className="d-flex justify-content-between align-items-center mb-5"
      >

        <div className="d-flex align-items-center">

          <div
            style={{
              width: "42px",
              height: "42px",
              background: "#f97316",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "white",
              marginRight: "12px"
            }}
          >

            <FiTrendingUp />

          </div>

          <h3
            className="fw-bold m-0"
            style={{
              color: "#3b2f2f"
            }}
          >

            SmartSpend

          </h3>

        </div>

        {/* LOGIN BUTTON */}

        <button
          className="btn"
          style={{
            borderRadius: "20px",
            padding: "8px 22px",
            border: "2px solid #f97316",
            color: "#f97316",
            background: "white",
            fontWeight: "600"
          }}
          onClick={() => navigate("/login")}
        >

          Login

        </button>

      </div>

      {/* MAIN SECTION */}

      <div className="container">

        <div className="row align-items-center">

          {/* LEFT SIDE */}

          <div className="col-md-6">

            <h1
              style={{
                fontSize: "58px",
                fontWeight: "700",
                color: "#3b2f2f",
                lineHeight: "1.1"
              }}
            >

              Reset Your Password

            </h1>

            <p
              className="mt-4"
              style={{
                color: "#6b7280",
                fontSize: "18px",
                maxWidth: "500px"
              }}
            >

              Don't worry! Enter your registered email
              and we'll send you a password reset link
              to securely access your SmartSpend account again.

            </p>

            {/* IMAGE */}

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              alt="reset-password"
              className="img-fluid mt-4"
              style={{
                borderRadius: "24px",
                width: "100%",
                maxWidth: "520px",
                height: "320px",
                objectFit: "cover",
                boxShadow:
                  "0px 8px 24px rgba(0,0,0,0.08)"
              }}
            />

          </div>

          {/* RIGHT SIDE */}

          <div className="col-md-6 d-flex justify-content-center">

            <div
              style={{
                background: "white",
                padding: "40px",
                borderRadius: "24px",
                width: "450px",
                boxShadow:
                  "0px 8px 24px rgba(0,0,0,0.08)"
              }}
            >

              <h2
                className="fw-bold mb-3"
                style={{
                  color: "#3b2f2f"
                }}
              >

                Forgot Password?

              </h2>

              <p
                style={{
                  color: "#6b7280"
                }}
              >

                Enter your email address below

              </p>

              <input
                type="email"
                className="form-control mt-4"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                style={{
                  height: "52px",
                  borderRadius: "12px"
                }}
              />

              <button
                className="btn w-100 mt-4"
                style={{
                  background:
                    "linear-gradient(to right, #f59e0b, #f97316)",
                  color: "white",
                  border: "none",
                  height: "52px",
                  borderRadius: "14px",
                  fontWeight: "600"
                }}
                onClick={handleReset}
              >

                Send Reset Link

              </button>

              <p
                className="text-center mt-4"
                style={{
                  color: "#6b7280"
                }}
              >

                Remember your password?

                <span
                  onClick={() => navigate("/login")}
                  style={{
                    color: "#f97316",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >

                  {" "}Login

                </span>

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ForgotPassword;