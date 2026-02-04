import React from "react";
import { PortfolioCard } from "../Cards/Card";
import { posts } from "../../posts.json";

export default function About() {
  return (
    <div className="about bg-black">
      <div className="container  w-100">
        <div className="row flex-column text-center py-5 gap-4">
          <p className="text-white py-2 text-white bg-lightorange  border-1 border border-orange  w-25 rounded-pill mx-auto">
            من نحن<i className="fa-solid fa-newspaper me-2"></i>
          </p>
          <h1 className="text-white fs-60 ">
            مهمتنا هي <span className="text-lightorange">الإعلام والإلهام</span>
          </h1>
          <h4 className="text-secondary w-75 mx-auto">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة
            المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </h4>
        </div>
      </div>
      <div className="about bg-black">
        <div className="container  w-100">
          <div className="row flex-column text-center py-5 gap-4">
            <p className="text-white py-2 text-white bg-lightorange  border-1 border border-orange  w-25 rounded-pill mx-auto">
              فريقنا<i className="fa-solid fa-users me-2"></i>
            </p>
            <h1 className="text-white fs-60 ">تعرف على كتابنا</h1>
            <h4 className="text-secondary w-75 mx-auto">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع
              المجتمع.
            </h4>
          </div>
        </div>
      </div>
      <div className="container py-4 ">
        <div className="row g-3">
          <PortfolioCard posts={posts} />
        </div>
      </div>
    </div>
  );
}
