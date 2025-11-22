import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  pastes: JSON.parse(localStorage.getItem("pastes") || "[]"),
};

export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addtopastes: (state, action) => {
      state.pastes.push(action.payload);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Created");
    },

    updatetopastes: (state, action) => {
      const updated = action.payload;
      state.pastes = state.pastes.map((item) =>
        item._id === updated._id ? updated : item
      );
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Updated");
    },

    removepastes: (state, action) => {
      const id = action.payload;
      state.pastes = state.pastes.filter((item) => item._id !== id);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Removed");
    },

    resetpastes: (state) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
      toast.success("All Pastes Cleared");
    },
  },
});

export const { addtopastes, updatetopastes, removepastes, resetpastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
