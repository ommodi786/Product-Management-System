from ProductModel import Product
from dbConnect import productCollection
from bson import ObjectId

async def create_product(product, response):
    try:
        resp = await productCollection.insert_one(product.model_dump())
        response.status_code = 201
        return {
            "isSuccess": True,
            "message": "data created successfully",
            "productId": str(resp.inserted_id),
        }
    except Exception as e:
        response.status_code = 500
        return {
            "isSuccess": False,
            "message": "error occurred in creating data",
            "error": str(e),
        }


async def get_product(response):
    try:
        products = []
        async for product in productCollection.find():
            product["_id"] = str(product["_id"])
            products.append(product)

        response.status_code = 200
        return {
            "isSuccess": True,
            "message": "data retrieved successfully",
            "data": products,
        }
    except Exception as e:
        response.status_code = 500
        return {
            "isSuccess": False,
            "message": "error occurred in getting data",
            "error": str(e),
        }

async def get_product_by_id(id: str, response):
    try:
        product = await productCollection.find_one({"_id": ObjectId(id)})
        if product:
            product.pop("_id", None)
            response.status_code = 200
            return {
                "isSuccess": True,
                "message": "data retrieved successfully",
                "data": product,
            }

        response.status_code = 404
        return {
            "isSuccess": False,
            "message": "product not found",
        }
    except Exception as e:
        response.status_code = 500
        return {
            "isSuccess": False,
            "message": "error occurred in getting data",
            "error": str(e),
        }

async def delete_product(id: str, response):
    try:
        result = await productCollection.delete_one(
            {"_id": ObjectId(id)}
        )

        if result.deleted_count == 0:
            response.status_code = 404
            return {
                "isSuccess": False,
                "message": "Product not found",
            }

        response.status_code = 200
        return {
            "isSuccess": True,
            "message": "Product deleted successfully",
        }

    except Exception as e:
        response.status_code = 500
        return {
            "isSuccess": False,
            "message": str(e),
        }
        
async def update_product(id: str, product: Product, response):
    try:
        result = await productCollection.update_one(
            {"_id": ObjectId(id)},
            {"$set": product.model_dump()}
        )

        if result.matched_count == 0:
            response.status_code = 404
            return {
                "isSuccess": False,
                "message": "Product not found"
            }

        response.status_code = 200
        return {
            "isSuccess": True,
            "message": "Product updated successfully"
        }

    except Exception as e:
        response.status_code = 500
        return {
            "isSuccess": False,
            "message": str(e)
        }