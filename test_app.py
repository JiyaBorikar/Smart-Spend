from app import app
from tabulate import tabulate

client = app.test_client()

results = []


# LOGIN TEST

def test_login():

    response = client.post(
        "/login",
        json={
            "email": "jiyaborikar16@gmail.com",
            "password": "161723"
        }
    )

    status = (
        "PASS"
        if response.status_code == 200
        else "FAIL"
    )

    results.append([
        "TC_02",
        "Login",
        response.status_code,
        status
    ])

    assert response.status_code == 200


# ADD EXPENSE TEST

def test_add_expense():

    response = client.post(
        "/add-expense",
        json={
            "user_id": 1,
            "category": "Food",
            "amount": 200,
            "description": "Lunch",
            "date": "2026-05-09"
        }
    )

    status = (
        "PASS"
        if response.status_code == 200
        else "FAIL"
    )

    results.append([
        "TC_05",
        "Expense",
        response.status_code,
        status
    ])

    assert response.status_code == 200


# BUDGET TEST

def test_add_budget():

    response = client.post(
        "/add-budget",
        json={
            "user_id": 1,
            "category": "Food",
            "amount": 500,
            "month": "2026-05"
        }
    )

    status = (
        "PASS"
        if response.status_code == 200
        else "FAIL"
    )

    results.append([
        "TC_10",
        "Budget",
        response.status_code,
        status
    ])

    assert response.status_code == 200


# ALERT TEST

def test_alerts():

    response = client.get(
        "/alerts/1"
    )

    status = (
        "PASS"
        if response.status_code == 200
        else "FAIL"
    )

    results.append([
        "TC_12",
        "Alerts",
        response.status_code,
        status
    ])

    assert response.status_code == 200


# GOALS TEST

def test_goals():

    response = client.get(
        "/goals/1"
    )

    status = (
        "PASS"
        if response.status_code == 200
        else "FAIL"
    )

    results.append([
        "TC_16",
        "Goals",
        response.status_code,
        status
    ])

    assert response.status_code == 200


def teardown_module(module):

    print("\n")

    print(
        tabulate(
            results,
            headers=[
                "Test Case",
                "Module",
                "Status Code",
                "Result"
            ],
            tablefmt="grid"
        )
    )