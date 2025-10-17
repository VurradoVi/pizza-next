import React from "react";
const categories = [
  "Все",
  "Мясные",
  "Острые",
  "Сладкие",
  "Вегетарианские",
  "С курочкой",
];
const activeIndex = 0

const Categories: React.FC = () => {
  return (
    <div className="inline-flex gap-2 bg-gray-50 p-1 rounded-2xl">
      {categories.map((cat, index) => (
        <a key={index} className={`flex items-center font-bold h-11 rounded-2xl px-5 ${activeIndex === index ? 'bg-white shadow-md shadow-gray-200 text-primary' : ''}`}>
          <button>{cat}</button>
        </a>
      ))}
    </div>
  );
};

export default Categories;
