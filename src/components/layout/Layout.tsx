import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <main
      style={{
        maxWidth: 1300,
        margin: "40px auto",
        padding: 24,
      }}
    >
      {children}
    </main>
  );
}