import { create } from 'zustand';

export interface ToastMessage {
  id: string;
  message: string;
}

interface ToastStore {
  messages: ToastMessage[];
  push: (message: string) => void;
  remove: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  messages: [],
  push: (message) =>
    set((state) => ({
      messages: [...state.messages, { id: crypto.randomUUID(), message }]
    })),
  remove: (id) => set((state) => ({ messages: state.messages.filter((msg) => msg.id !== id) }))
}));
