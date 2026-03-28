@app.route('/expense-history/<int:user_id>', methods=['GET'])
def expense_history(user_id):
    expenses = Expense.query.filter_by(user_id=user_id).all()
    
    result = []
    for expense in expenses:
        result.append({
            "amount": expense.amount,
            "category": expense.category,
            "description": expense.description,
            "date": expense.date
        })
    
    return jsonify(result)