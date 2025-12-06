import React from "react";

function CourseCard() {
  const title = "React Course";
  const subtitle =
    "Some quick example text to build on the card title and make up the bulk of the card’s content.";
  const price = "168.99$";
  const courseImg =
    "https://bs-uploads.toptal.io/blackfish-uploads/components/blog_post_page/5992673/cover_image/retina_1708x683/1005_Design-Patterns-in-React_Cover-44247834a5b31e8d08e5bbbdac4a6750.png";

  return (
    <div className="row">
      <div className="col-3">
        <div className="card">
          <img
            src={courseImg}
            className="card-img-top img-fluid"
            alt="Course Cover"
          />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{subtitle}</p>
            <div className="d-flex justify-content-between align-items-center">
              <h5>{price}</h5>
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
