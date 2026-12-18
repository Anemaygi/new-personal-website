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
          

          <div className="lg:grid lg:grid-cols-3 gap-4 h-full justify-center ">

            <div className="flex flex-col gap-4">
                <div>
                  <Container className="h-10">
                    <ContainerTab>Oiii</ContainerTab>
                    <ContainerContent>
                      Hii
                      <div className="grid grid-cols-2 gap-4 text-black">
                        <Button href="https://www.linkedin.com/in/gianemayumi/"><div className="underline">L</div>inkedIn</Button>
                        <Button><div className="underline">C</div>V</Button>
                      </div>
                    </ContainerContent>
                  </Container>
                </div>

                <div>
                  <Container className="h-10">oi</Container>
                </div>

                <div>
                  <Container className="h-10">oi</Container>
                </div>

            </div>
            <div>
                <div>
                  <Container className="h-10">oi</Container>
                </div>
            </div>
            <div>
                <div>
                  <Container className="h-10">oi</Container>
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

