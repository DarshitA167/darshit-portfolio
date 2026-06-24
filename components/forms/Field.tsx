import { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
}

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>, FieldProps {}
interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>, FieldProps {}

export function InputField({ id, label, error, className = "", ...props }: InputProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="font-mono text-xs uppercase tracking-widest text-[#7B838C]">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="h-12 w-full rounded-none border-b border-white/10 bg-transparent px-0 font-mono text-sm text-[#F4F1E8] placeholder:text-[#AEB6BE]/30 focus:border-[#8FE8FF] focus:outline-none transition-colors duration-300"
        {...props}
      />
      {error && <span className="text-xs text-[#E05A4F] mt-1">{error}</span>}
    </div>
  );
}

export function TextareaField({ id, label, error, className = "", ...props }: TextareaProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="font-mono text-xs uppercase tracking-widest text-[#7B838C]">
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        className="min-h-[120px] w-full rounded-none border-b border-white/10 bg-transparent px-0 py-2 font-mono text-sm text-[#F4F1E8] placeholder:text-[#AEB6BE]/30 focus:border-[#8FE8FF] focus:outline-none transition-colors duration-300 resize-y"
        {...props}
      />
      {error && <span className="text-xs text-[#E05A4F] mt-1">{error}</span>}
    </div>
  );
}
