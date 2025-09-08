import { useState, useEffect } from 'react'
import '../App.css'
import axios from 'axios'
import Row from '../components/Row.jsx'
import {useUser} from '../context/useUser.js'

const url ="http://localhost:3001"
//React komponentti nimeltä App. 
//task on muuttuja, jossa säilytetään tekstinä yksi uusi tehtävä, jonka käyttäjä kirjoittaa. Tämä on kuin muistilappu
//tasks on lista, johon tallennetaan kaikki lisätyt tehtävät. Tämä on kuin pino muistilappuja
//useState on Reactin tapa luoda tilamuuttuja, eli muuttuja jonka muutos päivittää käyttöliittymän automaattisesti

function App() {
 const [task, setTask] = useState('')
 const [tasks, setTasks] = useState([])
 const{user} =useUser()

 useEffect(() => {
  axios.get(url + '/')
  .then(response => {
    setTasks(response.data)
  })
  .catch(error => {
    alert(error.response.data ? error.response.data.message : error)
  })


 },[])

 //...tasks = '...' luo uuden listan, tasks on nykyinen lista. ...tasks on ns. spread operator joka kopioi koko listan.
 const addTask = () => {
  const headers = {headers: {Authorization: user.token}}
  const newTask = { description: task}

  axios.post(url + "/create", {task: newTask},headers)
  .then(response => {
  console.log("POST response:", response.data)
  setTasks([...tasks,response.data])
  setTask('')
  })

  .catch(error => {
    console.log("POST error:", error.response?.data || error.message)
    alert(error.response ? error.response.data.error.message : error)
  })

  
  
 }

 const deleteTask = (deleted) => {
  const headers = {headers: {Authorization: user.token}}
  console.log(headers)
  axios.delete(url + "/delete/" + deleted, headers)
  .then(response => {
    console.log("DELETE response:", response.data)
    setTasks(tasks.filter(item => item.id !== deleted))
  })

  .catch(error => {
    alert(error.response ? error.response.data.error.message : error)
  })
 
}
  return (
   <div id='container'>
    <h3>Todos</h3>
    <form>
    <input placeholder='Add new task'
    value = {task} //kentän arvo on se, mitä task muuttujassa on
    onChange={e => setTask(e.target.value)} //tallentaa kirjoitetun tekstin task muuttujaan
    onKeyDown={e => {
      if (e.key=== 'Enter'){
        e.preventDefault()
        addTask()
      }
    }} />
    
    </form>
    <ul>
    {
    tasks.map(item => (
      <Row item={item} key={item.id} deleteTask={deleteTask} />
    ))
  }
    </ul>
   </div>
  )
}

export default App
