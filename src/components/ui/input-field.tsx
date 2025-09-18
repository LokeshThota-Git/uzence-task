import React, { useState, forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Eye, EyeOff, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const inputVariants = cva(
  "flex w-full border transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        outlined: "bg-input-background border-input-border focus-visible:border-input-border-focus focus-visible:ring-2 focus-visible:ring-ring/20",
        filled: "bg-input-filled border-transparent focus-visible:bg-input-background focus-visible:border-input-border-focus focus-visible:ring-2 focus-visible:ring-ring/20",
        ghost: "bg-transparent border-transparent focus-visible:bg-input-background focus-visible:border-input-border-focus focus-visible:ring-2 focus-visible:ring-ring/20"
      },
      size: {
        sm: "h-9 px-3 py-1 text-sm rounded-sm",
        md: "h-10 px-3 py-2 text-sm rounded-md",
        lg: "h-11 px-4 py-3 text-base rounded-md"
      },
      state: {
        default: "",
        invalid: "border-input-border-error focus-visible:border-input-border-error focus-visible:ring-error/20",
        loading: "pr-10"
      }
    },
    defaultVariants: {
      variant: "outlined",
      size: "md",
      state: "default"
    }
  }
);

const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {
      state: {
        default: "text-foreground",
        invalid: "text-error"
      }
    },
    defaultVariants: {
      state: "default"
    }
  }
);

export interface InputFieldProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  invalid?: boolean;
  loading?: boolean;
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  onClear?: () => void;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({
    className,
    variant,
    size,
    label,
    helperText,
    errorMessage,
    invalid,
    loading,
    showClearButton,
    showPasswordToggle,
    onClear,
    type = "text",
    value,
    disabled,
    ...props
  }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const [inputType, setInputType] = useState(type);

    React.useEffect(() => {
      if (type === 'password') {
        setInputType(showPassword ? 'text' : 'password');
      } else {
        setInputType(type);
      }
    }, [type, showPassword]);

    const state = invalid ? 'invalid' : loading ? 'loading' : 'default';
    const hasValue = value && value.toString().length > 0;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label 
            className={cn(labelVariants({ state: invalid ? 'invalid' : 'default' }))}
            htmlFor={props.id}
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          <input
            type={inputType}
            className={cn(inputVariants({ variant, size, state }), className)}
            ref={ref}
            value={value}
            disabled={disabled || loading}
            aria-invalid={invalid}
            aria-describedby={
              errorMessage ? `${props.id}-error` : 
              helperText ? `${props.id}-helper` : undefined
            }
            {...props}
          />

          {/* Loading spinner */}
          {loading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          )}

          {/* Clear button */}
          {showClearButton && hasValue && !loading && !disabled && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear input"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {/* Password toggle */}
          {showPasswordToggle && type === 'password' && !loading && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={cn(
                "absolute top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                showClearButton && hasValue ? "right-10" : "right-3"
              )}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Helper text or error message */}
        {(helperText || errorMessage) && (
          <p 
            id={errorMessage ? `${props.id}-error` : `${props.id}-helper`}
            className={cn(
              "text-xs",
              errorMessage ? "text-error" : "text-muted-foreground"
            )}
            role={errorMessage ? "alert" : undefined}
          >
            {errorMessage || helperText}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";

export { InputField, inputVariants };