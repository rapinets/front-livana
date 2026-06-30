import { selectAuthUser } from "@/features/auth";

import Icon from "@/shared/Icon";
import { useSelector } from "react-redux";

import { useState, useEffect, useRef } from "react";

import UserInfoList from "./UserInfoList";

function UserInfo() {
  const user = useSelector(selectAuthUser);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const userAvatar =
    "text-(--green-1) cursor-pointer hover:scale-125 transition-transform duration-300 ease-out";
  const userInfo =
    "absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20";
  const userInfoWrapper = "relative";

  const noUserAvatar =
    "text-(--dark-primary) cursor-pointer hover:scale-125 transition-transform duration-300 ease-out";

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className={userInfoWrapper} ref={dropdownRef} onClick={toggleDropdown}>
      <Icon
        id="user-avatar"
        width={16}
        height={16}
        className={user ? userAvatar : noUserAvatar}
      />
      <div
        id="userInfo"
        className={`${userInfo} ${isDropdownOpen ? "block" : "hidden"}`}
      >
        <UserInfoList />
      </div>
    </div>
  );
}

export default UserInfo;
