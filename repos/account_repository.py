from models.account import Account


class AccountRepository:
    def __init__(self):
        self.accounts = [
            Account(1, "Admin User", "admin", "admin123"),
            Account(2, "User Two", "user2", "pass2"),
            Account(3, "User One", "user1", "pass1"),
        ]

    def find_by_username(self, username):
        return next((a for a in self.accounts if a.username == username), None)

    def find_by_id(self, account_id):
        return next((a for a in self.accounts if a.id == account_id), None)

    def find_all(self):
        return self.accounts

    def save(self, account):
        self.accounts.append(account)
        return account

    def delete(self, account_id):
        account = self.find_by_id(account_id)
        if account is None:
            return False
        self.accounts.remove(account)
        return True

    def next_id(self):
        return max((a.id for a in self.accounts), default=0) + 1
