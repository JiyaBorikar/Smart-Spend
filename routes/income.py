@app.route('/add-expense', methods=['POST'])
def add_expense():
    data = request.json
    
    new_expense = Expense(
        user_id=data['user_id'],
        amount=data['amount'],
        category=data['category'],
        description=data['description']
    )
    
    db.session.add(new_expense)
    db.session.commit()
    
    return jsonify({"message": "Expense added successfully"})