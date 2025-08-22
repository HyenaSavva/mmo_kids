import { useState } from "react";
import { useSwipe } from "./use-swipe";

export const useAsideToggle = (initialState = true) => {
  const [asideVisibility, setAsideVisibility] = useState(initialState);

  const toggleAside = () => setAsideVisibility((prev) => !prev);

  const swipeHandlers = useSwipe({
    onSwipeRight: () => setAsideVisibility(true),
    onSwipeLeft: () => setAsideVisibility(false),
  });

  return {
    asideVisibility,
    toggleAside,
    swipeHandlers,
    setAsideVisibility,
  };
};
