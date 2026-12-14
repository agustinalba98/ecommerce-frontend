import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api.js';

const OrderContext = createContext(null);
const initialCart = () => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; }
};

export function OrderProvider({ children }) {
    const [order, setOrder] = useState(initialCart);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const count = useMemo(() => order.reduce((sum, item) => sum + item.quantity, 0), [order]);
    const total = useMemo(() => order.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0), [order]);

    function saveOrder(next) {
        setOrder(next);
        localStorage.setItem('cart', JSON.stringify(next));
    }
    function addItemToCart(product) {
        const id = product.id ?? product._id;
        const existing = order.find((item) => (item.id ?? item._id) === id);
        saveOrder(existing
            ? order.map((item) => (item.id ?? item._id) === id ? { ...item, quantity: item.quantity + 1 } : item)
            : [...order, { ...product, id, quantity: 1 }]);
    }
    function removeItemFromOrder(id) { saveOrder(order.filter((item) => (item.id ?? item._id) !== id)); }
    function changeItemQuantity(id, delta) {
        saveOrder(order.map((item) => (item.id ?? item._id) === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
    }
    function clearCart() { saveOrder([]); }
    async function createOrder() {
        const response = await api.post('/orders', { items: order.map(({ id, _id, quantity, price }) => ({ productId: id ?? _id, quantity, price })), total });
        clearCart();
        return response.data;
    }
    async function checkout() {
        const cartForRetry = [...order];
        const items = order.map((item) => ({ id: item.id ?? item._id, title: item.name, quantity: item.quantity, unit_price: Number(item.price), currency_id: 'ARS' }));
        // Se registra la orden ANTES de redirigir a Mercado Pago: si el usuario
        // cierra la pestaña o el pago falla, la queda igual en el backend.
        const { order: createdOrder } = await createOrder();
        try {
            const { data } = await api.post('/payments/create-preference', { items, orderId: createdOrder._id });
            const initPoint = data.init_point ?? data.initPoint;
            if (!initPoint) throw new Error('El servidor no devolvió el enlace de pago.');
            window.location.href = initPoint;
        } catch (error) {
            saveOrder(cartForRetry);
            throw error;
        }
    }
    return <OrderContext.Provider value={{ order, count, total, totalItems: count, totalPrice: total,
        isCartOpen, addItemToCart, addItemToOrder: addItemToCart, removeItemFromOrder, changeItemQuantity,
        clearCart, clearOrder: clearCart, createOrder, checkout, openCart: () => setIsCartOpen(true), closeCart: () => setIsCartOpen(false) }}>
        {children}
    </OrderContext.Provider>;
}

export function useOrder() {
    const context = useContext(OrderContext);
    if (!context) throw new Error('useOrder debe usarse dentro de un OrderProvider');
    return context;
}
