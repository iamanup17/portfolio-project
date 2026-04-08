import React, { createContext, useState, useContext, ReactNode } from "react";

// Create a SoundContext with default value
const SoundContext = createContext({
  isMuted: false,
  toggleMute: () => {},
});

export const useSound = () => useContext(SoundContext);

export const SoundProvider = ({ children }: { children: ReactNode }) => {
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute }}>
      {children}
    </SoundContext.Provider>
  );
};
