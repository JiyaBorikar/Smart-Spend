import React from "react";

function SummaryCards({ summary }) {

  return (

    <div className="row mb-4">

      {/* Balance */}

      <div className="col-md-4">

        <div className="card p-3 shadow-sm">

          <h6>
            Current Balance
          </h6>

          <h3>
            ₹{summary.balance}
          </h3>

          <p className="text-muted">
            Total Income - Expenses
          </p>

        </div>

      </div>

      {/* Income */}

      <div className="col-md-4">

        <div className="card p-3 shadow-sm">

          <h6>
            This Month's Income
          </h6>

          <h3 style={{ color: "green" }}>
            ₹{summary.total_income}
          </h3>

          <p className="text-muted">
            Income sources tracked
          </p>

        </div>

      </div>

      {/* Expense */}

      <div className="col-md-4">

        <div className="card p-3 shadow-sm">

          <h6>
            This Month's Expenses
          </h6>

          <h3 style={{ color: "red" }}>
            ₹{summary.total_expense}
          </h3>

          <p className="text-muted">
            Across all categories
          </p>

        </div>

      </div>

    </div>

  );

}

export default SummaryCards;