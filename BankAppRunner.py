class Account:
    def __init__(self, id=None, name=None, username=None, password=None):
        self.id = id
        self.name = name
        self.username = username
        self.password = password
        self.balance = 0.0

    def get_id(self):
        return self.id

    def set_id(self, id):
        self.id = id

    def get_name(self):
        return self.name

    def set_name(self, name):
        self.name = name

    def get_username(self):
        return self.username

    def set_username(self, username):
        self.username = username

    def get_password(self):
        return self.password

    def set_password(self, password):
        self.password = password

    def deposit(self, amount):
        self.balance += amount
        print(f"Deposited {amount}. New balance is {self.balance}")

    def withdraw(self, amount):
        if amount <= self.balance:
            self.balance -= amount
            print(f"Withdrew {amount}. New balance is {self.balance}")
            return True
        else:
            print("ERR: Insufficient funds.")
            return False

    def __str__(self):
        return f"Account(id={self.id}, name={self.name}, username={self.username}, balance={self.balance})"


accounts = [
    Account(1, "Admin User", "admin", "admin123"),
    Account(2, "User Two", "user2", "pass2"),
    Account(3, "User One", "user1", "pass1"),
]


def mylogin() -> Account:
    info = input("Enter your username and password separated by space: ")

    username, password = info.split(" ")

    for account in accounts:
        if account.get_username() == username and account.get_password() == password:
            return account

    return None

def redirect(account: Account) -> bool:
    if account is None:
        print("Invalid Credentials!")
        return True

    if account.get_username() == "admin":
        return admin_dashboard(account)
    else:
        return customer_dashboard(account)


def customer_dashboard(account: Account) -> bool:
    print(f"Welcome, {account.get_name()}! Your current balance is {account.balance}.")
    print("0. Logout\n1. Deposit\n2. Withdraw\n3. View Account Details")
    choice = input("Choose an option: ").strip()

    match choice:
        case "0":
            print("Logging out...")
            return True
        case "1":
            amount = float(input("Enter amount to deposit: "))
            account.deposit(amount)
        case "2":
            amount = float(input("Enter amount to withdraw: "))
            account.withdraw(amount)
        case "3":
            print(account)
        case _:
            print("Invalid option. Please try again.")

    return False


def admin_dashboard(account: Account) -> bool:
    print(f"Welcome, {account.get_name()}, to the admin dashboard.")
    print("0. Logout\n1. List accounts")
    choice = input("Choose an option: ").strip()

    match choice:
        case "0":
            print("Logging out...")
            return True
        case "1":
            for acc in accounts:
                print(f"ID: {acc.get_id()}, Username: {acc.get_username()}, Balance: {acc.balance}")
        case _:
            print("Invalid option. Please try again.")

    return False

def main():
    print("Welcome to the Bank Application!")

    exit_app = False
    while not exit_app:
        print("0. Exit\n1. Login\n2. Create account")
        choice = input("Choose an option: ").strip()

        match choice:
            case "0":
                exit_app = True
                continue
            case "1":
                account = mylogin()
            case "2":
                name = input("Enter your name: ")
                username = input("Enter your desired username: ")
                password = input("Enter your desired password: ")
                new_id = len(accounts) + 1

                new_account = Account(new_id, name, username, password)
                accounts.append(new_account)

                account = new_account
                print(f"Account created successfully! Your ID is {new_id}.")
            case _:
                print("Invalid option. Please try again.")
                continue

        exit_bank = False
        while not exit_bank:
            exit_bank = redirect(account)


if __name__ == "__main__":
    main()
