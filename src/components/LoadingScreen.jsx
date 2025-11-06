import { useEffect, useState } from "react";

const messages = [
  "<Initializing...>",
  "<Loading Projects...>",
  "<Configuring Environment...>",
  "<Almost Ready...>",
  "<Hello World />",
];

export const LoadingScreen = ({ onComplete }) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let charIndex = 0;
    let typingInterval;

    const typeMessage = () => {
      const message = messages[messageIndex];
      typingInterval = setInterval(() => {
        setCurrentMessage(message.substring(0, charIndex + 1));
        charIndex++;

        // If message finished typing
        if (charIndex === message.length) {
          clearInterval(typingInterval);

          // Wait before switching to next message
          setTimeout(() => {
            if (messageIndex < messages.length - 1) {
              setMessageIndex((prev) => prev + 1);
              charIndex = 0;
            } else {
              // Trigger fade-out when last message completes
              setFadeOut(true);
              setTimeout(() => onComplete(), 1000);
            }
          }, 1000);
        }
      }, 80);
    };

    typeMessage();

    return () => clearInterval(typingInterval);
  }, [messageIndex, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center
      bg-white dark:bg-black text-black dark:text-gray-100
      transition-opacity duration-1000
      ${fadeOut ? "opacity-0" : "opacity-100"}`}
      aria-label="Loading screen"
    >
      {/* Typing text */}
      <div className="mb-4 text-4xl font-mono font-bold flex items-center">
        {currentMessage}
        <span className="animate-blink ml-1 text-blue-400">|</span>
      </div>

      {/* Loading bar */}
      <div className="w-[200px] h-[2px] bg-gray-300 dark:bg-gray-800 rounded relative overflow-hidden">
        <div className="w-[40%] h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-loading-bar"></div>
      </div>
    </div>
  );
};
