import { defineStore } from "pinia";
import { useToast } from "vue-toastification";


const toast = useToast();

const cartStore = defineStore("card", {
    state: (state) => ({
        cart: [],
    }),
    getters: {
        countCart: (state)=>{
            return state.cart.length
        }
    },
    actions: {
        addToCard(product, qty = 1) {
            const existing = this.cart.find(item => item.id === product.id)

            if (existing) {
                existing.qty += qty
            } else {
                this.cart.push({...product, qty})
            }
            toast.success(`${product.title} added to cart 🛒`, {
            timeout: 2000,
            position: "top-right"
        })
        },
        
        increaseQty(id) {
            const item = this.cart.find(p => p.id === id)
            if (item) item.qty++
        },

        decreaseQty(id) {
            const item = this.cart.find(p => p.id === id)
            if (item && item.qty > 1) item.qty--
        },

        deleteProduct(id) {
            this.cart = this.cart.filter(item => item.id !== id)
        }
    }
})

export default cartStore

