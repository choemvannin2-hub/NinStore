import Home from '../views/Home.vue'
import Carts from '../views/Carts.vue'
import { createRouter, createWebHistory } from 'vue-router'
import ProductDetails from '../views/ProductDetails.vue'
import AllProducts from '../views/AllProducts.vue'
import Login from '../components/common/Login.vue'

const routes=[
    {
        path:'/',
        component: Home
    },
    {
        path:'/cart',
        component: Carts
    },
    {
        path:'/items/:id',
        component: ProductDetails
    },
    {
        path:'/all/products',
        component: AllProducts
    },
    {
        path:'/login',
        component: Login
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
