from models.account import Account
from repos.account_repository import AccountRepository


class AccountService:
    def __init__(self, repository):
        self.repository = repository

    def login(self, username, password):
        account = self.repository.find_by_username(username)
        if account is None or account.password != password:
            return None
        return account

    def create_account(self, name, username, password):
        if self.repository.find_by_username(username) is not None:
            raise ValueError("Username already taken")
        account = Account(self.repository.next_id(), name, username, password)
        return self.repository.save(account)

    def get_account(self, account_id):
        return self.repository.find_by_id(account_id)

    def get_all_accounts(self):
        return self.repository.find_all()

    def update_account(self, account_id, name=None, username=None):
        account = self.repository.find_by_id(account_id)
        if account is None:
            return None

        if username is not None and username != account.username:
            if self.repository.find_by_username(username) is not None:
                raise ValueError("Username already taken")
            account.username = username

        if name is not None:
            account.name = name

        return self.repository.update(account)

    def delete_account(self, account_id):
        return self.repository.delete(account_id)

    def deposit(self, account_id, amount):
        account = self.repository.find_by_id(account_id)
        if account is None:
            return None
        if not isinstance(amount, (int, float)) or amount <= 0:
            raise ValueError("amount must be a positive number")
        account.deposit(amount)
        return self.repository.update(account)

    def withdraw(self, account_id, amount):
        account = self.repository.find_by_id(account_id)
        if account is None:
            return None
        if not isinstance(amount, (int, float)) or amount <= 0:
            raise ValueError("amount must be a positive number")
        account.withdraw(amount)
        return self.repository.update(account)

    def get_transactions(self, account_id):
        account = self.repository.find_by_id(account_id)
        if account is None:
            return None
        return account.transactions


account_service = AccountService(AccountRepository())
