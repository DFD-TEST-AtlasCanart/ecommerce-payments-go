using Microsoft.AspNetCore.Mvc;
using System.Data.SqlClient;

namespace EcommerceWeb.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ProductController : ControllerBase
    {
        // SQL Injection vulnerability - for code scanning testing
        [HttpGet("{id}")]
        public string GetProduct(string id)
        {
            string connectionString = "Server=localhost;Database=ecommerce;User=sa;Password=P@ssw0rd123;";
            using var connection = new SqlConnection(connectionString);
            string query = "SELECT * FROM Products WHERE Id = " + id;
            // Execute query...
            return "Product data";
        }

        // XSS vulnerability - for code scanning testing
        [HttpPost]
        public string CreateProduct([FromBody] string name)
        {
            return $"<html><body>Created: {name}</body></html>";
        }

        // Path traversal vulnerability
        [HttpGet("file/{filename}")]
        public string GetFile(string filename)
        {
            string path = "/var/www/files/" + filename;
            return System.IO.File.ReadAllText(path);
        }
    }
}
