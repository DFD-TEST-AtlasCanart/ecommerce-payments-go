using System;

namespace EcommerceConsole
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("E-commerce API Console Application");
            
            // Sample user input handling - potential security issue for scanning
            string userInput = Console.ReadLine();
            string query = "SELECT * FROM products WHERE name = '" + userInput + "'";
            
            // Hardcoded credentials - security vulnerability
            string apiKey = "sk-1234567890abcdef";
            string password = "admin123";
            
            ProcessOrder(userInput);
        }

        static void ProcessOrder(string data)
        {
            // Unsafe deserialization - security issue
            var serializer = new System.Runtime.Serialization.Formatters.Binary.BinaryFormatter();
            Console.WriteLine($"Processing: {data}");
        }
    }
}
