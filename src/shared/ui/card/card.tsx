import { type FC } from "react";
import { Button } from "../button/button";
import { useViewportPosition, useFamilyImage } from "@/shared/hooks";

interface CardProps {
  title: string;
  subtitle?: string;
  image: string | null;
  description: string | null;
  tags?: string[];
  achievements?: number;
  onClick?: () => void;
  className?: string;
}

export const Card: FC<CardProps> = ({
  title,
  subtitle,
  image,
  description,
  achievements,
  className = "",
}) => {
  const { cardRef, panelPosition, handleMouseEnter } = useViewportPosition();
  const imageUrl = useFamilyImage(image);

  return (
    <div className="flex gap-6">
      <div
        ref={cardRef}
        className={"group relative h-72 w-36 " + className}
        onMouseEnter={handleMouseEnter}
      >
        <div className="h-full w-full perspective-distant">
          <div className="h-full rounded-md overflow-hidden shadow-lg transform-gpu group-hover:rotate-x-12 group-hover:scale-105 transition-transform duration-300">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 flex items-end justify-center text-white font-bold text-lg bg-gradient-to-b from-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button className="rounded-t-none">Join</Button>
            </div>
          </div>
        </div>

        <section
          className={`absolute top-0 w-64 h-72 rounded-md overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-50 ${
            panelPosition === "right" ? "left-full ml-2" : "right-full mr-2"
          }`}
        >
          <div className="p-4 h-full bg-gradient-to-b from-blue-500 to-blue-400">
            <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
            {subtitle && (
              <p className="text-gray-300 text-sm mb-3">{subtitle}</p>
            )}
            {description && (
              <p className="text-gray-200 text-sm mb-4">{description}</p>
            )}
            {achievements && (
              <div className="text-blue-300 text-sm">
                🏆 {achievements} achievements
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
