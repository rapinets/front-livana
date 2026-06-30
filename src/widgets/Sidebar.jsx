import Icon from "@/shared/Icon";
// import { useState } from "react";

function Sidebar() {
  // const [selectedPrice, setSelectedPrice] = useState("");

  return (
    <aside className="py-5 flex gap-x-4">
      <form>
        <select
          name="price"
          id="price"
          className="md:hidden bg-(--light-gray) flex items-center gap-x-3 py-4 text-(--dark-gray) w-40.75"
        >
          <option value="" selected>
            <span>Price</span> <Icon name="caret-down" width={16} height={16} />
          </option>
          <option value="0-1000">Under $1000</option>
          <option value="1000-5000">$1000 - $5000</option>
          <option value="5000+">Over $5000</option>
        </select>
        <div className="hidden md:block">
          <h5 className="text-(length:--headline-five) mb-5">Price</h5>
          <div className="flex flex-col gap-y-3">
            <div>
              <input type="checkbox" id="price0-1000" name="price" />
              <label htmlFor="price0-1000">Under $1000</label>
            </div>
            <div>
              <input type="checkbox" id="price1000-5000" name="price" />
              <label htmlFor="price1000-5000">$1000 - $5000</label>
            </div>
            <div>
              <input type="checkbox" id="price5000+" name="price" />
              <label htmlFor="price5000+">Over $5000</label>
            </div>
          </div>
        </div>
      </form>
    </aside>
  );
}

export default Sidebar;
