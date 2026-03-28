from extensions import db
from datetime import datetime

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    email = db.Column(db.String(100), unique=True)
    password = db.Column(db.String(100))

class Income(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    user_id = db.Column(
        db.Integer
    )

    amount = db.Column(
        db.Float
    )

    source = db.Column(
        db.String(100)
    )

    date = db.Column(
        db.DateTime
    )
    

class Expense(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)
    amount = db.Column(db.Float)
    category = db.Column(db.String(100))
    description = db.Column(db.String(200))
    date = db.Column(db.DateTime)
    
class Budget(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    user_id = db.Column(
        db.Integer
    )

    category = db.Column(
        db.String(100)
    )

    amount = db.Column(
        db.Float
    )

    month = db.Column(
        db.String(20)
    )
    
class Goal(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    user_id = db.Column(
        db.Integer
    )

    name = db.Column(
        db.String(100)
    )

    target_amount = db.Column(
        db.Float
    )

    current_amount = db.Column(
        db.Float
    )

    deadline = db.Column(
        db.String(20)
    )