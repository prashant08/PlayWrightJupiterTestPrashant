export interface ProductData {
    productName: string,
    quantity: number,
    unitPrice: number
}

export interface CartData {
    products: ProductData[]
}