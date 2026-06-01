from flask import Flask, request, jsonify
from extensions import db
from flask_cors import CORS
from datetime import datetime
from models import Budget
from models import Goal
from flask_mail import Mail, Message

from flask import jsonify, request

app = Flask(__name__)
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'jiyaborikar16@gmail.com'
app.config['MAIL_PASSWORD'] = 'hiqgztjracogatab'

mail = Mail(app)
# Initialize database
db.init_app(app)

# Import models AFTER db initialization
from models import Income, Expense,User

# -------------------------
# ROUTES
# -------------------------

@app.route('/signup', methods=['POST'])
def signup():
    data = request.json

    try:
        new_user = User(
            name=data['name'],
            email=data['email'],
            password=data['password']
        )

        db.session.add(new_user)
        db.session.commit()

        return jsonify({"message": "User created successfully"})

    except Exception as e:
        return jsonify({"error": str(e)})

@app.route('/login', methods=['POST'])
def login():
    data = request.json

    user = User.query.filter_by(
        email=data['email'],
        password=data['password']
    ).first()

    if user:
        return jsonify({
            "message": "Login successful",
            "user_id": user.id,
            "name": user.name,
            "email": user.email
        }),200

    return jsonify({
        "error": "Invalid email or password"
    }),401
       
@app.route('/add-income', methods=['POST'])
def add_income():

    data = request.json

    try:

        income_date = datetime.strptime(
            data['date'],
            "%Y-%m-%d"
        )

        new_income = Income(

            user_id=data['user_id'],

            amount=data['amount'],

            source=data['source'],

            date=income_date

        )

        db.session.add(new_income)

        db.session.commit()

        return jsonify({
            "message":
            "Income added successfully"
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 400
        
@app.route('/delete-income/<int:id>', methods=['DELETE'])
def delete_income(id):

    income = Income.query.get(id)

    db.session.delete(income)

    db.session.commit()

    return jsonify({
        "message": "Income deleted"
    })
    
@app.route('/income-history/<int:user_id>', methods=['GET'])
def income_history(user_id):

    incomes = Income.query.filter_by(
        user_id=user_id
    ).all()

    result = []

    for income in incomes:

        result.append({

            "id": income.id,   # ⭐ REQUIRED for delete

            "amount": income.amount,

            "source": income.source,

            "date":
                income.date.strftime("%d %b %Y")

        })

    return jsonify(result)

@app.route('/add-expense', methods=['POST'])
def add_expense():

    data = request.json

    try:

        # Handle empty date safely
        if data.get('date'):

            expense_date = datetime.strptime(
                data['date'],
                "%Y-%m-%d"
            )

        else:

            expense_date = datetime.utcnow()

        new_expense = Expense(

            user_id=data['user_id'],

            amount=data['amount'],

            category=data['category'],

            description=data['description'],

            date=expense_date

        )

        db.session.add(new_expense)

        db.session.commit()

        return jsonify({
            "message":
            "Expense added successfully"
        })

    except Exception as e:

        print("Expense Error:", e)

        return jsonify({
            "error": str(e)
        }), 400

@app.route('/delete-expense/<int:id>', methods=['DELETE'])
def delete_expense(id):

    expense = Expense.query.get(id)

    db.session.delete(expense)

    db.session.commit()

    return jsonify({
        "message": "Expense deleted"
    })
            
@app.route('/expense-history/<int:user_id>', methods=['GET'])
def expense_history(user_id):

    expenses = Expense.query.filter_by(
        user_id=user_id
    ).all()

    result = []

    for expense in expenses:

        result.append({

    "id": expense.id,

    "amount": expense.amount,

    "category": expense.category,

    "description": expense.description,

    "date":
        expense.date.strftime("%d %b %Y")

})

    return jsonify(result)

@app.route('/transactions/<int:user_id>')
def get_transactions(user_id):

    incomes = Income.query.filter_by(
        user_id=user_id
    ).all()

    expenses = Expense.query.filter_by(
        user_id=user_id
    ).all()

    transactions = []

    # INCOME
    for inc in incomes:

        transactions.append({

            "type": "income",

            "title": inc.source,

            "amount": inc.amount,

            "date":
                inc.date.strftime("%d %b %Y")

        })

    # EXPENSE
    for exp in expenses:

        transactions.append({

            "type": "expense",

            "title":
                exp.description,

            "category":
                exp.category,

            "amount":
                exp.amount,

            "date":
                exp.date.strftime("%d %b %Y")

        })

    # Sort latest first
    transactions.sort(
        key=lambda x: x["date"],
        reverse=True
    )

    return jsonify(transactions)

@app.route('/add-budget', methods=['POST'])
def add_budget():

    data = request.json

    # Debug print (important)
    print("Budget Data Received:", data)

    user_id = data.get('user_id')

    category = data.get('category')

    amount = data.get('amount')

    month = data.get('month')

    if not month:

        return jsonify({
            "error": "Month missing"
        }), 400

    new_budget = Budget(

        user_id=user_id,

        category=category,

        amount=amount,

        month=month

    )

    db.session.add(new_budget)

    db.session.commit()

    return jsonify({
        "message": "Budget added successfully"
    })
    
@app.route('/budgets/<int:user_id>/<string:month>')
def get_budgets(user_id, month):

    budgets = Budget.query.filter_by(
        user_id=user_id,
        month=month
    ).all()

    result = []

    for b in budgets:

        expenses = Expense.query.filter_by(
            user_id=user_id
        ).all()

        spent = 0

        for e in expenses:

            expense_month = (
                e.date.strftime("%Y-%m")
            )

            if (

                e.category.strip().lower()
                ==
                b.category.strip().lower()

            ) and (

                expense_month == month

            ):

                spent = e.amount

        percent = (
            (spent / b.amount) * 100
            if b.amount > 0 else 0
        )

        result.append({

            "category":
                b.category,

            "amount":
                b.amount,

            "spent":
                spent,

            "remaining":
                b.amount - spent,

            "percent":
                round(percent, 0)

        })

    return jsonify(result)
@app.route('/add-goal', methods=['POST'])
def add_goal():

    data = request.json

    new_goal = Goal(
        user_id=data['user_id'],
        name=data['name'],
        target_amount=data['target_amount'],
        current_amount=data['current_amount'],
        deadline=data['deadline']
    )

    db.session.add(new_goal)
    db.session.commit()

    return jsonify({
        "message": "Goal added"
    })

@app.route('/goals/<int:user_id>')
def get_goals(user_id):

    goals = Goal.query.filter_by(
        user_id=user_id
    ).all()

    result = []

    for g in goals:

        result.append({

            "id": g.id,

            "name": g.name,

            "target_amount":
                g.target_amount,

            "current_amount":
                g.current_amount,

            "deadline":
                g.deadline

        })

    return jsonify(result)

@app.route('/delete-goal/<int:id>', methods=['DELETE'])
def delete_goal(id):

    goal = Goal.query.get(id)

    db.session.delete(goal)

    db.session.commit()

    return jsonify({
        "message": "Deleted"
    })

@app.route('/update-goal/<int:id>', methods=['PUT'])
def update_goal(id):

    data = request.json

    goal = Goal.query.get(id)

    goal.current_amount = data['current_amount']

    db.session.commit()

    return jsonify({
        "message": "Updated"
    })

@app.route('/summary/<int:user_id>')
def get_summary(user_id):

    incomes = Income.query.filter_by(
        user_id=user_id
    ).all()

    expenses = Expense.query.filter_by(
        user_id=user_id
    ).all()

    total_income = sum(
        i.amount for i in incomes
    )

    total_expense = sum(
        e.amount for e in expenses
    )

    balance = total_income - total_expense

    return jsonify({

        "total_income": total_income,

        "total_expense": total_expense,

        "balance": balance

    })

@app.route('/recent-transactions/<int:user_id>', methods=['GET'])
def recent_transactions(user_id):

    # Get latest incomes
    incomes = Income.query.filter_by(
        user_id=user_id
    ).order_by(
        Income.date.desc()
    ).limit(5).all()

    # Get latest expenses
    expenses = Expense.query.filter_by(
        user_id=user_id
    ).order_by(
        Expense.date.desc()
    ).limit(5).all()

    transactions = []

    # Add incomes
    for inc in incomes:

        transactions.append({
            "category": inc.source,
            "amount": inc.amount,
            "date": inc.date.strftime("%d/%m/%Y"),
            "type": "income"
        })

    # Add expenses
    for exp in expenses:

        transactions.append({
            "category": exp.category,
            "amount": exp.amount,
            "date": exp.date.strftime("%d/%m/%Y"),
            "type": "expense"
        })

    # Sort latest first
    transactions = sorted(
        transactions,
        key=lambda x: x["date"],
        reverse=True
    )

    return jsonify(transactions[:5])

@app.route('/ai-insights/<int:user_id>')
def ai_insights(user_id):

    # Get all expenses for user
    expenses = Expense.query.filter_by(
        user_id=user_id
    ).all()

    total_transactions = len(expenses)

    # If no data
    if total_transactions == 0:

        return jsonify({

            "insights": [],
            "anomaly": False,
            "total_transactions": 0,
            "forecast_enabled": False

        })

    # Extract amounts & categories

    amounts = []
    category_totals = {}

    for e in expenses:

        amounts.append(e.amount)

        if e.category not in category_totals:

            category_totals[e.category] = 0

        category_totals[e.category] += e.amount

    # Highest category

    highest_category = max(
        category_totals,
        key=category_totals.get
    )

    highest_amount = category_totals[
        highest_category
    ]

    # Average

    avg_amount = sum(amounts) / total_transactions

    # Build insights

    insights = [

        f"Your highest spending category is {highest_category} with ₹{highest_amount:.2f}",

        f"You have made {total_transactions} transactions so far",

        f"Average transaction amount is ₹{avg_amount:.2f}"

    ]

    # 🚨 Anomaly Detection Logic

    anomaly = False

    max_amount = max(amounts)

    if max_amount > avg_amount * 2:

        anomaly = True

    forecast_enabled = False
    forecast_amount = 0
    daily_avg = 0

    if len(expenses) >= 5:

        forecast_enabled = True

        daily_avg = avg_amount

        forecast_amount = (
            daily_avg * 30
        )

    return jsonify({

        "insights": insights,

        "anomaly": anomaly,

        "total_transactions": total_transactions,

        "forecast_enabled": forecast_enabled,

        "forecast_amount": round(
            forecast_amount, 2
        ),

        "daily_avg": round(
            daily_avg, 2
        )

    })

from datetime import datetime, timedelta

@app.route("/alerts/<int:user_id>")
def get_alerts(user_id):

    alerts = []

    # Get data
    budgets = Budget.query.filter_by(
        user_id=user_id
    ).all()

    expenses = Expense.query.filter_by(
        user_id=user_id
    ).all()

    goals = Goal.query.filter_by(
        user_id=user_id
    ).all()

    # --------------------------
    # 1️⃣ Budget Exceeded
    # --------------------------

    category_spending = {}

    for e in expenses:

        if e.category not in category_spending:
            category_spending[e.category] = 0

        category_spending[e.category] += e.amount

    for b in budgets:

        spent = category_spending.get(
            b.category,
            0
        )

        if spent > b.amount:

            extra = spent - b.amount

            alerts.append({

                "type": "budget",

                "message":
                f"{b.category} budget exceeded by ₹{round(extra,2)}"

            })

    # --------------------------
    # 2️⃣ Unusual Spending
    # --------------------------

    if len(expenses) > 2:

        amounts = [
            e.amount for e in expenses
        ]

        avg = sum(amounts) / len(amounts)

        max_amt = max(amounts)

        if max_amt > avg * 2:

            alerts.append({

                "type": "anomaly",

                "message":
                "Unusual large expense detected"

            })

    # --------------------------
    # 3️⃣ Goal Deadline Near
    # --------------------------

    today = datetime.today()

    for g in goals:

        if g.deadline:

            deadline_date = datetime.strptime(
                g.deadline,
                "%Y-%m-%d"
            )

            days_left = (
                deadline_date - today
            ).days

            if 0 <= days_left <= 3:

                alerts.append({

                    "type": "goal",

                    "message":
                    f"Goal '{g.name}' deadline in {days_left} day(s)"

                })

    return jsonify({

        "alerts": alerts

    })

from datetime import datetime, timedelta

@app.route("/spending-trend/<int:user_id>")
def spending_trend(user_id):

    today = datetime.today()

    # Create last 7 days list
    last_7_days = []

    for i in range(6, -1, -1):

        day = today - timedelta(days=i)

        last_7_days.append({

            "date_obj": day,
            "date": day.strftime("%d %b"),
            "amount": 0

        })

    # Get expenses
    expenses = Expense.query.filter_by(
        user_id=user_id
    ).all()

    # Add amounts to correct dates
    for e in expenses:

        for d in last_7_days:

            if e.date.date() == d["date_obj"].date():

                d["amount"] += e.amount

    # Remove date_obj before sending
    result = [

        {
            "date": d["date"],
            "amount": d["amount"]
        }

        for d in last_7_days

    ]

    return jsonify(result) 

@app.route('/forgot-password', methods=['POST'])
def forgot_password():

    data = request.json
    email = data['email']

    reset_link = f"http://localhost:3000/reset-password/{email}"

    msg = Message(
        "SmartSpend Password Reset",
        sender=app.config['MAIL_USERNAME'],
        recipients=[email]
    )

    msg.body = f"""
Click the link below to reset your password:

{reset_link}
"""

    mail.send(msg)

    return jsonify({
        "message": "Reset email sent"
    })
       
@app.route('/reset-password', methods=['POST'])
def reset_password():

    data = request.json

    email = data['email']
    new_password = data['newPassword']

    user = User.query.filter_by(
        email=email
    ).first()

    if not user:

        return jsonify({
            "message": "User not found"
        }), 404

    # UPDATE PASSWORD

    user.password = new_password

    db.session.commit()

    return jsonify({
        "message": "Password updated successfully"
    })
    
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)