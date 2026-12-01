import { create } from 'zustand';

const useGlobalStore = create((set) => ({
    token: null,
    setToken: (newToken) => set({ token: newToken }),
}));

export default useGlobalStore;
