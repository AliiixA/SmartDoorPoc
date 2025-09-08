import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:8000", // URL de ton FastAPI
});

// Users
export const getUsers = async () => {
  const res = await api.get("/users/");
  return res.data;
};

// Ici on envoie les params en query string
export const addUser = async (user) => {
  const res = await api.post("/users/", {
    first_name: user.first_name,
    last_name: user.last_name,
  });
  return res.data;
};


// Cards
// export const getCards = async () => {
//   const res = await api.get("/cards/");
//   return res.data;
// };

// export const addCard = async (card) => {
//   const res = await api.post("/cards/", card);
//   return res.data;
// };

// AccessEvents / Logs
// export const getAccessEvents = async () => {
//   const res = await api.get("/access-events/");
//   return res.data;
// };

// export const addAccessEvent = async (event) => {
//   const res = await api.post("/access-events/", event);
//   return res.data;
// };

export default api;
