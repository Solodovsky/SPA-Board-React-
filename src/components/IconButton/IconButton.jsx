import styles from "./IconButton.module.scss";

export default function IconButton({
  type = "button",
  className,
  onClick,
  ariaLabel,
  children,
}) {
  return (
    <button
      type={type}
      className={[styles.root, className].filter(Boolean).join(" ")}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
