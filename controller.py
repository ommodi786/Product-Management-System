from fastapi import FastAPI, Response
from ProductModel import Product
from productcontroller import (
    create_product,
    get_product,
    get_product_by_id,
    delete_product as delete_product_db,
    update_product as update_product_db
)
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get All Products
@app.get("/getProduct")
async def get_product_tr(response: Response):
    return await get_product(response)

# Add Product
@app.post("/PostProduct")
async def add_product(product: Product, response: Response):
    return await create_product(product, response)

# Add Product Alias
@app.post("/addProduct")
async def add_product_alias(product: Product, response: Response):
    return await create_product(product, response)

# Get Product By ID
@app.get("/getProduct/{id}")
async def get_product_by_id_tr(id: str, response: Response):
    return await get_product_by_id(id, response)

# Delete Product
@app.delete("/deleteProduct/{id}")
async def delete_product_route(id: str, response: Response):
    return await delete_product_db(id, response)

@app.put("/updateProduct/{id}")
async def update_product_route(id: str, product: Product, response: Response):
    return await update_product_db(id, product, response)