import './App.css'
import {Container, ContainerTab} from './components/container';


function App() {
  return (
    <div className="bg-mono-100 p-2 w-screen h-screen flex flex-col">
      <div className="w-full h-50 shrink-0">
        
        <Container>
          <ContainerTab>
            Teste
          </ContainerTab>
          Oi Giane
        </Container>
        
        

      </div>
      
      <Container className="flex-1 min-h-0">
          <div className="grid grid-cols-3 gap-4">
            <Container className="col-span-2 ">
              oi
            </Container>
            <Container>
              oi
            </Container>
          </div>
        </Container>


    </div>
  )
}

export default App

