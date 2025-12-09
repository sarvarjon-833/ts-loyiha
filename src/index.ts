interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    description ?: string;
}

class ProductManager {
    private products: Product[] = [];

    createProduct (product: Product): void {
        this.products.push(product);
    }

    getProductById (productId: number): Product| undefined {
        const result = this.products.find((itemEl) => itemEl.id ===productId);
        return result;
    }

    updateProduct (productId : number, updateData: Partial<Product>): void {
        const foundProduct = this.products.find((item) => item.id === productId);
        if (!foundProduct) {
            console.log('Uzr, mahsulot topilmadi');
            return;
        }

        if(updateData.name !== undefined) {
            foundProduct.name = updateData.name;
        }

        if(updateData.category !== undefined) {
            foundProduct.category = updateData.category;
        }

        if(updateData.price !== undefined) {
            foundProduct.price = updateData.price;
        }

        if(updateData.description !== undefined) {
            foundProduct.description = updateData.description;
        }
        console.log('yangilangan mahsulot tayyor!');
    }

    deleteProduct (productId: number): void {
        const foundIndex = this.products.findIndex((item) => item.id === productId);
        if (foundIndex === -1) {
            console.log('uzr, berilgan Id bo\'yicha mahsulot topilmadi');
            return;
        }
        this.products.splice(foundIndex, 1);
    }

    getAllProducts () : Product[] {
        return this.products;
    }
}

const shoppingcart = new ProductManager();
shoppingcart.createProduct({id: 1, name: "iPhone 12", price: 999, category: "Smartphone" });
shoppingcart.createProduct({id: 2, name: "Samsung Galaxy S21", price: 899, category: "Smartphone" });

console.log(shoppingcart.getAllProducts());
// console.log(shoppingcart.getProductById(1));

// shoppingcart.updateProduct(1, {price: 899});
// console.log(shoppingcart.getAllProducts());

// shoppingcart.deleteProduct(1);
// console.log(shoppingcart.getAllProducts());