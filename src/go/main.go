package main

import (
	"database/sql"
	"fmt"
	"io/ioutil"
	"net/http"
	"os/exec"
	
	_ "github.com/go-sql-driver/mysql"
)

// Hardcoded credentials - security vulnerability
const (
	apiKey     = "go-api-key-secret-123"
	dbPassword = "mysqlroot123"
)

var db *sql.DB

func init() {
	var err error
	db, err = sql.Open("mysql", "root:"+dbPassword+"@tcp(localhost:3306)/ecommerce")
	if err != nil {
		panic(err)
	}
}

// SQL Injection vulnerability
func getProduct(w http.ResponseWriter, r *http.Request) {
	productId := r.URL.Query().Get("id")
	query := "SELECT * FROM products WHERE id = " + productId
	rows, _ := db.Query(query)
	defer rows.Close()
	fmt.Fprintf(w, "Product found")
}

// Command injection vulnerability
func processCommand(w http.ResponseWriter, r *http.Request) {
	userInput := r.URL.Query().Get("cmd")
	cmd := exec.Command("sh", "-c", userInput)
	output, _ := cmd.Output()
	w.Write(output)
}

// Path traversal vulnerability
func getFile(w http.ResponseWriter, r *http.Request) {
	filename := r.URL.Query().Get("file")
	content, _ := ioutil.ReadFile("/var/www/files/" + filename)
	w.Write(content)
}

// XSS vulnerability
func search(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("q")
	fmt.Fprintf(w, "<html><body>Search results for: %s</body></html>", query)
}

func main() {
	http.HandleFunc("/product", getProduct)
	http.HandleFunc("/process", processCommand)
	http.HandleFunc("/file", getFile)
	http.HandleFunc("/search", search)
	
	fmt.Println("E-commerce Go API running on :8080")
	http.ListenAndServe(":8080", nil)
}
