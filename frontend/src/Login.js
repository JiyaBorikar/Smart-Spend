import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiTrendingUp } from "react-icons/fi";
import "./Auth.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {

    try {

      const res = await fetch(
        "http://localhost:5000/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data =
        await res.json();

      if (res.ok) {

        localStorage.setItem(
          "user",
          JSON.stringify(data)
        );

        navigate("/dashboard");

      } else {

        alert(data.error);

      }

    } catch (error) {

      alert(
        "Server not reachable"
      );

    }

  };

  return (

    <div
      className="container-fluid auth-container"
      style={{

        background: "#e6f4ef",

        minHeight: "100vh"

      }}
    >

      <div className="row h-100">

        {/* LEFT SIDE */}

        <div className="col-md-6 left-panel">

          {/* ✅ SMARTSPEND LOGO */}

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

          {/* TITLE */}

          <h1 className="mt-4 auth-title">

            Transform Your Financial Future

          </h1>

          <p className="text-muted">

            Track expenses, set budgets,
            and let AI help you
            make smarter financial decisions.

          </p>

          <img
            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
            className="img-fluid rounded mt-4"
            alt="finance"
          />

        </div>


        {/* RIGHT SIDE */}

        <div className="col-md-6 right-panel">

          <div
            style={{

              background: "white",

              padding: "40px",

              borderRadius: "20px",

              boxShadow:
                "0px 6px 18px rgba(0,0,0,0.06)"

            }}
          >

            <h3 className="fw-bold">

              Welcome Back

            </h3>

            <p className="text-muted">

              Sign in to continue to your dashboard

            </p>

            <input
              className="form-control mb-3"
              placeholder="Email"
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button
              className="btn orange-btn w-100"
              onClick={handleLogin}
            >

              Sign In

            </button>

            <p className="mt-3 text-center">

              Don't have an account?

              <span
                style={{
                  color: "#f97316",
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate("/signup")
                }
              >

                {" "}Sign Up

              </span>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;