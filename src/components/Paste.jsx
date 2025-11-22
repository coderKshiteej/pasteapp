import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removepastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  function handleDelete(pasteId) {
    dispatch(removepastes(pasteId));
  }

  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center mt-10 px-4">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className=" bg-white p-3 rounded-xl border border-gray-300 w-full max-w-3xl mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-400 font-semibold"
      />

      {/* Paste List */}
      <div className="flex flex-col gap-5 w-full max-w-3xl">
        {filteredPastes.map((paste) => (
          <div
            key={paste._id}
            className="w-full bg-white rounded-2xl border border-gray-300 shadow-md p-5 flex flex-col gap-3"
          >
            <div className="text-xl font-bold text-gray-900">
              {paste.title || "Untitled"}
            </div>

            <div className="text-gray-700 whitespace-pre-wrap font-medium">
              {paste.content}
            </div>

            <div className="flex flex-wrap justify-evenly gap-3 mt-4">
              <button
                className="px-4 py-2 bg-blue-200 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
                onClick={() => navigate(`/?pasteid=${paste._id}`)}
              >
                Edit
              </button>

              <button
                className="px-4 py-2 bg-red-200 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
                onClick={() => handleDelete(paste._id)}
              >
                Delete
              </button>

              <button
                className="px-4 py-2 bg-green-200 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
                onClick={() => {
                  navigator.clipboard.writeText(paste.content);
                  toast.success("Copied");
                }}
              >
                Copy
              </button>

              <button
                className="px-4 py-2 bg-yellow-200 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
                onClick={() => navigate(`/pastes/${paste._id}`)}
              >
                View
              </button>

              <button
                className="px-4 py-2 bg-purple-200 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
                onClick={() => {
                  const url = `${window.location.origin}/pastes/${paste._id}`;
                  if (navigator.share) {
                    navigator
                      .share({ title: paste.title, url })
                      .then(() => toast.success("Link shared!"))
                      .catch(() => toast.error("Share canceled"));
                  } else {
                    navigator.clipboard.writeText(url);
                    toast.success("Link copied!");
                  }
                }}
              >
                Share
              </button>
            </div>

            <div className="text-sm text-gray-500 mt-2">
              {paste.createdat}
            </div>
          </div>
        ))}

        {filteredPastes.length === 0 && (
          <div className="text-gray-500 text-center mt-5">No pastes found.</div>
        )}
      </div>
    </div>
  );
};

export default Paste;
