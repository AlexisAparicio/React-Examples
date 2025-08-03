import Card from './components/Card'
import './App.css'

function App() {
  const items = ["React", "JavaScript", "Vite",];
  return (
    <section>
      <h1>Hola Mundo</h1>
      <Card title="Mi primer Card" description="Este es un ejemplo de Card en React" />
      <Card title="Mi primer Card 2" description="Este es un ejemplo de Card en React" />
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default App
