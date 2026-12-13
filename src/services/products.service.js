import api from "./api.js";

export async function getProducts() {

  const response = await api.get (`/products`);

  const productos = response.data.products ?? response.data;

  return Array.isArray(productos) ? productos.map(normalizeProduct) : productos;
}

export async function getProductById(id) {
  const response = await api.get(`/products/${id}`);
  
  const producto = response.data.product ?? response.data;

  return normalizeProduct(producto);
}

function normalizeProduct(product) {
  if (!product || typeof product !== 'object') return product;
  return { ...product, id: product.id ?? product._id };
}

export async function createProduct(data) {
  const response = await api.post('/products', toProductFormData(data));
  return normalizeProduct(response.data.product ?? response.data);
}

export async function updateProduct(id, data) {
  const response = await api.put(`/products/${id}`, toProductFormData(data));
  return normalizeProduct(response.data.product ?? response.data);
}

function toProductFormData(data) {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (key === 'image') {
      const file = value instanceof File ? value : value?.[0];
      if (file instanceof File) formData.append('image', file);
      else if (typeof value === 'string' && value) formData.append('image', value);
      return;
    }
    if (value !== undefined && value !== null) formData.append(key, String(value));
  });
  return formData;
}

export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`);
  return response.data;
}

export const BASE_URL = api.defaults.baseURL;
