import { useState, useEffect } from 'react'
import './App.css'
import './App.css'

interface TodoItem {
  id: string
  text: string
  done: boolean
}

function App() {
  const [shortTermTodos, setShortTermTodos] = useState<TodoItem[]>([])
  const [longTermTodos, setLongTermTodos] = useState<TodoItem[]>([])
  const [shortTermInput, setShortTermInput] = useState('')
  const [longTermInput, setLongTermInput] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const short = localStorage.getItem('shortTermTodos')
    const long = localStorage.getItem('longTermTodos')
    const theme = localStorage.getItem('darkMode')
    if (short) setShortTermTodos(JSON.parse(short))
    if (long) setLongTermTodos(JSON.parse(long))
    if (theme) setDarkMode(JSON.parse(theme))
  }, [])

  useEffect(() => {
    localStorage.setItem('shortTermTodos', JSON.stringify(shortTermTodos))
  }, [shortTermTodos])

  useEffect(() => {
    localStorage.setItem('longTermTodos', JSON.stringify(longTermTodos))
  }, [longTermTodos])

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    document.body.className = darkMode ? 'dark' : 'light'
  }, [darkMode])

  const addShortTermTodo = () => {
    if (shortTermInput.trim()) {
      setShortTermTodos([...shortTermTodos, { id: Date.now().toString(), text: shortTermInput, done: false }])
      setShortTermInput('')
    }
  }

  const addLongTermTodo = () => {
    if (longTermInput.trim()) {
      setLongTermTodos([...longTermTodos, { id: Date.now().toString(), text: longTermInput, done: false }])
      setLongTermInput('')
    }
  }

  const toggleDone = (id: string, isShort: boolean) => {
    if (isShort) {
      setShortTermTodos(shortTermTodos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo))
    } else {
      setLongTermTodos(longTermTodos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo))
    }
  }

  const deleteTodo = (id: string, isShort: boolean) => {
    if (isShort) {
      setShortTermTodos(shortTermTodos.filter(todo => todo.id !== id))
    } else {
      setLongTermTodos(longTermTodos.filter(todo => todo.id !== id))
    }
  }

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <h1>Honey, Don't Forget</h1>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
      <div className="sections">
        <div className="section">
          <h2>Short Term To Do List</h2>
          <div className="add-todo">
            <input
              type="text"
              value={shortTermInput}
              onChange={(e) => setShortTermInput(e.target.value)}
              placeholder="Add a short term task"
              onKeyPress={(e) => e.key === 'Enter' && addShortTermTodo()}
            />
            <button onClick={addShortTermTodo}>Add</button>
          </div>
          <ul>
            {shortTermTodos.map(todo => (
              <li key={todo.id} className={todo.done ? 'done' : ''}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleDone(todo.id, true)}
                />
                <span>{todo.text}</span>
                <button onClick={() => deleteTodo(todo.id, true)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="section">
          <h2>Long Term To Do List</h2>
          <div className="add-todo">
            <input
              type="text"
              value={longTermInput}
              onChange={(e) => setLongTermInput(e.target.value)}
              placeholder="Add a long term task"
              onKeyPress={(e) => e.key === 'Enter' && addLongTermTodo()}
            />
            <button onClick={addLongTermTodo}>Add</button>
          </div>
          <ul>
            {longTermTodos.map(todo => (
              <li key={todo.id} className={todo.done ? 'done' : ''}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleDone(todo.id, false)}
                />
                <span>{todo.text}</span>
                <button onClick={() => deleteTodo(todo.id, false)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App