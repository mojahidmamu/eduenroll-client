"use client";
import { useState } from "react";

export default function UserAvatar({ user, size = "md" }) {
  const [imgError, setImgError] = useState(false);

  const sizeMap = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-11 h-11 text-base",
  };
  const cls = sizeMap[size] || sizeMap.md;

  const hasImage = user?.avatar && !imgError;

  if (hasImage) {
    return (
      <img
        src={user.avatar}
        alt={user.name || "User"}
        onError={() => setImgError(true)}
        className={`${cls} rounded-full object-cover ring-2 ring-white shadow-sm flex-shrink-0`}
        referrerPolicy="no-referrer"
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
