interface ButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({ label, onClick, className = "" }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`bg-[#29E145] text-[#FFFFF] font-inter font-semibold text-[1rem] px-2 py-3.5 rounded-xl`}
    >
      {label}
    </button>
  );
}