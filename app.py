from flask import Flask

from controllers.account_controller import account_bp


def create_app():
    app = Flask(__name__)
    app.register_blueprint(account_bp)
    return app


if __name__ == "__main__":
    create_app().run(debug=True)
