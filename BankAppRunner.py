credentials = {
    "admin": "admin123",
    "user2": "pass2",
    "user1": "pass1",
}

def print_message(message):
    print(message)


def login():
    print("Please enter username and password separated by space")
    line = input()
    username, password = line.split(" ")
    if username in credentials and credentials[username] == password:
        print("Login successful")
        return username
    else:
        print("Invalid username or password")
        return None


def main():
    print_message("Welcome to our bank")
    username = login()
    print_message("Welcome " + str(username))


if __name__ == "__main__":
    main()
