import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {

  return (
    <>
      <h1 className='bg-green-500 text-4xl text-center p-4 mb-4 rounded-3xl'>React redux toolkit Topic</h1>
      <AddTodo />
      <Todos />
    </>
  )
}

export default App
