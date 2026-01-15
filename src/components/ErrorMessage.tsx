import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function ErrorMessage({ children }: Props) {
  return (
    <p className="text-sm bg-red-400 text-white w-full py-2 my-3 text-center rounded-lg">
      {children}
    </p>
  );
}
