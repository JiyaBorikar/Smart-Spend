import React,
{
  useEffect,
  useState
}
from "react";

import Sidebar from "./Sidebar";

import {
  FiAlertTriangle,
  FiTrendingUp,
  FiCpu
}
from "react-icons/fi";

function AIInsights() {

  const [insights,
    setInsights] =
    useState([]);

  const [anomaly,
    setAnomaly] =
    useState(false);

  const [totalTransactions,
    setTotalTransactions] =
    useState(0);

  const [forecastEnabled,
    setForecastEnabled] =
    useState(false);

  const [forecastAmount,
    setForecastAmount] =
    useState(0);

  const [dailyAvg,
    setDailyAvg] =
    useState(0);

  const fetchInsights =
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

            `http://localhost:5000/ai-insights/${user.user_id}`

          );

        const data =
          await res.json();

        setInsights(
          data.insights || []
        );

        setAnomaly(
          data.anomaly
        );

        setTotalTransactions(
          data.total_transactions
        );

        setForecastEnabled(
          data.forecast_enabled
        );

        setForecastAmount(
          data.forecast_amount
        );

        setDailyAvg(
          data.daily_avg
        );

      }

      catch (error) {

        console.error(
          error
        );

      }

    };

  useEffect(() => {

    fetchInsights();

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

          AI Insights & Forecasting

        </h2>

        <p className="text-muted">

          Machine learning-powered analysis of your financial behavior

        </p>

        {/* FORECAST SECTION */}

        {forecastEnabled ? (

          <div
            className="p-4 mt-4"
            style={{

              border:
                "1.5px solid #f97316",

              borderRadius:
                "16px",

              background:
                "white"

            }}
          >

            <h5 className="fw-bold">

              Expense Forecast

            </h5>

            <p className="text-muted">

              AI-powered prediction
              for next 30 days

            </p>

            <h2
              style={{

                color: "#b45309",

                fontWeight: "700"

              }}
            >

              ₹{forecastAmount}

            </h2>

            <p className="text-muted">

              Daily average:
              ₹{dailyAvg}

            </p>

            <div
              style={{

                background: "#e0f2fe",

                padding: "12px",

                borderRadius: "10px",

                marginTop: "10px"

              }}
            >

              Predicted expenses
              for next 30 days

            </div>

          </div>

        ) : (

          <div
            className="p-4 mt-4"
            style={{

              border:
                "1.5px solid #fde047",

              borderRadius:
                "14px",

              background:
                "white",

              textAlign:
                "center"

            }}
          >

            <FiCpu
              size={36}
              color="#9ca3af"
            />

            <p
              className="mt-3 text-muted"
            >

              Add more expenses to unlock
              AI forecasting (minimum 5 required)

            </p>

            <p
              className="text-muted"
            >

              Current transactions:
              {totalTransactions}

            </p>

          </div>

        )}

        {/* INSIGHTS ROW */}

        <div className="row mt-4">

          {/* LEFT */}

          <div className="col-md-6">

            <div
              className="p-4"
              style={{

                border:
                  "1.5px solid #fde047",

                borderRadius:
                  "14px",

                background:
                  "white"

              }}
            >

              <h5 className="fw-bold mb-3">

                <FiTrendingUp
                  style={{
                    marginRight: "8px"
                  }}
                />

                Spending Insights

              </h5>

              {insights.length === 0 ? (

                <p className="text-muted">

                  No insights yet.
                  Add expenses.

                </p>

              ) : (

                insights.map(
                  (text, index) => (

                    <div
                      key={index}
                      className="p-3 mb-3"
                      style={{

                        background:
                          "#fef9c3",

                        borderRadius:
                          "10px"

                      }}
                    >

                      {text}

                    </div>

                  )
                )

              )}

            </div>

          </div>

          {/* RIGHT */}

          <div className="col-md-6">

            <div
              className="p-4"
              style={{

                border:
                  "1.5px solid #fde047",

                borderRadius:
                  "14px",

                background:
                  "white"

              }}
            >

              <h5 className="fw-bold mb-3">

                <FiAlertTriangle
                  style={{
                    marginRight: "8px",
                    color: "red"
                  }}
                />

                Unusual Spending Detected

              </h5>

              {anomaly ? (

                <p style={{ color: "red" }}>

                  Warning:
                  Unusual spending detected!

                </p>

              ) : (

                <p className="text-muted">

                  No anomalies detected.
                  Your spending looks normal!

                </p>

              )}

            </div>

          </div>

        </div>

        {/* HOW IT WORKS */}

        <div
          className="p-4 mt-4"
          style={{

            border:
              "1.5px solid #fde047",

            borderRadius:
              "14px",

            background:
              "#fff7ed"

          }}
        >

          <h6 className="fw-bold">

            How AI Insights Work

          </h6>

          <div className="row mt-3">

            <div className="col-md-4">

              <strong>
                Spending Analysis
              </strong>

              <p className="text-muted">

                We analyze your
                transaction history
                to identify patterns
                and trends.

              </p>

            </div>

            <div className="col-md-4">

              <strong>
                Forecasting
              </strong>

              <p className="text-muted">

                Predict future
                expenses using averages.

              </p>

            </div>

            <div className="col-md-4">

              <strong>
                Anomaly Detection
              </strong>

              <p className="text-muted">

                Detects unusual
                spending behavior.

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AIInsights;