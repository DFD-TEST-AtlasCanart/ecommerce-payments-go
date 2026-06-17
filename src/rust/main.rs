use std::fs;
use std::process::Command;
use std::io::{self, BufRead};

// Hardcoded credentials - security vulnerability
const API_KEY: &str = "rust-api-key-secret-123";
const DB_PASSWORD: &str = "rustdbpassword";

fn main() {
    println!("E-commerce Rust API Starting...");
    
    // Example usage
    let product_id = get_user_input();
    let _ = get_product(&product_id);
    
    process_command(&product_id);
}

fn get_user_input() -> String {
    let stdin = io::stdin();
    let line = stdin.lock().lines().next().unwrap().unwrap();
    line
}

// SQL Injection vulnerability (simulated)
fn get_product(product_id: &str) -> String {
    // Unsafe string concatenation for SQL query
    let query = format!("SELECT * FROM products WHERE id = {}", product_id);
    println!("Executing: {}", query);
    query
}

// Command injection vulnerability
fn process_command(user_input: &str) {
    // Unsafe command execution
    let output = Command::new("sh")
        .arg("-c")
        .arg(user_input)
        .output()
        .expect("failed to execute");
    
    println!("Output: {:?}", output);
}

// Path traversal vulnerability
fn read_file(filename: &str) -> Result<String, std::io::Error> {
    let path = format!("/var/www/files/{}", filename);
    fs::read_to_string(path)
}

// Unsafe memory operations
fn unsafe_operations(data: &[u8]) {
    unsafe {
        let ptr = data.as_ptr();
        // Dereferencing raw pointer without proper validation
        let _value = *ptr.offset(100);
    }
}
