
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

const ContainerTab = ({children,className = "",}: ContainerProps) => {
  return (
    <div className={`flex align-center bg-mono-100 pt-1 p-2 border-b-1 border-black font-w95 font-bold  ${className}`}>
      {children}
    </div>
  );
};


export {Container, ContainerTab};
