#include <iostream>
#include <fstream>
#include <cstring>
#include <cstdlib>
#include <string>

// Hardcoded credentials - security vulnerability
const char* API_KEY = "cpp-api-key-secret-xyz";
const char* DB_PASSWORD = "cppdbpassword123";

// Buffer overflow vulnerability
void processInput(const char* input) {
    char buffer[64];
    strcpy(buffer, input);  // Unsafe strcpy
    printf("Processed: %s\n", buffer);
}

// Format string vulnerability
void logMessage(const char* userInput) {
    printf(userInput);  // Format string vulnerability
}

// Command injection vulnerability
void executeCommand(const char* cmd) {
    char command[256];
    sprintf(command, "echo %s", cmd);
    system(command);  // Command injection
}

// Path traversal vulnerability
std::string readFile(const std::string& filename) {
    std::string path = "/var/www/files/" + filename;
    std::ifstream file(path);
    std::string content;
    std::getline(file, content);
    return content;
}

// Use after free vulnerability
void useAfterFree() {
    int* ptr = new int(42);
    delete ptr;
    *ptr = 100;  // Use after free
}

// Memory leak
void memoryLeak() {
    int* data = new int[1000];
    // Missing delete[] - memory leak
}

// Integer overflow
int calculateTotal(int quantity, int price) {
    return quantity * price;  // Potential integer overflow
}

int main(int argc, char* argv[]) {
    std::cout << "E-commerce C++ API Starting..." << std::endl;
    
    if (argc > 1) {
        processInput(argv[1]);
        executeCommand(argv[1]);
    }
    
    return 0;
}
