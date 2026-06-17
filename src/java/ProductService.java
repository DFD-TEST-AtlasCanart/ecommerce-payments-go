package com.ecommerce.api;

import java.sql.*;
import java.io.*;
import javax.servlet.http.*;

public class ProductService extends HttpServlet {
    
    // Hardcoded credentials - security vulnerability
    private static final String DB_PASSWORD = "admin@123";
    private static final String API_KEY = "prod-key-xyz789abc";
    
    // SQL Injection vulnerability
    public String getProduct(String productId) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost/ecommerce", "root", DB_PASSWORD);
        Statement stmt = conn.createStatement();
        String query = "SELECT * FROM products WHERE id = " + productId;
        ResultSet rs = stmt.executeQuery(query);
        return rs.toString();
    }
    
    // Path traversal vulnerability
    public String readFile(String filename) throws IOException {
        File file = new File("/var/www/files/" + filename);
        BufferedReader reader = new BufferedReader(new FileReader(file));
        return reader.readLine();
    }
    
    // Command injection vulnerability
    public void processCommand(String userInput) throws IOException {
        Runtime.getRuntime().exec(userInput);
        Runtime.getRuntime().exec("cmd /c " + userInput);
    }
    
    // Unsafe deserialization
    public Object deserialize(byte[] data) throws Exception {
        ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(data));
        return ois.readObject();
    }
    
    // XSS vulnerability
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws IOException {
        String name = request.getParameter("name");
        response.getWriter().println("<html><body>Hello " + name + "</body></html>");
    }
}
