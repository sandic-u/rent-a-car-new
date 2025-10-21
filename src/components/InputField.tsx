type InputFieldProps = {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
};

export default function InputField({
  label,
  value,
  onChange,
  type = "text",
}: InputFieldProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", marginBottom: "10px" }}>
      <label style={{ fontWeight: "bold" }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        style={{
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />
    </div>
  );
}
