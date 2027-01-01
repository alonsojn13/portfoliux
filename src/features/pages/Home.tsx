import Technology from "@/components/own/Technology.tsx";
import { useEffect } from "react";
function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      },
    );

    const elements = document.querySelectorAll(".reveal-blur");

    elements.forEach((element) => {
      observer.observe(element);
    });

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section className="">
        <header className="mb-20"></header>

        {/* HERO */}
        <div className="flex flex-col justify-center items-center mb-20 reveal-blur">
          <p className="gradient font-semibold text-5xl text-center tracking-tighter mb-4 lg:text-6xl">
            Websites that <br />
            look beyond <br />
            the ordinary and <br />
            turn visitors <br /> into customers
          </p>
          <span className="flex gap-2 items-center mb-3">
            <img src="/icons/spain.svg" className="h-5" alt="" />
            Alonso Nuñez · Alicante, Spain{" "}
            <img src="/icons/location.svg" className="h-4" alt="" />
          </span>
          <p className="text-sm text-black/80 border-t border-black/40 pt-3 px-6">Backend, Frontend, DevOps</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* PROJECTS */}
          <section className="border m-2 mb-30">
            <div className="overflow-hidden">
              <img
                src="/icons/mockup.png"
                alt=""
                className="h-130 object-cover transition-transform duration-500 ease-out hover:scale-120"
              />
            </div>
            <article className="p-8 bg-foreground text-background">
              <header className="flex flex-col mb-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-3xl font-bold ">
                    <a
                      href="https://svetlane.vercel.app/"
                      className="flex gap-2 items-center"
                    >
                      Svetlane{" "}
                      <img
                        src="/icons/arrow-link.svg"
                        alt=""
                        className="h-6 invert "
                      />
                    </a>{" "}
                  </h1>
                  <span className="text-sm border py-1 px-2 m-1 bg-secondary ">
                    Web App
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    className="text-blue-400 underline "
                    href="https://svetlane.vercel.app/"
                  >
                    svetlane.vercel.app{" "}
                  </a>
                </div>
              </header>

              <p className="text-sm mb-2 text-primary font-light">
                2026 · Language Learning App
              </p>
              <p className="mb-8 font-light">
                App to people who wants really be confident at speaking, with a
                lists of things learned and conversation with people an AI
                profiles. <br />
              </p>

              <section className="flex justify-between">
                <div className="flex gap-3">
                  <img src="/icons/react.svg" alt="" className="h-8 w-8" />

                  <img src="/icons/springboot.svg" alt="" className="h-8 w-8" />

                  <img src="/icons/docker.png" alt="" className="h-8 w-8" />
                  <img src="/icons/mysql.png" alt="" className="h-8 w-8" />
                  <img
                    src="/icons/tailwindcss.png"
                    alt=""
                    className="h-8 w-8 object-contain"
                  />
                </div>

                <a
                  href="https://github.com/alonsojn13/svetlane"
                  className="flex gap-2 items-center"
                >
                  <span className="text-green-600 text-2xl">•</span>
                  <img
                    src="/icons/github.svg"
                    alt=""
                    className="h-8 w-8 invert"
                  />
                </a>
              </section>
            </article>
          </section>

          {/* ABOUT */}
          <section className="flex flex-col gap-10 m-4 text-end tracking-tight font-bold text-2xl reveal-blur">
            <p className="">
              With over 1 year of experience developing Full-Stack applications,
              applying UX{" "}
              <span className="text-primary">
                {" "}
                best practices, integrating REST APIs and AI models as APIs.
              </span>
            </p>

            <p className="">
              Trying to captivize the user with modern and cutting-edge designs.
              <span className="text-primary">
                Feature-based architecture. Unit tests. Automatize Continuous
                Deployment.
              </span>
            </p>

            <p className="flex flex-col items-end">
              <div className="flex gap-4 items-center">
                <img src="/icons/claude_logo.png" alt="" className="h-7" />
                <img src="/icons/codex.png" alt="" className="h-12" />
              </div>
              <span className="text-xl font-light">
                I use Codex and Claude Code <br /> to detect vulnerabilities, QA
                and ensure <br /> infraestructure quality.
              </span>
            </p>
          </section>

          {/* SKILLS */}
          <div className="mb-30 reveal-blur">
            <section className="flex flex-col gap-8 m-4 mb-20">
              <h1 className="text-center text-4xl font-semibold tracking-tighter mb-10 flex gap-3 items-center justify-center">
                <img src="/icons/web.svg" alt="" className="h-8" /> Web
                Development
              </h1>

              <div className="">
                <header className="flex items-center gap-2 mb-4">
                  <h1 className="text-md bg-foreground text-background p-2">
                    Frontend
                  </h1>
                  <p className=" text-sm border p-2 ">UX/UI</p>
                  <span className="border-t flex-1"></span>
                </header>

                <div className="flex items-start gap-5">
                  <Technology
                    img="html.png"
                    text="HTML"
                    info="Semantic"
                  ></Technology>
                  <Technology
                    img="js.png"
                    text="Javascript"
                    info="Async/Await"
                  ></Technology>
                  <Technology
                    img="ts.svg"
                    text="Typescript"
                    info=""
                  ></Technology>
                  <Technology
                    img="react.svg"
                    text="React"
                    info="Zod"
                  ></Technology>
                  <Technology
                    img="tailwindcss.png"
                    text="TailwindCSS"
                    info="Utilities Classes"
                  ></Technology>
                </div>
              </div>

              <div className="">
                <header className="flex items-center gap-2 mb-4">
                  <h1 className="text-md bg-foreground text-background p-2">
                    Backend
                  </h1>
                  <p className=" text-sm border p-2 ">MVC</p>
                  <span className="border-t flex-1"></span>
                </header>

                <div className="flex items-start gap-5">
                  <Technology
                    img="java.svg"
                    text="Java"
                    info="OPP"
                  ></Technology>
                  <Technology
                    img="mysql.png"
                    text="MySQL"
                    info="Migrations"
                  ></Technology>
                  <Technology
                    img="springboot.svg"
                    text="Spring Boot"
                    info="Security - JWT"
                  ></Technology>
                  <Technology img="junit.svg" text="JUnit5"></Technology>
                </div>
              </div>

              <div className="">
                <header className="flex items-center gap-2 mb-4">
                  <h1 className="text-md bg-foreground text-background p-2">
                    Tools
                  </h1>
                  <p className=" text-sm border p-2 ">Collaboration</p>
                  <span className="border-t flex-1"></span>
                </header>

                <div className="flex items-start gap-5">
                  <Technology
                    img="wordpress.svg"
                    text="Wordpress"
                    info="WooCommerce"
                  ></Technology>
                  <Technology img="slack.svg" text="Slack"></Technology>
                  <Technology
                    img="shadcn.png"
                    text="Shadcn"
                    info="UI/UX "
                  ></Technology>
                </div>
              </div>
            </section>
          </div>

          {/* LANGUAGES */}
          <section className="tracking-tighter mb-30 reveal-blur flex flex-col">
            <h1 className="text-center text-4xl font-semibold tracking-tighter mb-20 flex gap-3 items-center justify-center">
              <img src="/icons/languages.svg" alt="" className="h-8" />{" "}
              Languages
            </h1>

            <article className="border-r-1 px-4 mx-2 mb-10">
              <header className="mb-2">
                <h1 className="bg-foreground text-background p-3 py-4 text-3xl font-bold flex justify-end gap-2 items-center mb-1 relative isolate">
                  <img
                    src="/img/england.webp"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover object-top -z-10 opacity-50"
                  />
                  English{" "}
                  <img src="/icons/usa_flag.svg" alt="" className="h-6" />
                </h1>

                <div className="flex justify-end items-center gap-1 ">
                  <h2 className="bg-foreground text-background p-3 text-md inline">
                    Level
                  </h2>
                  <p className=" text-sm border p-2 text-xl ">
                    <b>B2</b>
                  </p>
                </div>
              </header>
              <h3 className="mb-3 border-b-1 pb-2 flex items-center justify-end gap-1"></h3>

              <div className="flex justify-end items-end">
                <a
                  href="/utils/Alonso Nuñez, English CV.pdf"
                  className="flex gap-2 bg-black/20 py-2 px-4 border"
                >
                  View English CV
                  <img
                    src="/icons/arrow-link.svg"
                    alt=""
                    className="h-5"
                  />{" "}
                </a>{" "}
              </div>
            </article>

            <article className="border-r-1 px-4 mx-2">
              <header className="mb-2">
                <h1 className="bg-foreground text-background p-3 py-4 text-3xl font-bold flex justify-end gap-2 items-center mb-1 relative isolate">
                  <img
                    src="/img/barcelona.webp"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover object-center -z-10 opacity-40"
                  />
                  Español <img src="/icons/spain.svg" alt="" className="h-6" />
                </h1>

                <div className="flex justify-end items-center gap-1 ">
                  <h2 className="bg-foreground text-background p-3 text-md inline">
                    Nivel
                  </h2>
                  <p className=" text-xl border p-2">Nativo</p>
                </div>
              </header>
              <h3 className="mb-3 border-b-1 pb-2 flex items-center justify-end gap-2"></h3>

              <div className="flex justify-end items-end">
                <a
                  href="/utils/Alonso Nuñez, Español CV.pdf"
                  className="flex gap-2 bg-black/20 py-2 px-4 border"
                >
                  Ver CV Español
                  <img
                    src="/icons/arrow-link.svg"
                    alt=""
                    className="h-5"
                  />{" "}
                </a>{" "}
              </div>
            </article>
          </section>

          {/* CERTIFICATIONS */}
          <section className="tracking-tighter mb-30 m-4 reveal-blur">
            <h1 className="text-center text-4xl font-semibold tracking-tighter mb-10 flex gap-3 items-center justify-center">
              <img src="/icons/certifications.svg" alt="" className="h-8" />{" "}
              Certifications
            </h1>

            <section className="flex flex-col gap-15">
              <article className="border-l-1 px-4 pb-8">
                <header className="mb-2">
                  <h1 className="bg-foreground text-background p-3 text-2xl font-bold flex gap-2 items-center mb-1">
                    Web Application Development{" "}
                    <img src="/icons/spain.svg" alt="" className="h-6" />
                  </h1>

                  <div className="flex items-center gap-2 ">
                    <h2 className="bg-foreground text-background p-2 text-md inline">
                      Higher Vocational Training
                    </h2>
                    <p className=" text-sm border p-2">EFQ Level 5</p>
                  </div>
                </header>
                <h3 className="mb-3 border-b-1 py-1 flex items-center gap-2">
                  <img src="/icons/location.svg" className="h-4" alt="" /> CIPFP
                  Batoi, Alicante • 2025 - 2027
                </h3>

                <p className="bg-black/20 p-2">
                  Technologies learned: HTML - CSS - Javascript - MySQL - Docker
                  - Git - Java - Spring Boot. Programming Logic, Responsive
                  Design and Apps Deployment.
                </p>
              </article>
            </section>
          </section>

          {/* DevOps */}
          <div className="mb-30 reveal-blur">
            <section className="flex flex-col gap-8 m-4 mb-20">
              <h1 className="text-center text-4xl font-semibold tracking-tighter mb-10 flex gap-3 items-center justify-center">
                <img src="/icons/cloud.svg" alt="" className="h-8" /> DevOps
              </h1>

              {/* 
              <div className="">
                <header className="flex items-center gap-4 mb-4">
                  <span className="border-t flex-1"></span>
                  <h1 className="text-md bg-foreground text-background p-2">
                    AI Integration
                  </h1>
                </header>

                <div className="flex justify-end items-start gap-5">
                  <Technology
                    img="python.webp"
                    text="Python"
                    info=""
                  ></Technology>
                  <Technology
                    img="fastapi.webp"
                    text="FastApi"
                    info=""
                  ></Technology>
                </div>
              </div>
 */}

              <div className="">
                <header className="flex items-center gap-4 mb-4">
                  <span className="border-t flex-1"></span>
                  <p className=" text-sm border p-2 ">Observability</p>
                  <h1 className="text-md bg-foreground text-background p-2">
                    DevOps
                  </h1>
                </header>

                <div className="flex justify-end items-start gap-5">
                  <Technology img="aws.webp" text="AWS" info="."></Technology>
                  <Technology
                    img="prometheus.svg"
                    text="Prometheus"
                    info="."
                  ></Technology>
                  <Technology
                    img="grafana.svg"
                    text="Grafana"
                    info="."
                  ></Technology>
                  <Technology
                    img="docker.png"
                    text="Docker"
                    info="."
                  ></Technology>
                  <Technology img="git.png" text="Git"></Technology>
                </div>
              </div>
            </section>
          </div>

          {/* CONTACT */}
          <section className="flex flex-col justify-center gap-2 tracking-tighter mb-30 mx-10 mr-25 reveal-blur">
            <article className="border-l-1 px-2">
              <a
                href="https://github.com/alonsojn13"
                className="flex items-center justify-between py-4 px-6 border"
              >
                <section className="flex items-center gap-4">
                  <img src="/icons/github.svg" alt="" className="h-10 w-10" />
                  <span>Github</span>
                </section>
                <span>
                  <img
                    src="/icons/arrow-link.svg"
                    alt=""
                    className="h-5"
                  />{" "}
                </span>
              </a>
            </article>

            <article className="border-l-1 px-2">
              <a
                href="https://www.linkedin.com/in/alonso-nunez13/"
                className="flex items-center justify-between py-4 px-6 border"
              >
                <section className="flex items-center gap-4">
                  <img src="/icons/linkedin.svg" alt="" className="h-10 w-10" />
                  <span>LinkedIn</span>
                </section>
                <span>
                  <img
                    src="/icons/arrow-link.svg"
                    alt=""
                    className="h-5"
                  />{" "}
                </span>
              </a>
            </article>

            <article className="border-l-1 px-2">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=alonsojn@proton.me"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 px-6 border"
              >
                <section className="flex items-center gap-4">
                  <img src="/icons/email.svg" alt="" className="h-10 w-10" />
                  <section className="flex flex-col">
                    <span className="text-black/60">Send Email</span>
                    <span>alonsojn@proton.me</span>
                  </section>
                </section>
                <span>
                  <img
                    src="/icons/arrow-link.svg"
                    alt=""
                    className="h-5"
                  />{" "}
                </span>
              </a>
            </article>
          </section>

          {/* EXPERIENCE */}
          <section className="tracking-tighter mb-30 m-4 reveal-blur">
            <h1 className="text-center text-4xl font-semibold tracking-tighter mb-10 flex gap-3 items-center justify-center">
              <img src="/icons/work.svg" alt="" className="h-8" /> Experience
            </h1>

            <section className="flex flex-col gap-15 text-end">
              <article className="border-r-1 px-4">
                <header className="mb-2">
                  <h1 className="bg-foreground text-background p-3 text-3xl font-bold flex justify-end gap-2 items-center mb-1">
                    Kebes <img src="/icons/spain.svg" alt="" className="h-6" />
                  </h1>

                  <div className="flex justify-end items-center gap-2 ">
                    <h2 className="bg-foreground text-background p-2 text-md inline">
                      Frontend Developer
                    </h2>
                    <p className=" text-sm border p-2">Internships</p>
                  </div>
                </header>
                <h3 className="mb-3 border-b-1 pb-2 flex items-center justify-end gap-2">
                  2026 (1 Month) • Alicante{" "}
                  <img src="/icons/location.svg" className="h-4" alt="" />
                </h3>

                <p className="bg-black/20 p-2">
                  Designing and deploying Wordpress web pages on cPanel and
                  using Astra Pro plugin.
                </p>
              </article>
            </section>
          </section>
        </div>

        {/* FOOTER */}
        <footer className="flex flex-col justify-center items-center mt-30 mb-10 reveal-blur">
          <h1 className="gradient text-4xl font-semibold tracking-tighter mb-1">
            Let's build that idea.
          </h1>
        </footer>
      </section>
    </>
  );
}

export default Home;
