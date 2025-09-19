import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export interface Asignatura {
  id?: number;
  nombre: string;
  año: number;
  profesor: string;
  created_at?: string;
  updated_at?: string;
}

export const api = {
  // Obtener todas las asignaturas
  getAsignaturas: async (): Promise<Asignatura[]> => {
    const response = await axios.get(`${API_BASE_URL}/asignaturas`);
    return response.data;
  },

  // Obtener una asignatura por ID
  getAsignatura: async (id: number): Promise<Asignatura> => {
    const response = await axios.get(`${API_BASE_URL}/asignaturas/${id}`);
    return response.data;
  },

  // Crear una nueva asignatura
  createAsignatura: async (asignatura: Omit<Asignatura, 'id'>): Promise<Asignatura> => {
    const response = await axios.post(`${API_BASE_URL}/asignaturas`, asignatura);
    return response.data;
  },

  // Actualizar una asignatura existente
  updateAsignatura: async (id: number, asignatura: Omit<Asignatura, 'id'>): Promise<Asignatura> => {
    const response = await axios.put(`${API_BASE_URL}/asignaturas/${id}`, asignatura);
    return response.data;
  },

  // Eliminar una asignatura
  deleteAsignatura: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/asignaturas/${id}`);
  }
};