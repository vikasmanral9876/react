// import React from 'react'

import Card from "./components/Card";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/960px-Google_%22G%22_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      company: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTseOigip8VbgjIR-vVHWxYyPZhEL2QLbxmP-eql1Pkew&s=10",
      company: "Microsoft",
      datePosted: "2 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6U-KSnY_r4hsTsVxDuaaM1suHkBJRHcyaf65xF5PJQ&s=10",
      company: "Amazon",
      datePosted: "1 week ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$42/hr",
      location: "Bengaluru, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdzsswQ3sUvEOkUla0zzkqRXNELkmf7TJYeynUXE_hCg&s=10",
      company: "Meta",
      datePosted: "3 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$65/hr",
      location: "Gurugram, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3rApSjDXCOAsStw4_AN64xcOJJNOKor2lTOhPxChGPA&s=10",
      company: "Apple",
      datePosted: "10 weeks ago",
      post: "iOS Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoMznz1zJ3fNTFggg26u-HrG1L7P1uQHJ4uqv7cishUA&s=10",
      company: "Netflix",
      datePosted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVhxIOBdwbEGXJ4d1Vp-TNJu_0_s7ur-TqW553Idjlxw&s=10",
      company: "Adobe",
      datePosted: "6 days ago",
      post: "UI/UX Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$40/hr",
      location: "Noida, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCADtbkmamPCvgbDp4vZ1u2oEkdeGbp8nudNKBPZ2R6g&s=10",
      company: "NVIDIA",
      datePosted: "4 weeks ago",
      post: "AI Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hr",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnIgp1fEs72LNzFwkLiLJXzbOVAo_K7qaz9t23OWdceQ&s=10",
      company: "Salesforce",
      datePosted: "3 weeks ago",
      post: "MERN Stack Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$48/hr",
      location: "Bengaluru, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLcsDoyYTHf4zUjXbJtxu3FfxZfmf9SAubm5NozTUZ0g&s=10",
      company: "Oracle",
      datePosted: "8 days ago",
      post: "Cloud Application Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$43/hr",
      location: "Mumbai, India",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Card
              date={elem.datePosted}
              tag1={elem.tag1}
              tag2={elem.tag2}
              logo={elem.brandLogo}
              company={elem.company}
              post={elem.post}
              location={elem.location}
              salary={elem.pay}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
