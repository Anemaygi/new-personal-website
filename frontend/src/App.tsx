import './App.css'
import { Button } from './components/buttons';
import { Container, ContainerContent, ContainerTab } from './components/container';

import experiences from "./assets/experience.json";
import news from "./assets/news.json";

function App() {
  return (
    <div className="bg-mono-100 w-screen h-screen shadow-inner flex flex-col">
      <div className="p-1 pb-0 w-full">
        <div className="w-full bg-black font-w95 pixel-font text-white p-1">
          Giane Mayumi Web Space
        </div>
      </div>

      <div className="p-2 flex flex-col w-full h-full">

        <Container className="bg-[url('/img/rain.gif')] p-4 md:p10 lg:p-36 ">

          <div className="w-full h-36 shrink-0">
            <ContainerContent className="flex justify-center items-center w-full text-white font-w95 h-full flex-col gap-4">
              <img src="\img\welcome.png" className="w-full h-full animate-[hue_5s_linear_infinite] object-contain" />

            </ContainerContent>
          </div>


          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full justify-center font-w95 ">

            <div className="flex order-1 lg:order-0 flex-col gap-4">
              <div>
                <Container className="h-10 font-w95">
                  <ContainerTab>✿ Experience summary</ContainerTab>
                  <ContainerContent>

                    {experiences.map((experience) => (

                      <div className="flex">
                        <p className="gap-2 flex grow items-center">
                          <span>
                            <img className="w-4 win95-logo" src={experience.logo} />
                          </span>
                          <span className="font-bold">{experience.company}</span>
                          <span className="italic text-gray-700">{experience.position}</span>
                        </p>
                        <p>{experience.date}</p>

                      </div>

                    ))}

                  </ContainerContent>
                </Container>
              </div>


              <div>
                <Container className="h-10">
                  <ContainerTab>♦ Skills</ContainerTab>
                </Container>
              </div>

            </div>

            <div className="order-0 lg:order-1">
              <div className="flex flex-col gap-4">
                <Container className="h-10 font-w95">
                  <ContainerTab>♥ Who am I?</ContainerTab>
                  <ContainerContent>
                    <p className="font-bold">Hi, I am Giane Mayumi! 👋</p><br />

                    <p>I am currently pursuing a Master’s degree in Computer Science at McGill University 🇨🇦, where I am part of the McGill Software Technology Lab, under the supervision of Professors Jin Guo and Martin Robillard.</p><br />

                    <p>I hold a Bachelor’s degree in Information Systems from the University of São Paulo 🇧🇷 and a Web Computing Technician diploma from the Federal Institute of São Paulo 🇧🇷.</p>

                  </ContainerContent>
                </Container>

                <Container className="h-10 font-w95">
                  <ContainerTab>❥ Contact</ContainerTab>
                  
                  <ContainerContent className="flex flex-col gap-3">
                        Get in contact! You can find me on LinkedIn or Github, but I usually check my email first.
                    <div className="flex gap-2 items-center w-full">
                      
                      <Button href="mailto:ggianemayumi@gmail.com" className="grow">
                        ggianemayumi@gmail.com
                      </Button>

                      <Button href='https://www.linkedin.com/in/gianemayumi/'>
                        <img className="w-6 win95-logo" src="/img/logo/linkedin.png" />
                      </Button>

                      <Button href='https://github.com/Anemaygi'>
                        <img className="w-6 win95-logo" src="/img/logo/github.png" />
                      </Button>
                    </div>
                  </ContainerContent>
                </Container>
              </div>
            </div>

            <div className="order-2 flex flex-col gap-4">
              <div>
                <Container className="font-w95">
                  <ContainerTab>✭ News</ContainerTab>

                  <ContainerContent className="flex max-h-36 overflow-scroll flex-col gap-2">

                    {
                      news.map((item) => (
                        <p className="flex gap-2">
                          <b className="w-24 shrink-0">{item.date}</b>
                          <span className="min-w-0 grow text-gray-700">{item.news}</span>
                        </p>
                      ))
                    }

                  </ContainerContent>
                </Container>
              </div>
            </div>

          </div>

        </Container>

      </div>
    </div>
  )
}

export default App

