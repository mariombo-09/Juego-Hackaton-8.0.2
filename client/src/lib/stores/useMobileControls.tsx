import { create } from "zustand";

interface MobileControlsState {
  isMobileMode: boolean;
  joystickDirection: 'left' | 'right' | null;
  isJumpPressed: boolean;
  setMobileMode: (enabled: boolean) => void;
  setJoystickDirection: (direction: 'left' | 'right' | null) => void;
  setJumpPressed: (pressed: boolean) => void;
}

export const useMobileControls = create<MobileControlsState>((set) => ({
  isMobileMode: false,
  joystickDirection: null,
  isJumpPressed: false,
  setMobileMode: (enabled: boolean) => set({ isMobileMode: enabled }),
  setJoystickDirection: (direction: 'left' | 'right' | null) => set({ joystickDirection: direction }),
  setJumpPressed: (pressed: boolean) => set({ isJumpPressed: pressed }),
}));
