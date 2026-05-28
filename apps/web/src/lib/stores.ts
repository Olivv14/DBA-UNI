import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UiState {
  density: "compact" | "comfortable";
  setDensity: (d: "compact" | "comfortable") => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      density: "comfortable",
      setDensity: (density) => set({ density }),
      commandOpen: false,
      setCommandOpen: (commandOpen) => set({ commandOpen }),
    }),
    { name: "zenbytes-ui" }
  )
);

interface AuthState {
  token: string | null;
  user: { id: string; name: string; email: string; role: string } | null;
  setAuth: (token: string, user: AuthState["user"]) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token, user) => {
        if (typeof window !== "undefined") localStorage.setItem("zenbytes_token", token);
        set({ token, user });
      },
      logout: () => {
        if (typeof window !== "undefined") localStorage.removeItem("zenbytes_token");
        set({ token: null, user: null });
      },
    }),
    { name: "zenbytes-auth" }
  )
);
