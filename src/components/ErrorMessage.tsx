import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function ErrorMessage({ children }: Props) {
  return (
    <p className="text-sm  text-red-400  w-full text-center">{children}</p>
  );
}
