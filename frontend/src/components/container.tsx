
import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

const Container = ({children,className = "",}: ContainerProps) => {
  return (
    <div className={`bg-mono-100 h-full w-full shadow-inner p-2 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
