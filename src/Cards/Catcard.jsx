import React from "react";
import data from "../../posts.json";
const { posts, categories, siteInfo } = data;
export default function Catcard() {

  const allCategories = categories.map((cat) => (
        <div key={cat.id} className="col-md-3">
      <div className="card overflow-hidden  border-1 border border-orange bg-lightorange">
        <div className="card-body bg-dark text-white ">
            <div className="square text-lightorange">
                <i className={cat.name == "اضاءة" ? "fa-solid fa-sun" :cat.name == "بورتريه" ? "fa-solid fa-user" : cat.name == "مناظر طبيعية" ? "fa-solid fa-mountain-sun" : cat.name == "تقنيات" ? "fa-solid fa-sliders" : cat.name == "معدات" ? "fa-solid fa-sun" : "fa-solid fa-gear" }></i>
            </div>
          <h5 className="card-title">{cat.name}</h5>
          <p className="card-text">{cat.count} مفالة</p>
            <i className="rounded-circle fs-3 position-absolute start-0 top-50 ms-3 text-lightorange bg-dark fa-solid fa-arrow-left"></i>
        </div>
            </div>
      </div>
  ));

  return <div className="row g-3 mt-3">


    {allCategories}
    </div>
    

}

export function NormalCategory({setSelectedCategory,selectedCategory}) {

console.log(categories);
console.log(selectedCategory);
console.log(setSelectedCategory);

return <>
{categories.map((cat) => (  
      <button 
        key={cat.name} 
        onClick={() => setSelectedCategory(cat.name)} 
        className={`p-2 text-secondary bg-dark text-center border-1 border border-orange rounded-2 ${selectedCategory === cat.name ? 'bg-lightorange text-dark' : ''}`}
      >
        {cat.name}
      </button>
    ))}

</>
}

