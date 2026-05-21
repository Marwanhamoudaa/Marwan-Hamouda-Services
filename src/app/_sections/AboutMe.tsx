import React from "react";

export default function AboutMe() {
  interface AboutMeData {
    age: number;

    college: string;

    experience: string;
  }

  const aboutMeData: AboutMeData = {
    age: 21,

    college:
      "Computer and Control Engineering Student",

    experience: `
      Frontend Developer specialized in building
      modern, responsive and user-focused web applications
      using React and Next.js.

      I focus on creating fast, clean and scalable interfaces
      that help businesses present their services professionally
      and improve user experience across all devices.

      Experienced with dashboards, landing pages, portfolio
      websites and API integration with strong attention
      to performance, responsiveness and smooth UI interactions.
    `,
  };

  return (
    <section>
      <h2>About Me</h2>

      <div>
        <h3>Age</h3>
        <p>{aboutMeData.age}</p>
      </div>

      <div>
        <h3>College</h3>
        <p>{aboutMeData.college}</p>
      </div>

      <div>
        <h3>Experience</h3>
        <p>{aboutMeData.experience}</p>
      </div>
    </section>
  );
}