import { Link, useLocation } from 'react-router-dom';

const outcomes = {
    success: { title: '¡Pago aprobado!', message: 'Mercado Pago confirmó tu pago.' },
    failure: { title: 'Pago rechazado', message: 'No se pudo completar el pago. Podés volver a intentarlo.' },
    pending: { title: 'Pago pendiente', message: 'El pago está pendiente de acreditación.' },
};

export default function PaymentResult() {
    const status = useLocation().pathname.split('/').pop();
    const result = outcomes[status] ?? outcomes.pending;
    // La orden se registró y el carrito se limpió en checkout() antes de salir hacia MP.
    return <section className="cart cart-empty"><h1>{result.title}</h1><p>{result.message}</p><Link to="/products" className="banner-btn">Volver a productos</Link></section>;
}
