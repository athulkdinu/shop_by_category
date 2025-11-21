import { useState } from "react";
import categoriesData from "./categories.json";

function Dropdown() {
  const [show, setShow] = useState(false);
  const [main, setMain] = useState(null);
  const [sub, setSub] = useState(null);

  const mainCategories = Object.keys(categoriesData);
  const subCategories = main ? Object.keys(categoriesData[main]) : [];
  const items = main && sub ? categoriesData[main][sub] : [];

  return (
    <div className="flex items-center">

      {/* CATEGORY MENU */}
      <div
        className="relative"
        onMouseEnter={() => {
          setShow(true);
          if (!main) setMain(mainCategories[0]);
        }}
        onMouseLeave={() => {
          setShow(false);
          setMain(null);
          setSub(null);
        }}
      >
        <button className="bg-green-400 text-white px-6 py-3 font-semibold flex items-center gap-2 hover:bg-green-700 transition">
          <span>SHOP BY CATEGORY</span>
          <svg
            className={`w-4 h-4 transition-transform ${show ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {show && (
          <div className="absolute top-full left-0 bg-white shadow-lg border z-50 flex max-w-[95vw] max-h-[80vh]">

            {/* Main Categories */}
            <div className="w-56 border-r overflow-y-auto">
              {mainCategories.map((cat) => (
                <div
                  key={cat}
                  className={`px-4 py-3 cursor-pointer border-b ${
                    main === cat ? "bg-gray-100 font-medium" : "hover:bg-gray-50"
                  }`}
                  onMouseEnter={() => {
                    setMain(cat);
                    setSub(null);
                  }}
                >
                  {cat}
                </div>
              ))}
            </div>

            {/* Subcategories */}
            {subCategories.length > 0 && (
              <div className="w-56 border-r bg-gray-50 overflow-y-auto">
                {subCategories.map((s) => (
                  <div
                    key={s}
                    className={`px-4 py-3 cursor-pointer border-b ${
                      sub === s ? "bg-gray-200 font-medium" : "hover:bg-gray-100"
                    }`}
                    onMouseEnter={() => setSub(s)}
                  >
                    {s}
                  </div>
                ))}
              </div>
            )}

            {/* Items */}
            {items.length > 0 && (
              <div className="w-56 overflow-y-auto">
                {items.map((i) => (
                  <div
                    key={i}
                    className="px-4 py-3 cursor-pointer border-b hover:bg-gray-50"
                  >
                    {i}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* OFFERS BUTTON */}
      <button className="bg-white text-gray-800 px-6 py-3 font-semibold flex items-center gap-2 hover:bg-gray-50 border-l">
        <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 9a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
        <span>OFFERS</span>
      </button>
    </div>
  );
}

export default Dropdown;
