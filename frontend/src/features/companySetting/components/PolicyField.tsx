interface PolicyFieldProps {
  id: string;
  label: string;
  type?: 'number' | 'date';
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  min?: string;
  max?: string;
  step?: string;
  prefix?: string;
  variant?: 'default' | 'date';
}

const BASE_INPUT_CLASS_NAME =
  'block w-full rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg py-3 px-4 shadow-sm placeholder-gray-400';

const getInputClassName = (prefix?: string, variant: PolicyFieldProps['variant'] = 'default') => {
  const className = variant === 'date'
    ? BASE_INPUT_CLASS_NAME.replace('placeholder-gray-400', '')
    : BASE_INPUT_CLASS_NAME;

  return prefix ? className.replace('px-4', 'pl-8 pr-4') : className;
};

export function PolicyField({
  id,
  label,
  type = 'number',
  value,
  onChange,
  placeholder,
  min,
  max,
  step,
  prefix,
  variant = 'default',
}: PolicyFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className={prefix ? 'relative' : undefined}>
        {prefix && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-900">
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={id}
          type={type}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={getInputClassName(prefix, variant)}
        />
      </div>
    </div>
  );
}
