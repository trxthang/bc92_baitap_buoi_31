import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addStudent, updateStudent, removeStudent, setSearch } from './slices/studentSlice';

const empty = { id: null, msv: '', hoTen: '', phone: '', email: '' };

export default function App() {
  const dispatch = useDispatch();
  const { list, search } = useSelector((s) => s.students);

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!editing) setForm(empty);
  }, [editing]);

  const validate = () => {
    const e = {};
    if (!form.msv.trim()) e.msv = 'Mã SV bắt buộc';
    if (!form.hoTen.trim()) e.hoTen = 'Họ tên bắt buộc';
    if (!/^[0-9]{9,12}$/.test(form.phone)) e.phone = 'Số điện thoại không hợp lệ';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email không hợp lệ';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (editing) dispatch(updateStudent(form));
    else dispatch(addStudent(form));
    setEditing(false);
    setForm(empty);
  };

  const onEdit = (student) => {
    setForm(student);
    setEditing(true);
  };

  const filtered = list.filter((s) =>
    `${s.msv} ${s.hoTen} ${s.phone} ${s.email}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div style={{ padding: 16, maxWidth: 900, margin: '0 auto' }}>
      <h2>Thông tin sinh viên</h2>

      <form onSubmit={onSubmit} style={{ marginBottom: 16, gap: 12, display: 'grid' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Mã SV</label>
          <input
            value={form.msv}
            onChange={(e) => setForm({ ...form, msv: e.target.value })}
            style={{ width: '100%', padding: 8 }}
          />
          {errors.msv && <div style={{ color: 'red', marginTop: 4 }}>{errors.msv}</div>}
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Họ tên</label>
          <input
            value={form.hoTen}
            onChange={(e) => setForm({ ...form, hoTen: e.target.value })}
            style={{ width: '100%', padding: 8 }}
          />
          {errors.hoTen && <div style={{ color: 'red', marginTop: 4 }}>{errors.hoTen}</div>}
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Số điện thoại</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={{ width: '100%', padding: 8 }}
          />
          {errors.phone && <div style={{ color: 'red', marginTop: 4 }}>{errors.phone}</div>}
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Email</label>
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ width: '100%', padding: 8 }}
          />
          {errors.email && <div style={{ color: 'red', marginTop: 4 }}>{errors.email}</div>}
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button type="submit" style={{ padding: '8px 16px' }}>
            {editing ? 'Cập nhật' : 'Thêm sinh viên'}
          </button>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setForm(empty);
                setErrors({});
              }}
              style={{ padding: '8px 16px' }}
            >
              Hủy
            </button>
          )}
        </div>
      </form>

      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 600 }}>Danh sách sinh viên</div>
        <input
          placeholder="Tìm kiếm..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          style={{ padding: 8, minWidth: 240 }}
        />
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#222', color: '#fff', textAlign: 'left' }}>
            <th style={{ padding: 8 }}>Mã SV</th>
            <th style={{ padding: 8 }}>Họ tên</th>
            <th style={{ padding: 8 }}>SĐT</th>
            <th style={{ padding: 8 }}>Email</th>
            <th style={{ padding: 8 }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((s) => (
            <tr key={s.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: 8 }}>{s.msv}</td>
              <td style={{ padding: 8 }}>{s.hoTen}</td>
              <td style={{ padding: 8 }}>{s.phone}</td>
              <td style={{ padding: 8 }}>{s.email}</td>
              <td style={{ padding: 8, display: 'flex', gap: 8 }}>
                <button onClick={() => onEdit(s)} style={{ padding: '4px 8px' }}>
                  Sửa
                </button>
                <button
                  onClick={() => dispatch(removeStudent(s.id))}
                  style={{ padding: '4px 8px' }}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
