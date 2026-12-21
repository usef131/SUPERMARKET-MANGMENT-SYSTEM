// Used only by the live demo (npm run build:demo). It answers the same requests
// as json-server, but keeps the data in the visitor's browser.
import axios, { AxiosError } from "axios";
import products from "./products.json";

const STORAGE_KEY = "demo-db";

const initialData = {
  products,
  Users: [
    { id: "1", username: "Demo Manager", email: "manager@example.com", password: "demo", role: "manager" },
    { id: "2", username: "Demo Cashier", email: "cashier@example.com", password: "demo", role: "cashier" },
  ],
  OrdersLog: [],
};

const loadData = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialData;
const saveData = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

const demoAdapter = async (config) => {
  const [table, id] = new URL(config.url).pathname.split("/").filter(Boolean);
  const data = loadData();
  const rows = data[table] || [];
  const index = rows.findIndex((row) => row.id === id);

  const reply = (status, body) => {
    const response = { data: body, status, statusText: "", headers: {}, config };
    if (status >= 400) {
      throw new AxiosError(`Request failed with status code ${status}`, undefined, config, null, response);
    }
    return response;
  };

  if (config.method === "get" && !id) return reply(200, rows);

  if (config.method === "post") {
    const row = { id: String(Date.now()), ...JSON.parse(config.data) };
    saveData({ ...data, [table]: [...rows, row] });
    return reply(201, row);
  }

  if (index === -1) return reply(404, {});
  if (config.method === "get") return reply(200, rows[index]);

  if (config.method === "put") {
    const row = { ...JSON.parse(config.data), id };
    saveData({ ...data, [table]: rows.map((r) => (r.id === id ? row : r)) });
    return reply(200, row);
  }

  if (config.method === "delete") {
    saveData({ ...data, [table]: rows.filter((r) => r.id !== id) });
    return reply(200, rows[index]);
  }

  return reply(405, {});
};

export const startDemoServer = () => {
  axios.defaults.adapter = demoAdapter;
};
