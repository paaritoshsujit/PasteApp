import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const ViewPaste = () => {
    const { id } = useParams();

    const allPastes = useSelector((state) => state.paste.pastes);

    const paste = allPastes.filter((p) => (p._id === id))[0];

	console.log('Final paste', paste);
	

    return (
        <div>
            <div className="flex flex-row gap-7 place-content-between">
                <input
                    className="p-2 rounded-md bg-slate-950 mt-2 w-[66%] pl-4"
                    type="text"
                    placeholder="Enter Title"
                    value={paste.title}
                    disabled
                    onChange={(e) => setTitle(e.target.value)}
                />
                {/* <button onClick={createPaste} className="p-2 rounded-md mt-2">
                    {pasteId ? "Update Paste" : "Create My Paste"}
                </button> */}
            </div>
            <div className="mt-4">
                <textarea
                    value={paste.content}
                    placeholder="Enter Content Here"
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                    disabled
                    className="p-4 min-w-2xl rounded-md bg-[#161616]"
                ></textarea>
            </div>
        </div>
    );
};

export default ViewPaste;
