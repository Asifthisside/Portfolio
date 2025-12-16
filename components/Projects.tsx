import Image from "next/image";
import Link from "next/link";
import React from "react";

const Projects: React.FC<{}> = () => {
  return (
    <section id="projects">
      <h2 className="text-white font-semibold text-center text-6xl pt-[35px]">
        PROJECTS
      </h2>
      <p className=" tracking-[0.5em] text-center text-transparent font-light pb-5  bg-clip-text bg-gradient-to-r from-purple-700 to-orange-500  text-1xl ">
        EXPLORE NOW
      </p>
      <div className=" container mx-auto 2xl  ">
        <div className="flex-col flex md:flex-row  mt-7">
          <Link
            href="https://consultingpage.vercel.app/"
            rel="noopener noreferrer"
            target="_blank"
            className="z-[1]"
          >
            <div className="flex-row flex mb-5">
              <Image
                src="/consult.jpeg"
                height={100}
                width={100}
                alt="Asif Siddiqui - UX Design Project"
              />
              <div className="p-3">
                <p className="text-white font-semibold text-xl">Consulting website</p>
                <p className="text-gray-500 text-[10px]">
                  Designed a modern UI website comprising more than 50 screens,
                  along with the integration of a blog using React.js.
                </p>
              </div>
            </div>
          </Link>
          <Link
            href="https://warm-tanuki-5fed72.netlify.app/"
            rel="noopener noreferrer"
            target="_blank"
            className="z-[1]"
          >
            <div className="flex-row flex mb-5">
              <Image
                src="/food web.jpg"
                height={100}
                width={100}
                alt="Asif Siddiqui - UX Design Project"
              />
              <div className="p-3">
                <p className="text-white font-semibold text-xl">Food page</p>
                <p className="text-gray-500 text-[10px]">
                  Developed a web application on Next.js that allows users to
                  apply for jobs, create job posts, and manage their company
                  profiles.
                </p>
              </div>
            </div>
          </Link>
        </div>
        <div className="flex-col flex md:flex-row ">
          <Link
            href="https://idyllic-llama-ac0d1a.netlify.app/"
            rel="noopener noreferrer"
            target="_blank"
            className="z-[1]"
          >
            <div className="flex-row flex mb-5">
              <Image
                src="/E-Learning.jpg"
                height={100}
                width={100}
                alt="Asif Siddiqui - UX Design Project"
              />
              <div className=" p-3 ">
                <p className="text-white font-semibold text-xl">
                  E-Learning website
                </p>
                <p className="text-gray-500 text-[10px]">
                  Developed the E-Learning website using React.js.
                </p>
              </div>
            </div>
          </Link>
          <Link
            href="https://www.allmytab.com/search"
            rel="noopener noreferrer"
            target="_blank"
            className="z-[1]"
          >
            <div className="flex-row flex mb-5 ml-[3.8rem]">
              <Image
                src="/Allmytab.jpg"
                height={100}
                width={100}
                alt="Asif Siddiqui - UX Design Project"
              />
              <div className="p-3 ">
                <p className="text-white font-semibold text-xl">ALLMyTab</p>
                <p className="text-gray-500 text-[10px]">
                  Designed the modern UI for a Allmytab website utilizing Gatsby.
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
