import './App.css'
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
        
        <Container>
          <ContainerContent>oi</ContainerContent>
        </Container>
        
        

      </div>
      
      <Container className="flex-1 min-h-0 p-2 ">
          <div className="grid grid-cols-3 gap-4 h-full">
            <Container className="col-span-2 ">
              <ContainerContent>oi</ContainerContent>
            </Container>
            <Container>
              <ContainerContent>oi</ContainerContent>
            </Container>
          </div>
        </Container>

      </div>
    </div>
  )
}

export default App

