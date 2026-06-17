import axios from "axios";
import { defineStore } from "pinia";

const productStore=defineStore("products",{
    state: ()=>({
        products: [],
        products1: [],
        products2: [],
        currentProduct:null,
        search: ''
    }),
    getters:{
            filterproduct: (state)=>{
            return state.products.filter((currentProduct)=>(
                currentProduct.title.toLowerCase().includes((state.search || '').toLowerCase())
            ))
        }
    },
    actions:{
        async fetchAllProducts(){
            const response=await axios.get('https://fakestoreapi.com/products')
            this.products=response.data
        },
        async fetchProducts1(){
            const response = await axios.get('https://fakestoreapi.com/products')
            this.products1=response.data.slice(0,6)
        },
        async fetchProducts2(){
            const response = await axios.get('https://fakestoreapi.com/products')
            this.products2 = response.data.slice(7,19)
        },
        async fetchProductByID(id){
            const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
            this.currentProduct=response.data
        }
    }
})

export default productStore;