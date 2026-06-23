import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchDishes = async () => {
  const response = await axios.get(`${API_URL}/dishes`);
  return response.data;
};

export const toggleDishPublish = async (id) => {
  const response = await axios.patch(`${API_URL}/dishes/${id}/toggle`);
  return response.data;
};
