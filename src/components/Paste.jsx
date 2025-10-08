import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Paste = () => {
    const [searchval, setSearchval] = useState("");

    const pastes = useSelector((state) => state.paste.pastes); // get pastes from state
    console.log(pastes);
    const dispatch = useDispatch();

    const filteredData = pastes.filter((paste) =>
        paste.title.toLowerCase().includes(searchval.toLowerCase())
    );

    function handleDelete(pasteId) {
        dispatch(removeFromPastes(pasteId));
    }

    return (
        <div>
            {/* Search Bar */}
            <input
                type="search"
                placeholder="Search.."
                value={searchval}
                onChange={(e) => setSearchval(e.target.value)}
                className="p-2 rounded-md bg-slate-950 min-w-[600px] pl-4 mt-5"
            />
            {/* Paste Cards List */}
            <div className="flex flex-col gap-5 mt-7">
                {filteredData.length > 0 &&
                    filteredData.map((paste, index) => {
                        return (
                            <div
                                className="bg-slate-950 border-s-slate-500 rounded-2xl min-h-[50px] p-2 overflow-hidden"
                                key={index}
                            >
                                <div className="text-xl p-2">{paste.title}</div>
                                <div className="text-[#ffffff60] p-2">
                                    {paste.content}
                                </div>
                                <div className="flex flex-row gap-4 place-content-evenly p-2">
                                    <button>
                                        <Link to={`/?pasteId=${paste._id}`}>
                                            Edit
                                        </Link>
                                    </button>
                                    <button>
                                        <Link
                                            className="text-white "
                                            to={`/pastes/${paste?._id}`}
                                        >
                                            View
                                        </Link>
                                    </button>
                                    <button
                                        onClick={() => handleDelete(paste?._id)}
                                    >
                                        Delete
                                    </button>
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(
                                                paste?.content
                                            );
                                            toast.success(
                                                "Paste Copied to clipboard!"
                                            );
                                        }}
                                    >
                                        Copy
                                    </button>
                                </div>
                                <div className="p-2">{paste.createdAt}</div>
                            </div>
                        );
                    })}
            </div>
        </div>
    );
};

export default Paste;
