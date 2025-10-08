import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
    const allPastes = useSelector((state) => state.paste.pastes)
    const [title, setTitle] = useState("");
    const [value, setValue] = useState("");

    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId");

    const dispatch = useDispatch();

    function createPaste() {
        // We are going to store all pastes in local storage
        const paste = {
            title: title,
            content: value,
            _id: pasteId || Date.now().toString(36),
            createdAt: new Date().toISOString(),
        };

        if (pasteId) {
            // update
            dispatch(updateToPastes(paste));
        } else {
            // create
            dispatch(addToPastes(paste));
        }

        // after creation/update, clear all values
        setTitle("");
        setValue("");
        setSearchParams({});
    }

    useEffect(() => {
        if (pasteId) {
            const paste = allPastes.find((p) => p._id === pasteId);
            setTitle(paste.title)
        setValue(paste.content)
        }
        
    }, [pasteId])
    

    return (
        <div>
            <div className="flex flex-row gap-7 place-content-between">
                <input
                    className="p-2 rounded-md bg-slate-950 mt-2 w-[66%] pl-4"
                    type="text"
                    placeholder="Enter Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                {/* Should display 'Create my Paste' or 'Update paste depending on whether the route has a paste ID in it */}
                <button onClick={createPaste} className="p-2 rounded-md mt-2">
                    {pasteId ? "Update Paste" : "Create My Paste"}
                </button>
                {/* <span> {pasteId}</span> */}
            </div>
            <div className="mt-4">
                <textarea
                    value={value}
                    placeholder="Enter Content Here"
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                    className="p-4 min-w-2xl rounded-md bg-[#161616]"
                ></textarea>
            </div>
        </div>
    );
};

export default Home;
