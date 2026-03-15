import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [
    { id: 1, msv: '1', hoTen: 'Nguyễn Văn A', phone: '0938111111', email: 'nguyenvana@gmail.com' },
    { id: 2, msv: '2', hoTen: 'Nguyễn Văn B', phone: '09382222322', email: 'nguyenvanb@gmail.com' },
  ],
  search: '',
};

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent(state, action) {
      state.list.push({ ...action.payload, id: Date.now() });
    },
    updateStudent(state, action) {
      const idx = state.list.findIndex((s) => s.id === action.payload.id);
      if (idx >= 0) state.list[idx] = action.payload;
    },
    removeStudent(state, action) {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
    setSearch(state, action) {
      state.search = action.payload;
    },
  },
});

export const { addStudent, updateStudent, removeStudent, setSearch } = studentSlice.actions;
export default studentSlice.reducer;
