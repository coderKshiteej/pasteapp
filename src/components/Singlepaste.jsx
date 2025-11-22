import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const Singlepaste = () => {
  const { id } = useParams(); // Get paste ID from URL
  const allPastes = useSelector((state) => state.paste.pastes || []);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (id && allPastes.length > 0) {
      const paste = allPastes.find((p) => p._id === id);
      if (paste) {
        setTitle(paste.title);
        setContent(paste.content);
      } else {
        setTitle("Not Found");
        setContent("");
      }
    }
  }, [id, allPastes]);

  return (
    <div className="flex flex-col items-center mt-10 w-full px-4">
      <h2 className="text-3xl font-bold mb-6 text-purple-700">{title}</h2>
      <textarea
        className="bg-orange-100 text-black rounded-2xl w-full max-w-3xl p-4 font-semibold shadow-md border border-orange-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
        value={content}
        readOnly
        rows={15}
      />
    </div>
  );
};

export default Singlepaste;
