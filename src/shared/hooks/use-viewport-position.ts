import { useRef, useState } from "react";

export const useViewportPosition = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const [panelPosition, setPanelPosition] = useState<"right" | "left">("right");

  const handleMouseEnter = () => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const panelWidth = 256; // w-64 = 256px
      const viewportWidth = window.innerWidth;

      if (rect.right + panelWidth > viewportWidth) {
        setPanelPosition("left");
      } else {
        setPanelPosition("right");
      }
    }
  };

  return { cardRef, panelPosition, handleMouseEnter };
};
