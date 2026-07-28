from datetime import datetime


class Account:
    def __init__(self, id=None, name=None, username=None, password=None):
        self.id = id
        self.name = name
        self.username = username
        self.password = password
        self.balance = 0.0
        self.transactions = []

    def deposit(self, amount):
        self.balance += amount
        self.record_transaction(f"Deposit: +{amount}, Balance: {self.balance}")

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Insufficient funds")
        self.balance -= amount
        self.record_transaction(f"Withdraw: -{amount}, Balance: {self.balance}")

    def record_transaction(self, description):
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        self.transactions.append(f"{timestamp} - {description}")

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "username": self.username,
            "balance": self.balance,
        }
