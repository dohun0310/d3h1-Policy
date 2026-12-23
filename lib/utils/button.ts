import type { ComponentProps } from "react";
import type { Button } from "@dohun0310/components/button";

export type PolicyButtonSize = "small" | "medium";
export type PolicyButtonVariant = "filled" | "linear";

type PolicyButtonProps = Pick<ComponentProps<typeof Button>, "variant" | "size" | "className">;

// 블로그 버튼과 같은 알약 모양이고 글자 크기가 화면 폭에 따라 바뀌므로, 공용 Button의 크기 변형은 끄고(size: null) 아래 클래스를 쓴다.
const sizeStyles: Record<PolicyButtonSize, string> = {
  small: "py-2 px-4 text-2xs lg:text-xs",
  medium: "py-3 px-5 text-xs lg:text-sm",
};

const variantStyles: Record<PolicyButtonVariant, { variant: PolicyButtonProps["variant"]; className: string }> = {
  filled: {
    variant: "default",
    className: "border border-primary hover:text-primary-foreground/90 focus-visible:border-primary",
  },
  linear: {
    variant: "outline",
    className: "border-border hover:bg-foreground/5 focus-visible:border-border",
  },
};

// 공용 Button 기본값 중 블로그와 다른 것(글자 굵기, 줄바꿈, 전환 효과, 포커스 링)을 블로그 모양으로 되돌린다.
const baseStyles = `gap-1.5 rounded-full font-normal whitespace-normal shrink select-none
  transition-colors duration-300
  focus-visible:ring-0 focus-visible:[outline-style:auto]`;

export function policyButtonProps({
  size = "medium",
  variant = "filled",
  className,
}: {
  size?: PolicyButtonSize;
  variant?: PolicyButtonVariant;
  className?: string;
} = {}): PolicyButtonProps {
  return {
    variant: variantStyles[variant].variant,
    size: null,
    className: [baseStyles, sizeStyles[size], variantStyles[variant].className, className]
      .filter(Boolean)
      .join(" "),
  };
}
