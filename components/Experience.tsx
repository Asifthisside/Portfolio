import Image from "next/image";
import React from "react";

const Experience: React.FC<{}> = () => {
  return (
    <section id="experience">
      <h2 className="text-white font-semibold text-center text-6xl   pt-[35px]">
        EXPERIENCE
      </h2>
      <p className=" tracking-[0.5em] text-center text-transparent font-light pb-5  bg-clip-text bg-gradient-to-r from-purple-700 to-orange-500  text-1xl ">
        EXPLORE NOW
      </p>
      <div className=" container mx-auto 2xl ">
        <div className="md:flex md:flex-row md:justify-between pt-5">
          <div className="flex items-center gap-3">
            <Image
              src={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAyVBMVEVHcExyi95fe90HQspUct2Uqd9phN2Mod6Dmt98lN6rvd9EZtsiWc+9zOCcsN8AFcG0xOGjtd50gM41YdIsXNEACqWUveBEaddwndtgf9h3kN46o+SLtuAqXtQgm+OLo9iKqtpcteWCo9lHn+BJo+FZc9LM2uG22eTB2uJ01u2n2Oaa2OiO1+rF0+GD1utX1PJn1e9hftyw1+U7u+wUEbQNYdNzxOdCz/Ab1vAUmOMVsOuUzORZu+cmPsU+ld1KhtkZvvAZf9xwqt0F6aaBAAAAJnRSTlMA9fI49Pjz+fn2/ftL/vsf/f39fV4L/s7+2/XP+vbn1cT2raay/n7hA/8AAAFeSURBVCiRrZLXcoJQFEVVysVLL2KdSacpvWMl//9ROQhYYvKQmZzXNXufdctg8C8zEcXJz4R4e8m87Xb1SjyGln5ge5u1Y1ruk3jPuNi/QMOVuTuW58B6yEuCdmVi7MdxG4xMw+WxjK7NS9/3y8redK0SFqj5xRP2BUFcBU2waZUFxPRr3wPYdzzsTvk5CK0UYqYd3NngkqXp4VRYxq4obIFixmGnk3keuHzODnVl62WR6xQaD8NWifA2oLLW92ldl9HslEFwQYftUgLI2nGiCB9dgxeqVRPsobh1AJngIiuudCzBZkGPyO6KdRPGsgxjP07SdAalQ3rEdrbPVkMMFyfKR4jAFBjZH4VriMvzSqJgOP6ZsZfbpYBIkpTsFapjZN8KvljCGKMENS4tu3k0VZYFQUEQ65h6+6AqhFr0yKCZZmAbxMCF5QbfR5uHMCQ7VR9QMxNC04hf/uYf5wvsxzAW1QQ8KgAAAABJRU5ErkJggg=="}
              height={30}
              width={30}
              alt={"Asif Siddiqui - UX Experience"}
            />
            <p className="text-gray-300 ">
              <span className="font-semibold">Pizeonfly /</span> Software Engineer
            </p>
          </div>
          <p className="text-gray-300 md:pt-0 pt-3">
            July 2025- Present, India
          </p>
        </div>

        <p className="text-gray-300 pt-5">
          Currently, I am working on Allmytab Web Development, Allmytab is a Cloud
          based  Browser Software  by Pizeonfly. Allmytab is
          currently used in over 160 countries world wide by thousands of
          organizations to manage Developer, As a React.js developer with 1 year of
          experience, I have a strong foundation in creating dynamic and
          responsive mobile and web applications.
          <br />
          <br />
          My experience with React.js has allowed me to develop
          cross-platform mobile applications that run seamlessly on both iOS and
          Android platforms. Additionally, my proficiency in React.js has
          equipped me with the skills to create fast, scalable, and dynamic web
          pages with excellent user experiences. I have a deep understanding of
          component-based architecture and state management, and I am
          well-versed in the latest web development trends and technologies.
        </p>
        <div className="flex-col flex sm:flex-row ">
          <div className="bg-transparent  mt-5 mr-2 cursor-pointer  rounded-3xl  text-white py-2 px-5  border border-[#2E2E2E] w-max">
            React.js
          </div>
          <div className="bg-transparent  mt-5  mr-2 cursor-pointer  rounded-3xl  text-white py-2 px-5  border border-[#2E2E2E] w-max">
            Firebase
          </div>
          <div className="bg-transparent  mt-5  mr-2 cursor-pointer  rounded-3xl  text-white py-2 px-5  border border-[#2E2E2E] w-max">
            JavaScript
          </div>
          <div className="bg-transparent  mt-5 cursor-pointer  rounded-3xl  text-white py-2 px-5  border border-[#2E2E2E] w-max">
            Typescript
          </div>
          <div className="bg-transparent  mt-5 cursor-pointer  rounded-3xl  text-white py-2 px-5  border border-[#2E2E2E] w-max">
            RESTApi
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
