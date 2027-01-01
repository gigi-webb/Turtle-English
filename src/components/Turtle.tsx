import { mascotDataUri } from "@/assets/mascotData";

type TurtleProps = {
  className?: string;
  mood?: "happy" | "wink";
};

// Brand mascot — 3D-rendered friendly turtle holding a storybook.
export function Turtle({ className = "" }: TurtleProps) {
  return (
    <img
      src={mascotDataUri}
      alt="Turtle English mascot"
      className={`${className} object-contain`}
      draggable={false}
    />
  );
}
