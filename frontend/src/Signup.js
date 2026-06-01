import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiTrendingUp,
  FiEye,
  FiEyeOff
} from "react-icons/fi";

import "./Auth.css";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  // SHOW PASSWORD

  const [showPassword,
    setShowPassword] =
    useState(false);

  // VALIDATION ERRORS

  const [errors, setErrors] =
    useState({});

  // VALIDATION FUNCTION

  const validateForm = () => {

    let newErrors = {};

    // NAME VALIDATION

    if (!name.trim()) {

      newErrors.name =
        "Full Name is required";

    } else if (
      name.trim().length < 3
    ) {

      newErrors.name =
        "Name must be at least 3 characters";

    }

    // EMAIL VALIDATION

    if (!email.trim()) {

      newErrors.email =
        "Email is required";

    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
    ) {

      newErrors.email =
        "Invalid email address";

    }

    // PASSWORD VALIDATION

    if (!password) {

      newErrors.password =
        "Password is required";

    } else if (
      password.length < 6
    ) {

      newErrors.password =
        "Password must be at least 6 characters";

    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );

  };

  const handleSignup = async () => {

    // RUN VALIDATION

    if (!validateForm()) {

      return;

    }

    try {

      const res = await fetch(
        "http://127.0.0.1:5000/signup",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data =
        await res.json();

      if (res.ok) {

        // STORE CURRENT USER

        localStorage.setItem(
          "user",
          JSON.stringify(data)
        );

        localStorage.setItem(
          "loggedInEmail",
          email
        );

        alert(
          "Account Created Successfully!"
        );

        navigate("/login");

      } else {

        alert(data.error);

      }

    } catch (error) {

      alert("Server not reachable");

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

        {/* LEFT PANEL */}

        <div className="col-md-6 left-panel">

          {/* SMARTSPEND LOGO */}

          <div
            className=
              "d-flex align-items-center mb-4"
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

          <h1 className="mt-4 auth-title">

            Transform Your Financial Future

          </h1>

          <p className="text-muted">

            Track expenses, set budgets,
            and let AI help you make
            smarter financial decisions.

          </p>

          <img
            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
            className="img-fluid rounded mt-4"
            alt="plant"
          />

        </div>


        {/* RIGHT PANEL */}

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

              Create Account

            </h3>

            <p className="text-muted">

              Start your journey
              to financial wellness

            </p>

            {/* NAME */}

            <input
              className={`form-control mb-1 ${
                errors.name
                  ? "is-invalid"
                  : ""
              }`}
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            {errors.name && (

              <div className=
                "text-danger mb-2"
              >

                {errors.name}

              </div>

            )}

            {/* EMAIL */}

            <input
              className={`form-control mb-1 ${
                errors.email
                  ? "is-invalid"
                  : ""
              }`}
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            {errors.email && (

              <div className=
                "text-danger mb-2"
              >

                {errors.email}

              </div>

            )}

            {/* PASSWORD */}

            <div
              className=
                "position-relative mb-1"
            >

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                className={`form-control ${
                  errors.password
                    ? "is-invalid"
                    : ""
                }`}
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
              />

              {/* EYE ICON */}

              <span
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "50%",
                  transform:
                    "translateY(-50%)",
                  cursor: "pointer",
                  color: "#6b7280"
                }}
              >

                {showPassword
                  ? <FiEyeOff />
                  : <FiEye />}

              </span>

            </div>

            {errors.password && (

              <div className=
                "text-danger mb-3"
              >

                {errors.password}

              </div>

            )}

            {/* BUTTON */}

            <button
              className=
                "btn orange-btn w-100"
              onClick={handleSignup}
            >

              Create Account

            </button>

            {/* LOGIN LINK */}

            <p className=
              "mt-3 text-center"
            >

              Already have an account?

              <span
                style={{

                  color: "#f97316",

                  cursor: "pointer"

                }}
                onClick={() =>
                  navigate("/login")
                }
              >

                {" "}Sign In

              </span>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Signup;