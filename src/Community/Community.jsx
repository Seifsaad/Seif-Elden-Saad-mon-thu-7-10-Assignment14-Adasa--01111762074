import React, { useState } from "react";
import { NormalCategory } from "../Cards/Catcard";
import Card, { Hcard } from "../Cards/Card";
import data from "../../posts.json";
import { Link } from "react-router-dom";
import './Community.css'
const { posts, categories, siteInfo } = data;

export default function Community() {
const [searchTerm, setSearchTerm] = useState('');
const [selectedCategory, setSelectedCategory] = useState('all');

const filteredCards = posts.filter(card =>{

  const matchesSearch = card.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
  card.description?.toLowerCase().includes(searchTerm.toLowerCase())
  
  const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
  
  return matchesCategory && matchesSearch
});


  return (
    <div>
      <div className="container-fluid bg-dark w-100">
        <div className="row flex-column text-center py-5 gap-4">
          <p className="text-white py-2 text-white bg-lightorange  border-1 border border-orange  w-25 rounded-pill mx-auto">
            مدونتنا <i className="fa-solid fa-newspaper"></i>
          </p>
          <h1 className="text-white fs-60 ">
            استكشف <span className="text-lightorange">مقالاتنا </span>
          </h1>
          <h4 className="text-secondary">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </h4>
        </div>
      </div>
      <div className="bg-black ">
        <div className="container py-4">
          <div className="row gap-3  align-items-center ">
            <input
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-25 bg-dark col-md-4 text-white  border border-1 border-orange py-1 rounded-3"
              placeholder="ابحث في المدونة"
              type="search"
            />
            <div className="col-md-7 justify-content-end d-flex gap-3">
              <button 
                onClick={() => setSelectedCategory('all')}
                className={`p-2 text-secondary bg-dark text-center border-1 border border-orange rounded-2 ${selectedCategory === 'all' ? 'bg-lightorange text-dark' : ''}`}
              >
                جميع المقالات
              </button>
              
              <NormalCategory setSelectedCategory={setSelectedCategory} selectedCategory={selectedCategory} />
            </div>
          </div>
        </div>
        <hr className="text-lightorange m-0" />
        <div className="container py-4 ">
          <div className="row g-3 ">
            { <Hcard posts={posts} filter={filteredCards} />}

          </div>
        </div>
        

      </div>
    </div>
  );
}
