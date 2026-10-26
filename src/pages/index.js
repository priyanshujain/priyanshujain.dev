import React from "react";
import Layout from "../components/layout/index";
import SEO from "../components/seo";
import { SectionBox } from "../components/home";
import { StaticImage } from "gatsby-plugin-image";

const Index = (props) => {
  return (
    <Layout headerClass="">
      <SEO title="About Priyanshu Jain" />
      <div class="main-content">
        <SectionBox
          heading="Priyanshu Jain"
          headingClass="ma0 pa0 f2 f-headline-ns sig-blue fw-600 tc thead w-100"
          bodyClass="col-12 mw-100 w-100 center"
          className="pt16"
          sideClass={`col-12 col-6-l mt6 mt0-l o2 o2-l col-7-l justify-self-center justify-self-end-r`}
        />
        <div className="pt0 pb5 pt10-ns">
          <div className="mw-l center">
            <div className="ma0 pa0 pl5 pr5 mt4">
              <span
                className="f3 sig-grey"
                style={{
                  fontStyle: "italic",
                }}
              >
                Programmer/ Athlete / Effective Altruist
              </span>
              <br />
              <p className="f4 f3-ns sig-grey">
              I am pjay, a software developer working on software correctness. I
              sometimes{" "}
              <a href="/writings">write</a> about software, philosophy, and
              sports.
              <br />I welcome emails at{" "}
              <a href="mailto:p@pjay.in">p@pjay.in</a>. You
              can also find me on{" "}
              <a href="https://x.com/pjay_in" target="_blank">
                X
              </a>
              ,
              <a
                href="https://www.linkedin.com/in/ipriyanshujain/"
                target="_blank"
              >
                {" "}
                LinkedIn
              </a>{" "}
              and
              <a href="https://github.com/priyanshujain" target="_blank">
                {" "}
                Github
              </a>
              .
              </p>
              <h4 className="f3 sig-blue">Programmer</h4>
              <p className="f4 f3-ns sig-grey">
              I am currently working on using AI to adopt formal verification
              in software. I built{" "}
              <a href="https://sanderling.dev" target="_blank">
                Sanderling
              </a>
              , a property-based testing framework, and recently spoke about
              property testing at{" "}
              <a
                href="https://fossunited.org/c/indiafoss/2026/cfp/84efmkj2n3"
                target="_blank"
              >
                IndiaFOSS
              </a>
              .
              <br />
              <br />
              In AI research, I studied{" "}
              <a href="/writings/cheating-behaviors-in-agents-on-impossible-tasks">
                cheating behaviors in agents on impossible tasks
              </a>{" "}
              and currently work on{" "}
              <a href="https://github.com/priyanshujain/neural-interp" target="_blank">
                neural network interpretability
              </a>
              .
              <br />
              <br />
              Earlier I did research on matching algorithms and wrote two papers
              on their applications in healthcare (organ exchanges). I
              co-founded Spotlight, a fintech startup, where we reverse
              engineered the spread banks charge on FX transactions and built a
              proprietary algorithm for it. I have built products across
              financial software, payments and cloud infrastructure, and I also
              help{" "}
              <a href="https://okcredit.in" target="_blank">
                OkCredit
              </a>{" "}
              with backend platform and cloud infrastructure work.
              </p>
              <h4 className="f3 sig-blue">Athlete</h4>
              <p className="f4 f3-ns sig-grey">
              I'm a sports enthusiast and have experience of running many
              marathons and triathlons(🏊🚴🏃). I did an Ironman 70.3 in 2022.
              This started as a channel to get out of the house and get some
              exercise during covid, but it has since become a serious hobby.
              Last few years, I have been training for running and triathlons. I
              have been part of running groups and have participated in more
              than 40 sporting events.
              <br />
              {
                <StaticImage
                  src="https://pub-542530527f654674852705ad26a74a46.r2.dev/medals.jpeg"
                  style={{
                    maxWidth: "360px",
                    margin: "20px auto",
                    borderRadius: "8px",
                  }}
                  alt=""
                />
              }
              <br />
              This has been a great way to meet new people, stay fit, and push
              myself to new limits. This year I started training for mountains
              and have been doing some high altitude treks in Himalayas. I
              enrolled in a mountaineering course at HMI Darjeeling (starting
              Dec 2024) and have been training for it for the last few months.
              <br />
              </p>
              <h4 className="f3 sig-blue">Effective Altruist</h4>
              <p className="f4 f3-ns sig-grey">
              Beyond my work in tech, I am committed to giving back. I am a big
              believer of effective altruism—using evidence and reason to figure
              out how to benefit others the most and taking action on that
              basis. I allocate a portion of my income (5-10%) for various
              causes. My main focus is on sports and education. I have been
              supporting a few national athletes and students in their journey.
              <br />
              <br />
              Fun fact: I always donate my old laptops to underprivileged
              students. I believe that technology can be a great equalizer.
              <br />
              <br />
              Apart from this I founded PlayTogether, a platform dedicated to
              supporting underprivileged athletes by connecting them with
              resources and opportunities. It's my way of merging my passion for
              sports with a mission to level the playing field.
              </p>
              <h4 className="f3 sig-blue">Pictures</h4>
              {
                <StaticImage
                  src="https://pub-542530527f654674852705ad26a74a46.r2.dev/pj.jpeg"
                  style={{
                    width: "600px",
                    maxWidth: "100%",
                    margin: "20px auto",
                    borderRadius: "8px",
                  }}
                  alt=""
                />
              }
              <br />
              {
                <StaticImage
                  src="https://pub-542530527f654674852705ad26a74a46.r2.dev/ironman-pj.jpeg"
                  style={{
                    width: "600px",
                    maxWidth: "100%",
                    margin: "20px auto",
                    borderRadius: "8px",
                  }}
                  alt=""
                />
              }
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
