import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

/* =========================
   REQUEST INTERCEPTOR
   ========================= */
API.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================
   AUTH APIs
   ========================= */
export const login = (data) =>
  API.post("/auth/login", data);

export const signup = (data) =>
  API.post("/auth/signup", data);


/* =========================
   INVENTORY APIs
   ========================= */
export const getInventory = () =>
  API.get("/inventory");

export const createInventory = (data) =>
  API.post("/inventory", data);

export const updateInventory = (id, data) =>
  API.put(`/inventory/${id}`, data);

export const deleteInventory = (id) =>
  API.delete(`/inventory/${id}`);

export const uploadCSV = (data) =>
  API.post("/inventory/upload", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

/* =========================
   SALES APIs
   ========================= */
export const recordSale = (data) =>
  API.post("/sales", data);

/* =========================
   ANALYTICS APIs
   ========================= */
export const getDeadStock = () =>
  API.get("/analytics/dead-stock");

export const getLowStock = () =>
  API.get("/analytics/low-stock");

export const getReorder = () =>
  API.get("/analytics/reorder");
export const getSalesHistory = () =>
  API.get("/sales/history");
export default API;