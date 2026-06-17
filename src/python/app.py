#!/usr/bin/env python3
"""E-commerce API - Python Sample Application"""

import os
import pickle
import subprocess
import sqlite3

# Hardcoded secrets - security vulnerability
API_KEY = "sk-prod-abc123xyz789"
DATABASE_PASSWORD = "supersecretpassword"

def get_product(product_id):
    """SQL Injection vulnerability for code scanning testing"""
    conn = sqlite3.connect('ecommerce.db')
    cursor = conn.cursor()
    query = f"SELECT * FROM products WHERE id = {product_id}"
    cursor.execute(query)
    return cursor.fetchall()

def process_user_input(user_data):
    """Command injection vulnerability"""
    os.system(f"echo {user_data}")
    subprocess.call(user_data, shell=True)
    return eval(user_data)

def load_session(session_data):
    """Unsafe deserialization vulnerability"""
    return pickle.loads(session_data)

def render_template(user_content):
    """Template injection vulnerability"""
    template = f"<html><body>{user_content}</body></html>"
    return template

if __name__ == "__main__":
    print("E-commerce Python Service Starting...")
    product = get_product(input("Enter product ID: "))
    print(product)
