import Home from '../views/Home.vue'
import Add_to_Cart from '../views/Add_to_Cart.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Add_items from '../views/Add_items.vue'
import AllProducts from '../views/AllProducts.vue'
import Login from '../components/common/Login.vue'

const routes=[
    {
        path:'/',
        component: Home
    },
    {
        path:'/cart',
        component: Add_to_Cart
    },
    {
        path:'/items/:id',
        component: Add_items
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