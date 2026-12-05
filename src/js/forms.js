/**
 * Xử lý 3 form: Workshop, Cuộc thi, Đóng góp.
 * - Kiểm tra hợp lệ, báo lỗi ngay dưới từng ô (aria-invalid + aria-describedby)
 * - Gửi dữ liệu tới endpoint trong thuộc tính data-endpoint (nếu có),
 *   nếu chưa cấu hình thì giả lập thành công để demo.
 */

const MESSAGES = {
  valueMissing: 'Vui lòng điền thông tin này.',
  typeMismatch: 'Định dạng chưa đúng.',
  patternMismatch: 'Định dạng chưa đúng.',
  tooShort: 'Nội dung quá ngắn.',
};

function errorFor(field) {
  const v = field.validity;
  if (v.valid) return '';
  if (v.typeMismatch && field.type === 'email') return 'Email chưa đúng định dạng.';
  if (v.patternMismatch && field.type === 'tel') return 'Số điện thoại chưa đúng (9–11 chữ số).';
  const key = Object.keys(MESSAGES).find((k) => v[k]);
  return key ? MESSAGES[key] : 'Giá trị không hợp lệ.';
}

function showError(field, message) {
  const id = `${field.id}-error`;
  let el = document.getElementById(id);
  if (!message) {
    field.removeAttribute('aria-invalid');
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('p');
    el.id = id;
    el.className = 'form-error';
    field.after(el);
  }
  el.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', id);
}

async function submit(form) {
  const endpoint = form.dataset.endpoint;
  const data = Object.fromEntries(new FormData(form));
  if (!endpoint) {
    console.info(`[${form.id}] Chưa cấu hình data-endpoint, dữ liệu:`, data);
    await new Promise((r) => setTimeout(r, 400));
    return;
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

export function initForms() {
  document.querySelectorAll('form[data-form]').forEach((form) => {
    const status = form.querySelector('[role="status"]');
    const button = form.querySelector('[type="submit"]');
    const fields = [...form.elements].filter((el) => el.willValidate);

    fields.forEach((field) => {
      field.addEventListener('blur', () => showError(field, errorFor(field)));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid')) showError(field, errorFor(field));
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let firstInvalid = null;
      fields.forEach((field) => {
        const msg = errorFor(field);
        showError(field, msg);
        if (msg && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const label = button.textContent;
      button.disabled = true;
      button.textContent = 'Đang gửi…';
      try {
        await submit(form);
        form.reset();
        status.textContent = form.dataset.success;
        status.className = 'form-success';
      } catch (err) {
        console.error(err);
        status.textContent = 'Gửi chưa thành công, vui lòng thử lại.';
        status.className = 'form-error';
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    });
  });
}
