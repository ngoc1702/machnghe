'use client';

import { createContext, useContext, useState } from 'react';

/**
 * Form dùng chung cho Workshop, Cuộc thi, Đóng góp.
 * - Kiểm tra hợp lệ bằng Constraint Validation API, báo lỗi ngay dưới từng ô
 * - Gửi JSON tới `endpoint` nếu có; chưa cấu hình thì giả lập thành công để demo.
 */

const ErrorContext = createContext({ errors: {}, setError: () => {} });

function errorFor(field) {
  const v = field.validity;
  if (v.valid) return '';
  if (v.typeMismatch && field.type === 'email') return 'Email chưa đúng định dạng.';
  if (v.patternMismatch && field.type === 'tel') return 'Số điện thoại chưa đúng (9–13 chữ số).';
  if (v.valueMissing) return 'Vui lòng điền thông tin này.';
  if (v.tooShort) return 'Nội dung quá ngắn.';
  return 'Giá trị không hợp lệ.';
}

export function Field({ id, name, label, className = '', options, type = 'text', ...rest }) {
  const { errors, setError } = useContext(ErrorContext);
  const error = errors[id];
  const control = {
    id,
    name,
    className: 'form-control',
    required: true,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    onBlur: (e) => setError(id, errorFor(e.target)),
    onChange: (e) => errors[id] && setError(id, errorFor(e.target)),
  };
  return (
    <div className={`form-field ${className}`}>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      {options ? (
        <select {...control}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input {...control} type={type} {...rest} />
      )}
      {error && (
        <p id={`${id}-error`} className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Form({
  id,
  className,
  success,
  endpoint = '',
  submitLabel,
  submitClass = 'btn-primary',
  statusClass = '',
  buttonWrapClass = '',
  children,
}) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { ok, text }
  const [sending, setSending] = useState(false);

  const setError = (key, msg) => setErrors((prev) => ({ ...prev, [key]: msg }));

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = [...form.elements].filter((el) => el.willValidate);
    const next = {};
    let firstInvalid = null;
    fields.forEach((f) => {
      const msg = errorFor(f);
      if (msg) {
        next[f.id] = msg;
        firstInvalid ??= f;
      }
    });
    setErrors(next);
    if (firstInvalid) return firstInvalid.focus();

    setSending(true);
    setStatus(null);
    try {
      const data = Object.fromEntries(new FormData(form));
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else {
        console.info(`[${id}] Chưa cấu hình endpoint, dữ liệu:`, data);
        await new Promise((r) => setTimeout(r, 400));
      }
      form.reset();
      setStatus({ ok: true, text: success });
    } catch (err) {
      console.error(err);
      setStatus({ ok: false, text: 'Gửi chưa thành công, vui lòng thử lại.' });
    } finally {
      setSending(false);
    }
  }

  const statusTone = status ? (status.ok ? 'form-success' : 'form-error') : '';

  return (
    <ErrorContext.Provider value={{ errors, setError }}>
      <form id={id} className={className} onSubmit={onSubmit} noValidate>
        {children}
        <div className={buttonWrapClass}>
          <button type="submit" className={submitClass} disabled={sending}>
            {sending ? 'Đang gửi…' : submitLabel}
          </button>
        </div>
        <p role="status" aria-live="polite" className={`empty:hidden ${statusTone} ${statusClass}`}>
          {status?.text}
        </p>
      </form>
    </ErrorContext.Provider>
  );
}
