import './App.css'
import { Button } from './components/buttons';
import {Container, ContainerContent, ContainerTab} from './components/container';


function App() {
  return (
    <div className="bg-mono-100 w-screen h-screen shadow-inner flex flex-col">
      <div className="p-1 pb-0 w-full">
      <div className="w-full bg-black font-w95 pixel-font text-white p-1">
        Giane Mayumi Web Space
      </div>
      </div>

      <div className="p-2 flex flex-col w-full h-full">

      {/* <div className="w-full h-50 shrink-0">
        
        <Container className="bg-contain text-white bg-center bg-[url('/img/rain.gif')]">
          <ContainerContent className="flex justify-center items-center w-full h-full flex-col gap-4">
            oi
            <div className="grid grid-cols-2 gap-4 text-black">
              <Button href="https://www.linkedin.com/in/gianemayumi/"><div className="underline">L</div>inkedIn</Button>
              <Button><div className="underline">C</div>V</Button>
            </div>
          </ContainerContent>
        </Container>
        
        

      </div>
       */}
      <Container className="bg-[url('/img/rain.gif')] p-10 lg:p-36">
          
          <div className="w-full h-36 shrink-0">
          <ContainerContent className="flex justify-center items-center w-full text-white font-w95 h-full flex-col gap-4">
            <img src="\img\welcome.png" className="w-full h-full animate-[hue_5s_linear_infinite] object-contain"/>
            
          </ContainerContent>
          </div>
          

          <div className="lg:grid font-w95 lg:grid-cols-3 gap-4 h-full justify-center ">

            <div className="flex flex-col gap-4">
                <div>
                  <Container className="h-10 font-w95">
                    <ContainerTab>✿ Experience summary</ContainerTab>
                    <ContainerContent>
                      
                      <div className="flex">
                        

                          <p className="gap-2 flex grow items-center">
                            <span>
                              <img className="w-4 win95-logo" src="/img/logo/vtex.png"/>
                            </span>
                            <span className="font-bold">Company</span>
                            <span className="italic text-gray-700">Software Engineer L1</span>
                          </p>
                          <p>2011 - 2024</p>
                        
                      </div>


                      {/* <div className="grid grid-cols-2 gap-4 text-black">
                        <Button href="https://www.linkedin.com/in/gianemayumi/"><div className="underline">L</div>inkedIn</Button>
                        <Button><div className="underline">C</div>V</Button>
                      </div> */}
                    </ContainerContent>
                  </Container>
                </div>

                
                <div>
                  <Container className="h-10">oi</Container>
                </div>

            </div>
            <div>
                <div>
                  <Container className="h-10 font-w95">
                    <ContainerTab>♥ Who am I?</ContainerTab>
                    <ContainerContent>
                      <p className="font-bold">Hi, I am Giane Mayumi! 👋</p><br/>

                      <p>I am currently pursuing a Master’s degree in Computer Science at McGill University 🇨🇦, where I am part of the McGill Software Technology Lab, under the supervision of Professors Jin Guo and Martin Robillard.</p><br/>

                      <p>I hold a Bachelor’s degree in Information Systems from the University of São Paulo 🇧🇷 and a Web Computing Technician diploma from the Federal Institute of São Paulo 🇧🇷.</p>


                      {/* <div className="grid grid-cols-2 gap-4 text-black">
                        <Button href="https://www.linkedin.com/in/gianemayumi/"><div className="underline">L</div>inkedIn</Button>
                        <Button><div className="underline">C</div>V</Button>
                      </div> */}
                    </ContainerContent>
                  </Container>
                </div>
            </div>
            <div className="flex flex-col gap-4">
                <div>
                  <Container className="font-w95">
                    <ContainerTab>✭ News</ContainerTab>
                      <ContainerContent>
                        <p><b>Jan 19th 2026</b> Test</p>
                        <p><b>Jan 19th 2026</b> Test</p>
                        <p><b>Jan 19th 2026</b> Test</p>
                      </ContainerContent>
                  </Container>
                </div>

                <div>
                  <Container className="font-w95">
                    <ContainerTab>News</ContainerTab>
                      <ContainerContent>
                        <p><b>Jan 19th 2026</b> Test</p>
                        <p><b>Jan 19th 2026</b> Test</p>
                        <p><b>Jan 19th 2026</b> Test</p>
                      </ContainerContent>
                  </Container>
                </div>
            </div>

          </div>
          
          {/* <div className="grid lg:grid-cols-3 gap-4 h-full">
            <Container className="lg:col-span-2 flex-col flex">
              <ContainerTab>Welcome</ContainerTab>
              <ContainerContent className="font-w95 flex items-center h-full  ">
                
                <div className="relative px-2">
                  <div className="bg-[url('/img/me.png')] grayscale-[70%] rounded-full shadow-lg bg-contain h-60 w-60" />
                </div>
                
                <div className="p-2">
                <p>Hello!</p>
                
                <p>My name is Giane Mayumi &</p>
                </div>

              </ContainerContent>
            </Container>
            <Container>
              <ContainerTab>Welcome</ContainerTab>
              <ContainerContent className="font-w95">oi</ContainerContent>
            </Container>
          </div> */}
        </Container>

      </div>
    </div>
  )
}

export default App

