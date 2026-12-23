"use client";
import { useState } from "react";

export default function UserAvatar({ user, size = "md" }) {
  const [imgError, setImgError] = useState(false);

  const sizeMap = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  };
  const cls = sizeMap[size] || sizeMap.md;

  // DB field is photoURL — fall back to avatar for compatibility
  const imageUrl = user?.photoURL || user?.avatar || "";
  const hasImage = imageUrl && !imgError;

  if (hasImage) {
    return (
      <img
        src={imageUrl}
        alt={user?.name || "User"}
        onError={() => setImgError(true)}
        referrerPolicy="no-referrer"
        className={`${cls} rounded-full object-cover ring-2 ring-white shadow-sm flex-shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${cls} rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold flex items-center justify-center ring-2 ring-white shadow-sm flex-shrink-0`}
    >
      {user?.name?.charAt(0).toUpperCase() || "U"}
    </div>
  );
}