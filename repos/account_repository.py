from db import db
from models.account import Account


class AccountRepository:
    def __init__(self, collection=None):
        self.collection = collection if collection is not None else db["accounts"]
        self._seed_if_empty()

    def _seed_if_empty(self):
        if self.collection.count_documents({}) == 0:
            self.collection.insert_many([
                self._to_document(Account(1, "Admin User", "admin", "admin123")),
                self._to_document(Account(2, "User Two", "user2", "pass2")),
                self._to_document(Account(3, "User One", "user1", "pass1")),
            ])

    def _to_account(self, doc):
        if doc is None:
            return None
        account = Account(doc["id"], doc["name"], doc["username"], doc["password"])
        account.balance = doc.get("balance", 0.0)
        account.transactions = doc.get("transactions", [])
        return account

    def _to_document(self, account):
        return {
            "id": account.id,
            "name": account.name,
            "username": account.username,
            "password": account.password,
            "balance": account.balance,
            "transactions": account.transactions,
        }

    def find_by_username(self, username):
        return self._to_account(self.collection.find_one({"username": username}))

    def find_by_id(self, account_id):
        return self._to_account(self.collection.find_one({"id": account_id}))

    def find_all(self):
        return [self._to_account(doc) for doc in self.collection.find()]

    def save(self, account):
        self.collection.insert_one(self._to_document(account))
        return account

    def update(self, account):
        self.collection.replace_one({"id": account.id}, self._to_document(account))
        return account

    def delete(self, account_id):
        result = self.collection.delete_one({"id": account_id})
        return result.deleted_count > 0

    def next_id(self):
        last = self.collection.find_one(sort=[("id", -1)])
        return (last["id"] + 1) if last else 1
