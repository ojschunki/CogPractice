from flask import Blueprint, g, jsonify, request

from auth import generate_token, require_auth, require_self_or_admin
from services.account_service import account_service

account_bp = Blueprint("account", __name__)


@account_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(force=True)
    account = account_service.login(data.get("username"), data.get("password"))

    if account is None:
        return jsonify({"error": "Invalid credentials"}), 401

    return jsonify({**account.to_dict(), "token": generate_token(account)})


@account_bp.route("/accounts", methods=["POST"])
def create_account():
    data = request.get_json(force=True)
    name = data.get("name")
    username = data.get("username")
    password = data.get("password")

    if not name or not username or not password:
        return jsonify({"error": "name, username, and password are required"}), 400

    try:
        account = account_service.create_account(name, username, password)
    except ValueError as e:
        return jsonify({"error": str(e)}), 409

    return jsonify(account.to_dict()), 201


@account_bp.route("/accounts", methods=["GET"])
@require_auth
def get_all_accounts():
    if g.username != "admin":
        return jsonify({"error": "Admin access required"}), 403

    accounts = account_service.get_all_accounts()
    return jsonify([a.to_dict() for a in accounts])


@account_bp.route("/accounts/<int:account_id>", methods=["GET"])
@require_auth
def get_account(account_id):
    if not require_self_or_admin(account_id):
        return jsonify({"error": "Forbidden"}), 403

    account = account_service.get_account(account_id)
    if account is None:
        return jsonify({"error": "Account not found"}), 404
    return jsonify(account.to_dict())


@account_bp.route("/accounts/<int:account_id>", methods=["PUT"])
@require_auth
def update_account(account_id):
    if not require_self_or_admin(account_id):
        return jsonify({"error": "Forbidden"}), 403

    data = request.get_json(force=True)

    try:
        account = account_service.update_account(
            account_id, name=data.get("name"), username=data.get("username")
        )
    except ValueError as e:
        return jsonify({"error": str(e)}), 409

    if account is None:
        return jsonify({"error": "Account not found"}), 404

    return jsonify(account.to_dict())


@account_bp.route("/accounts/<int:account_id>", methods=["DELETE"])
@require_auth
def delete_account(account_id):
    if not require_self_or_admin(account_id):
        return jsonify({"error": "Forbidden"}), 403

    deleted = account_service.delete_account(account_id)
    if not deleted:
        return jsonify({"error": "Account not found"}), 404
    return "", 204


@account_bp.route("/accounts/<int:account_id>/deposit", methods=["POST"])
@require_auth
def deposit(account_id):
    if not require_self_or_admin(account_id):
        return jsonify({"error": "Forbidden"}), 403

    amount = request.get_json(force=True).get("amount")

    try:
        account = account_service.deposit(account_id, amount)
    except ValueError as e:
        return jsonify({"error": str(e)}), 400

    if account is None:
        return jsonify({"error": "Account not found"}), 404

    return jsonify(account.to_dict())


@account_bp.route("/accounts/<int:account_id>/withdraw", methods=["POST"])
@require_auth
def withdraw(account_id):
    if not require_self_or_admin(account_id):
        return jsonify({"error": "Forbidden"}), 403

    amount = request.get_json(force=True).get("amount")

    try:
        account = account_service.withdraw(account_id, amount)
    except ValueError as e:
        return jsonify({"error": str(e)}), 400

    if account is None:
        return jsonify({"error": "Account not found"}), 404

    return jsonify(account.to_dict())


@account_bp.route("/accounts/<int:account_id>/transactions", methods=["GET"])
@require_auth
def get_transactions(account_id):
    if not require_self_or_admin(account_id):
        return jsonify({"error": "Forbidden"}), 403

    transactions = account_service.get_transactions(account_id)
    if transactions is None:
        return jsonify({"error": "Account not found"}), 404
    return jsonify(transactions)
