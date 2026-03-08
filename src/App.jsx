import { useState } from 'react'
import Counter from './components/Counter'
import Aggiorna from './components/Aggiorna'
import Input from './components/Input'

function App() {

  return (
    <>
      <main className='container'>
        <section className='row'>
          <Counter />
          <Aggiorna />
          <Input />
        </section>
      </main>
    </>
  )
}

export default App
