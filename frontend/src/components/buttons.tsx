
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
}

const Button = ({children,className = "", href = "#"}: ButtonProps) => {
  return (
    <a href={href} target="_blank" className={`bg-mono-100 flex justify-center items-center font-w95 px-8 py-2 shadow-inner-nob text-center p-1 transition hover:bg-[#A6A6A6] ${className}`}>
      {children}
    </a>
  );
};


export {Button};
