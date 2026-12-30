
import type { ReactNode } from "react";
import { Container } from "./container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  background?: "white" | "surface" | "dark";
};

const backgrounds = {
  white: "bg-white",
  surface: "bg-[#F7F7FA]",
  dark: "bg-[#0E1635] text-white",
};

export function Section({
  children,
  id,
  className = "",
  containerClassName = "",
  background = "white",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${backgrounds[background]} ${className}`}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
