import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

export const pasteSlice = createSlice({
    name: "paste",
    initialState: {
        pastes: localStorage.getItem("pastes")
            ? JSON.parse(localStorage.getItem("pastes"))
            : [],
    },

    reducers: {
        addToPastes: (state, action) => {
            // extract the paste
            const paste = action.payload;

            // TODO: add a check for if paste already exists
            // Push the paste to central storage
            state.pastes.push(paste);
            // Update the list in local storage
            localStorage.setItem("pastes", JSON.stringify(state.pastes));
            toast.success("Paste Created");
        },
        updateToPastes: (state, action) => {
            const paste = action.payload;
            const index = state.pastes.findIndex(
                (item) => item._id === paste._id
            );

            if (index >= 0) {
                state.pastes[index] = paste;

                localStorage.setItem("pastes", JSON.stringify(state.pastes));
                console.log("something updated");

                toast.success("Paste Updated");
            }
        },
        resetAllPastes: (state, action) => {
            state.pastes = [];
            localStorage.removeItem("pastes");
        },
        removeFromPastes: (state, action) => {
            const pasteId = action.payload;

            console.log("Deleting ", pasteId);
            const index = state.pastes.findIndex(
                (item) => item._id === pasteId
            );
            state.pastes.forEach((paste) => {
                console.log(paste._id);
            });
            console.log(pasteId, index);
            if (index >= 0) {
                state.pastes.splice(index, 1);
                localStorage.setItem("pastes", JSON.stringify(state.pastes));

                toast.success("Paste Deleted");
            }
        },
    },
});

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } =
    pasteSlice.actions;

export default pasteSlice.reducer;
