"use strict";
class ProductManager {
    constructor() {
        this.products = [];
    }
    createProduct(product) {
        this.products.push(product);
    }
    getProductById(productId) {
        const result = this.products.find((itemEl) => itemEl.id === productId);
        return result;
    }
    updateProduct(productId, updateData) {
        const foundProduct = this.products.find((item) => item.id === productId);
        if (!foundProduct) {
            console.log('Uzr, mahsulot topilmadi');
            return;
        }
        if (updateData.name !== undefined) {
            foundProduct.name = updateData.name;
        }
        if (updateData.category !== undefined) {
            foundProduct.category = updateData.category;
        }
        if (updateData.price !== undefined) {
            foundProduct.price = updateData.price;
        }
        if (updateData.description !== undefined) {
            foundProduct.description = updateData.description;
        }
        console.log('yangilangan mahsulot tayyor!');
    }
    deleteProduct(productId) {
        const foundIndex = this.products.findIndex((item) => item.id === productId);
        if (foundIndex === -1) {
            console.log('uzr, berilgan Id bo\'yicha mahsulot topilmadi');
            return;
        }
        this.products.splice(foundIndex, 1);
    }
    getAllProducts() {
        return this.products;
    }
}
const shoppingcart = new ProductManager();
shoppingcart.createProduct({ id: 1, name: "iPhone 12", price: 999, category: "Smartphone" });
shoppingcart.createProduct({ id: 2, name: "Samsung Galaxy S21", price: 899, category: "Smartphone" });
console.log(shoppingcart.getAllProducts());
// console.log(shoppingcart.getProductById(1));
// shoppingcart.updateProduct(1, {price: 899});
// console.log(shoppingcart.getAllProducts());
// shoppingcart.deleteProduct(1);
// console.log(shoppingcart.getAllProducts());
