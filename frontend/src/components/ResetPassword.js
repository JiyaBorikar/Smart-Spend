import React, { useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import {
  FiTrendingUp,
  FiEye,
  FiEyeOff
} from "react-icons/fi";

function ResetPassword() {

  const { email } = useParams();

  const navigate = useNavigate();

  const [newPassword,
    setNewPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");

  // SHOW PASSWORD STATES

  const [showNewPassword,
    setShowNewPassword] =
    useState(false);

  const [showConfirmPassword,
    setShowConfirmPassword] =
    useState(false);

  // ERROR STATE

  const [errors,
    setErrors] =
    useState({});

  // VALIDATION FUNCTION

  const validateForm = () => {

    let newErrors = {};

    // NEW PASSWORD VALIDATION

    if (!newPassword) {

      newErrors.newPassword =
        "New password is required";

    } else if (
      newPassword.length < 6
    ) {

      newErrors.newPassword =
        "Password must be at least 6 characters";

    }

    // CONFIRM PASSWORD VALIDATION

    if (!confirmPassword) {

      newErrors.confirmPassword =
        "Please confirm password";

    } else if (
      newPassword !== confirmPassword
    ) {

      newErrors.confirmPassword =
        "Passwords do not match";

    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );

  };

  const handleUpdate =
    async () => {

      // RUN VALIDATION

      if (!validateForm()) {

        return;

      }

      try {

        const res = await fetch(
          "http://localhost:5000/reset-password",
          {

            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

              email,

              newPassword

            })

          }
        );

        const data =
          await res.json();

        alert(data.message);

        if (res.ok) {

          navigate("/login");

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

      {/* TOP HEADER */}

      <div
        className=
          "d-flex justify-content-between align-items-center mb-5"
      >

        <div
          className=
            "d-flex align-items-center"
        >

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

        <button
          className="btn"
          style={{

            border:
              "2px solid #f97316",

            color: "#f97316",

            borderRadius: "24px",

            padding: "8px 22px",

            fontWeight: "600",

            background: "white"

          }}
          onClick={() =>
            navigate("/login")
          }
        >

          Login

        </button>

      </div>

      {/* MAIN CONTENT */}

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

              Create New Password

            </h1>

            <p
              className="mt-4"
              style={{

                color: "#6b7280",

                fontSize: "18px",

                maxWidth: "500px"

              }}
            >

              Create a strong new password
              to secure your SmartSpend account.

            </p>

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

          <div
            className=
              "col-md-6 d-flex justify-content-center"
          >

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

                Reset Password

              </h2>

              <p
                style={{
                  color: "#6b7280"
                }}
              >

                Update your account password

              </p>

              {/* NEW PASSWORD */}

              <div
                className="position-relative mt-4"
              >

                <input
                  type={
                    showNewPassword
                      ? "text"
                      : "password"
                  }
                  className={`form-control ${
                    errors.newPassword
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="New Password"
                  onChange={(e) =>
                    setNewPassword(
                      e.target.value
                    )
                  }
                  style={{

                    height: "52px",

                    borderRadius: "12px"

                  }}
                />

                {/* EYE ICON */}

                <span
                  onClick={() =>
                    setShowNewPassword(
                      !showNewPassword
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

                  {showNewPassword
                    ? <FiEyeOff />
                    : <FiEye />}

                </span>

              </div>

              {errors.newPassword && (

                <div
                  className="text-danger mt-1"
                >

                  {errors.newPassword}

                </div>

              )}

              {/* CONFIRM PASSWORD */}

              <div
                className="position-relative mt-3"
              >

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  className={`form-control ${
                    errors.confirmPassword
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Confirm New Password"
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  style={{

                    height: "52px",

                    borderRadius: "12px"

                  }}
                />

                {/* EYE ICON */}

                <span
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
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

                  {showConfirmPassword
                    ? <FiEyeOff />
                    : <FiEye />}

                </span>

              </div>

              {errors.confirmPassword && (

                <div
                  className="text-danger mt-1"
                >

                  {errors.confirmPassword}

                </div>

              )}

              {/* BUTTON */}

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
                onClick={handleUpdate}
              >

                Update Password

              </button>

              {/* BACK TO LOGIN */}

              <p
                className="text-center mt-4"
                style={{
                  color: "#6b7280"
                }}
              >

                Back to

                <span
                  onClick={() =>
                    navigate("/login")
                  }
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

export default ResetPassword;