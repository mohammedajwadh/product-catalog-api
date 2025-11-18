📦 Product Catalog API
1. Project Description

The Product Catalog API is a simple backend application built using Node.js and Express.
It provides three API endpoints to display product information such as:

all products

unique categories

in-stock products

A basic frontend HTML page is included, which fetches and displays the products using the /products API.

Technologies Used

Node.js

Express.js

HTML + JavaScript (Frontend Fetch API)

2. Project Structure
project-folder/
│
├── server.js
├── products.js
├── public/
│   └── index.html
│
├── package.json
├── .gitignore
└── README.md

3. API Documentation
📌 1. GET /products

URL: /products
Method: GET
Description: Returns all products from the product array.

Sample Response:

[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  },
  {
    "id": 2,
    "name": "Chair",
    "category": "Furniture",
    "price": 3000,
    "inStock": false
  }
]

📌 2. GET /products/categories

URL: /products/categories
Method: GET
Description: Returns a list of unique product categories.

Sample Response:

{
  "categories": ["Electronics", "Furniture", "Accessories"]
}

📌 3. GET /products/instock

URL: /products/instock
Method: GET
Description: Returns only products where inStock is true.

Sample Response:

[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]

4. Installation & Setup Instructions
1️⃣ Clone the repository
git clone <your-github-repo-link>

2️⃣ Navigate into the project
cd project-folder

3️⃣ Install dependencies
npm install

4️⃣ Run the server
node server.js

5️⃣ Access the API

Open in browser:

http://localhost:3000/products
http://localhost:3000/products/categories
http://localhost:3000/products/instock

6️⃣ Access the frontend

Open:

http://localhost:3000

5. GitHub Repository Link

Add your repository link here:

https://github.com/<your-username>/<repo-name>

6. Author Information

Name: Mohammed Ajwadh