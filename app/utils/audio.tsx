import React from "react";
import { useSound } from "../context/soundContext";

const ClickSound = () => {
  const { isMuted } = useSound(); // Access the isMuted state

  const playSound = (soundKey: string, forcePlay = false) => {
    if (typeof window !== "undefined") {
      const sounds: { [key: string]: string } = {
        test: "/testaudio.mpr",
        whoosh: "/mixkit-arrow-whoosh-1491.wav",
        delete: "/delete.wav",
        clickcount: "/click-count.wav",
        gameclick: "/game-click.wav",
        scificlick: "/scifi-click.wav",
        camclick: "/camera-click.wav",
        error: "/error.wav",
        singleclick: "/single-click.wav",
        outclick: "/out.wav",
        laugh: "/meme/dotballlll.mp3",
        // laugh: "/meme/laughing-dog-meme.mp3",
        wow: "/meme/anime-wow-sound-effect.mp3",
        abhi: "/meme/abhi-maza-ayagga.mp3",
        dot: "/meme/dotballlll.mp3",
        ballSound: "/meme/cricket-bat-hitting-sound.mp3",
        cheer: "/meme/crowd-cheer.mp3",
        thik: "/meme/thik-ha.mp3",
        clicker: "/meme/clicker.wav",
      };

      const soundFile = sounds[soundKey];

      if (soundFile) {
        const sound = new Audio(soundFile);

        if (!isMuted || forcePlay) {
          sound.play();
        }
      } else {
        console.warn(`Sound with key "${soundKey}" not found.`);
      }
    }
  };

  return { playSound };
};

export default ClickSound;
