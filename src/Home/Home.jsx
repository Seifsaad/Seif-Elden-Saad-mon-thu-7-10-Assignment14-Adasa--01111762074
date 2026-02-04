import React from "react";
import "./Home.css";
import Card from "../Cards/Card";
import Allposts from "../AllPosts/Allposts";
import Catcard from "../Cards/Catcard";

export default function Home() {
  return (
    <div>
      <div className="container-fluid bg-dark w-100">
        <div className="row flex-column text-center py-5 gap-4">
          <p className="text-white py-2 text-white bg-lightorange  border-1 border border-orange  w-25 rounded-pill mx-auto">
            مرحبا بك في عدسة
          </p>
          <h1 className="text-white fs-60 ">
            اكتشف <span className="text-lightorange">فن </span>
            <br />
            التصوير الفوتوغرافي{" "}
          </h1>
          <h4 className="text-secondary">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </h4>
          <div className="d-flex gap-4 justify-content-center my-4">
            <button className="btn text-white rounded-5 d-flex justify-content-center align-items-center gap-2 p-3">
              <p className="mb-0">استكشف المقالات</p>
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <button className="btn text-white rounded-5 py-3 px-5">
              ابدا القراءة
            </button>
          </div>
          <div className="d-flex  justify-content-center align-items-center gap-4">
            <div className=" text-lightorange d-flex justify-content-center align-items-center square-1 flex-column">
              <i className="fa-solid fa-newspaper"></i>
              <h3 className="mb-0">+50</h3>
              <p className="mb-0">مقالة</p>
            </div>
            <div className=" text-lightorange d-flex justify-content-center align-items-center square-1 flex-column">
              <i className="fa-solid fa-users"></i>
              <h3 className="mb-0">+50</h3>
              <p className="mb-0">قارئ</p>
            </div>
            <div className=" text-lightorange d-flex justify-content-center align-items-center square-1 flex-column">
              <i className="fa-solid fa-folder"></i>
              <h3 className="mb-0">+50</h3>
              <p className="mb-0">تصنيفات</p>
            </div>
            <div className=" text-lightorange d-flex justify-content-center align-items-center square-1 flex-column">
              <i className="fa-solid fa-pen"></i>
              <h3 className="mb-0">+50</h3>
              <p className="mb-0">كاتب</p>
            </div>
          </div>
        </div>
      </div>
      <div className=" section2">
        <div className="container py-5 g-2">
          <div className="row">
            <div className="my-3">
              <p className="text-white py-2 px-4 text-white bg-lightorange  border-1 border border-orange  w-25 rounded-pill ">
                مميز
              </p>
              <h1 className="text-white fs-60 ">مقالات مختارة</h1>
              <div className="d-flex justify-content-between align-items-center my-4">
                <h5 className="text-secondary">محتوى منتقى لبدء رحلة تعلمك</h5>
                <button className="btn text-white rounded-5">عرض الكل</button>
              </div>
              <Allposts />
            </div>
          </div>
        </div>
        <div></div>
      </div>
              <div className="section3 py-5 ">
          <div className="container">
              <p className="py-2 px-4bg-lightorange mx-auto text-lightorange text-center border-1 border border-orange  w-25 rounded-pill ">
                التصنيفات
              </p>
              <h1 className="text-white fs-60 text-center py-3">استكشف حسب الموضوع</h1>
              <h5 className="text-secondary text-center">اعثر على محتوى مصمم حسب اهتماماتك</h5>
          <Catcard/>
          </div>
        </div>
    </div>
  );
}
