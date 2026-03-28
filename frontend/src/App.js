import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";

/* Import the NEW dashboard */
import Dashboard from "./components/Dashboard";
import IncomePage from "./components/IncomePage";
import ExpensePage from "./components/ExpensePage";
import TransactionPage from "./components/TransactionPage";
import BudgetPage from "./components/BudgetPage";
import GoalsPage from "./components/GoalsPage";
import AIInsights from "./components/AIInsights";
import Alerts from "./components/Alerts";
function App() {
  return (
    <Router>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<Home />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Signup */}
        <Route path="/signup" element={<Signup />} />

        {/* New Professional Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/income" element={<IncomePage />}/>

        <Route path="/expenses" element={<ExpensePage />}/>

        <Route path="/transactions" element={<TransactionPage />}/>
        <Route
  path="/budgets"
  element={<BudgetPage />}
/>
 <Route path="/goals" element={<GoalsPage />} />
<Route
  path="/ai"
  element={<AIInsights />}
/>
<Route
  path="/alerts"
  element={<Alerts />}
/>
      </Routes>
    </Router>
  );
}

export default App;