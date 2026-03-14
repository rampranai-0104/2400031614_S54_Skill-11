import { useState } from 'react'
import LocalJson from './components/LocalJson'
import FetchJson from './components/FetchJson'
import FetchAxios from './components/FetchAxios'
import StudentManagement from './components/StudentManagement'


function App() {
  return (<div>
    <FetchJson />
    <LocalJson />
    <FetchAxios />
    </div>
  )
}

export default App
