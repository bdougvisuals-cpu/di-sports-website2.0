import React from "react";

const categories = ["All", "NFL", "NBA", "College Basketball", "College Football", "MLB", "Soccer"];

export default function CategoryTabs({ activeCategory, onCategoryChange }) {
  return (
    <div className="w-full overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
      <div className="flex gap-2 pb-2 min-w-max md:min-w-0 md:flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              activeCategory === category
                ? 'shadow-md'
                : 'border'
            }`}
            style={activeCategory === category ? {
              backgroundColor: '#b4d6e0',
              color: '#0f1f40'
            } : {
              backgroundColor: '#2a2a2a',
              color: '#b4d6e0',
              borderColor: '#3a3a3a'
            }}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}