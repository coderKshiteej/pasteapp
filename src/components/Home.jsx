import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addtopastes, updatetopastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteid");

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes || []);

  // Load paste data when pasteId changes or allPastes updates
  useEffect(() => {
    if (pasteId && allPastes.length > 0) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title || "");
        setValue(paste.content || "");
      } else {
        setTitle("");
        setValue("");
      }
    } else {
      setTitle("");
      setValue("");
    }
  }, [pasteId, allPastes]);

  // Create or update paste
  const createPaste = () => {
    if (!title.trim() && !value.trim()) return;

    const newPaste = {
      title: title.trim() || "Untitled",
      content: value.trim(),
      _id: pasteId || Date.now().toString(22),
      createdat: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updatetopastes(newPaste));
    } else {
      dispatch(addtopastes(newPaste));
      setSearchParams({ pasteid: newPaste._id });
    }

    setTitle(newPaste.title);
    setValue(newPaste.content);
  };

  return (
    <div className="flex flex-col items-center px-4 mt-10 rounded-2xl">
      <div className="flex flex-col md:flex-row gap-4 md:gap-8 w-full max-w-3xl rounded-2xl">
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 p-3 rounded-xl bg-blue-400 text-black font-bold placeholder-black focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={createPaste}
          className="p-3 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors duration-200"
        >
          {pasteId ? "Update Paste" : "Create Paste"}
        </button>
      </div>

      <textarea
        className="mt-5 w-full max-w-3xl min-h-[300px] p-4 rounded-xl bg-blue-400 text-black font-medium placeholder-black focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
        value={value}
        placeholder="Enter content"
        onChange={(e) => setValue(e.target.value)}
        rows={15}
      />
    </div>
  );
};

export default Home;
