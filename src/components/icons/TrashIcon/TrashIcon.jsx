import styles from "./TrashIcon.module.scss";

export default function TrashIcon({ size = 18, ...props }) {
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg
      className={styles.svg}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
      aria-hidden
    >
      <path d="M3 6h18" {...stroke} />
      <path
        d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2"
        {...stroke}
      />
      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" {...stroke} />
      <path d="M10 11v6M14 11v6" {...stroke} />
    </svg>
  );
}
