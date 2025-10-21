type ButtonProps = {
  text: string;
  onClick?: () => void;
  color?: string;
};

export default function Button({ text, onClick, color = "#0e4d92" }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: color,
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
}
