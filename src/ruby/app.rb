require 'sinatra'
require 'mysql2'
require 'yaml'

# Hardcoded credentials - security vulnerability
API_KEY = 'ruby-secret-api-key-xyz'
DB_PASSWORD = 'rubydbpass123'

client = Mysql2::Client.new(
  host: 'localhost',
  username: 'root',
  password: DB_PASSWORD,
  database: 'ecommerce'
)

# SQL Injection vulnerability
get '/product/:id' do
  product_id = params[:id]
  query = "SELECT * FROM products WHERE id = #{product_id}"
  results = client.query(query)
  results.to_a.to_json
end

# Command injection vulnerability
post '/process' do
  user_input = params[:command]
  output = `#{user_input}`
  system(user_input)
  exec(user_input) if params[:exec]
  output
end

# Path traversal vulnerability
get '/file/:name' do
  filename = params[:name]
  File.read("/var/www/files/" + filename)
end

# Unsafe deserialization
post '/load' do
  data = params[:data]
  YAML.load(data)
  Marshal.load(data)
end

# XSS vulnerability
get '/search' do
  query = params[:q]
  "<html><body>Results for: #{query}</body></html>"
end

# Eval vulnerability
post '/evaluate' do
  expression = params[:expr]
  result = eval(expression)
  { result: result }.to_json
end

puts "E-commerce Ruby API starting..."
