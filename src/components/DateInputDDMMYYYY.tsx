import React, { useState, useEffect, useRef } from 'react';
import { Calendar } from 'lucide-react';

interface DateInputDDMMYYYYProps {
  value: string; // Stored in ISO format YYYY-MM-DD
  onChange: (isoDate: string) => void;
  className?: string;
  placeholder?: string;
}

export const DateInputDDMMYYYY: React.FC<DateInputDDMMYYYYProps> = ({
  value,
  onChange,
  className = '',
  placeholder = 'DD/MM/YYYY (e.g. 12/01/2026)',
}) => {
  // Convert ISO YYYY-MM-DD to DD/MM/YYYY
  const isoToDisplay = (iso: string) => {
    if (!iso) return '';
    const parts = iso.split('-');
    if (parts.length === 3 && parts[0].length === 4) {
      const [y, m, d] = parts;
      return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
    }
    return iso;
  };

  const [text, setText] = useState(isoToDisplay(value));
  const hiddenDateInputRef = useRef<HTMLInputElement>(null);
  const prevLenRef = useRef<number>(text.length);

  useEffect(() => {
    setText(isoToDisplay(value));
    prevLenRef.current = isoToDisplay(value).length;
  }, [value]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputVal = e.target.value;

    // Handle common paste formats like 12-01-2026
    if (inputVal.includes('-') && !inputVal.includes('/')) {
      const dashParts = inputVal.split('-');
      if (dashParts.length === 3 && dashParts[0].length === 4) {
        // YYYY-MM-DD pasted
        inputVal = `${dashParts[2]}/${dashParts[1]}/${dashParts[0]}`;
      } else if (dashParts.length === 3) {
        // DD-MM-YYYY pasted
        inputVal = dashParts.join('/');
      }
    }

    let raw = inputVal.replace(/[^0-9/]/g, '');
    const isDeleting = raw.length < prevLenRef.current;

    // Auto-insert slash after DD and MM only when typing forward
    if (!isDeleting) {
      if (raw.length === 2 && !raw.includes('/')) {
        raw = raw + '/';
      } else if (raw.length === 5 && raw.split('/').length === 2) {
        raw = raw + '/';
      }
    }

    if (raw.length > 10) {
      raw = raw.slice(0, 10);
    }

    prevLenRef.current = raw.length;
    setText(raw);

    if (raw === '') {
      onChange('');
      return;
    }

    // Validate and propagate ISO format DD/MM/YYYY
    const parts = raw.split('/');
    if (parts.length === 3 && parts[2].length === 4) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const year = parseInt(parts[2], 10);

      if (day >= 1 && day <= 31 && month >= 1 && month <= 12 && year >= 1970 && year <= 2100) {
        const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        onChange(iso);
      }
    }
  };

  const openCalendarPicker = () => {
    if (hiddenDateInputRef.current) {
      try {
        if ('showPicker' in HTMLInputElement.prototype) {
          hiddenDateInputRef.current.showPicker();
        } else {
          hiddenDateInputRef.current.focus();
        }
      } catch {
        hiddenDateInputRef.current.focus();
      }
    }
  };

  const handlePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isoVal = e.target.value; // YYYY-MM-DD
    if (isoVal) {
      onChange(isoVal);
      const disp = isoToDisplay(isoVal);
      setText(disp);
      prevLenRef.current = disp.length;
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={text}
        onChange={handleTextChange}
        placeholder={placeholder}
        maxLength={10}
        className={`${className} pr-10 font-mono`}
      />

      <button
        type="button"
        onClick={openCalendarPicker}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
        title="Open calendar picker"
      >
        <Calendar className="w-4 h-4" />
      </button>

      {/* Hidden native date input for calendar popup */}
      <input
        ref={hiddenDateInputRef}
        type="date"
        value={value || ''}
        onChange={handlePickerChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
  );
};
