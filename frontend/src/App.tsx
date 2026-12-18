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

      <div className="w-full h-50 shrink-0">
        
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
      
      <Container className="flex-1 min-h-0 p-2 ">
          <div className="grid lg:grid-cols-3 gap-4 h-full">
            <Container className="lg:col-span-2">
              <ContainerTab>Welcome</ContainerTab>
              <ContainerContent className="font-w95 flex items-center h-full  bg-red-500">
                
                <div className="relative p-2">
                <div className="bg-[url('/img/me.png')] grayscale rounded-full shadow-lg bg-contain h-60 w-60" />
                <div className="bg-[url('/img/star.png')]  bg-contain h-10 w-10 absolute bottom-2 left-10 animate-pulse"  />
                </div>
                
                <div className="p-2">
                <p>Hello!</p>
                
                <p>My name is Giane</p>
                </div>

              </ContainerContent>
            </Container>
            <Container>
              <ContainerTab>Welcome</ContainerTab>
              <ContainerContent className="font-w95">oi</ContainerContent>
            </Container>
          </div>
        </Container>

      </div>
    </div>
  )
}

export default App

