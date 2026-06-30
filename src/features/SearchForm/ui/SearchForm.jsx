import Icon from "@/shared/Icon";
import { useEffect, useRef, useState } from "react";

function SearchForm() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);

  const toggleSearch = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const searchIcon =
    "text-(--dark-primary) cursor-pointer hover:scale-125 transition-transform duration-300 ease-out";

  return (
    <div className="flex gap-x-1 min-w-32.5 md:min-w-52.5">
      <button type="button" onClick={toggleSearch}>
        <Icon id="search" width={16} height={16} className={searchIcon} />
      </button>
      <form action="#" className={`${isOpen ? "block" : "hidden"}`}>
        <input
          type="text"
          ref={inputRef}
          className="border border-(--border-gray) rounded focus:outline-none focus:ring-1 focus:ring-(--border-gray) transition duration-300 ease-out"
          placeholder="Search..."
        />
      </form>
    </div>
  );
}

export default SearchForm;
