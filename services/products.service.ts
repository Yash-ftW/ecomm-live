import http from "@/utils/http.utils";

class ProductService {
  static async getAllProducts() {
    const response = await http().get("https://dummyjson.com/products");
    return response.data;
  }
}

export default ProductService;
