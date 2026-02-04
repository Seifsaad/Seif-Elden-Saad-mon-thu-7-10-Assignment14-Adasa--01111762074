import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="footer bg-dark-90 border-top border-secondary text-white p-4">
      <div className="container">
        <div className="row">
          <div className="col-md-3">
            <div className="d-flex flex-column">
              <div className="d-flex gap-2">
                <div className="square">ع</div>
                <h3>عدسة</h3>
              </div>
              <p>
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
                المحترفين ونصائح عملية لتطوير مهاراتكم.
              </p>
              <div className="d-flex gap-2">
                <i className="fa-brands fa-facebook-f"></i>
                <i className="fa-brands fa-instagram"></i>
                <i className="fa-brands fa-twitter"></i>
                <i className="fa-brands fa-youtube"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="d-flex gap-2 ">
              <div className="line my-auto"></div>
              <h5>استكشف</h5>
            </div>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <Link className="text-white text-decoration-none"  to='/home'>الرئيسية</Link>
              <Link className="text-white text-decoration-none"  to='/community'>المدونة</Link>
              <Link className="text-white text-decoration-none"  to='/about'>من نحن</Link>
            </ul>
          </div>
          <div className="col-md-3">
                        <div className="d-flex gap-2 ">
              <div className="line my-auto"></div>
              <h5>التصفيات</h5>
            </div>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li> اضاءة</li>
              <li>بورتريه</li>
              <li>مناظر طبيعية</li>
              <li>تقنيات</li>
            </ul>
          </div>
          <div className="col-md-3">
                        <div className="d-flex gap-2 ">
              <div className="line my-auto"></div>
              <h5>ابقى على اطلاع</h5>
            </div>
            <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
              <input
                type="text"
                className="form-control bg-secondary rounded-5"
                placeholder="البريد الالكتروني"
                aria-label="Recipient's username"
                aria-describedby="basic-addon2"
              />
              <button className="btn rounded-pill w-100 mt-2" type="button ">
                اشترك
              </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}
