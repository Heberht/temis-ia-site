interface ThemisiaLogoBrandProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function ThemisiaLogoBrand({ size = "md", className = "" }: ThemisiaLogoBrandProps) {
  const sizes = {
    sm: { height: "h-12" },
    md: { height: "h-24" },
    lg: { height: "h-48" },
    xl: { height: "h-96" },
  };

  const { height } = sizes[size];

  return (
    <img
      src="/manus-storage/pasted_file_1yCYxr_image_6e805ace.png"
      alt="Themisia - Sua Nova Sócia Digital"
      className={`${height} object-contain drop-shadow-lg ${className}`}
    />
  );
}
