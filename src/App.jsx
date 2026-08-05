import React, { useState } from 'react'
import pals from './data/pals.json'
import items from './data/items.json'
import hu from './i18n/hu.json'
import { predictOffspring } from './utils/breeding-calculator'

export default function App() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [parentA, setParentA] = useState(null)
  const [parentB, setParentB] = useState(null)
  const [offspring, setOffspring] = useState(null)

  const filtered = pals.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))

  function openDetail(p) {
    setSelected(p)
  }

  function runBreeding() {
    if (parentA && parentB) {
      const result = predictOffspring(parentA, parentB)
      setOffspring(result)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>{hu.title}</h1>
        <input placeholder={hu.searchPlaceholder} value={query} onChange={e => setQuery(e.target.value)} />
      </header>
      <main>
        <section className="list">
          {filtered.map(p => (
            <div key={p.id} className="card" onClick={() => openDetail(p)}>
              <img src={p.image} alt={p.name} />
              <div>
                <strong>{p.name}</strong>
                <div className="type">{p.type}</div>
              </div>
            </div>
          ))}
        </section>
        <aside className="sidebar">
          <h2>{hu.controls.breeding}</h2>
          <div>
            <label>{hu.controls.parentA}</label>
            <select onChange={e => setParentA(JSON.parse(e.target.value))}>
              <option value="">--</option>
              {pals.map(p => <option key={p.id} value={JSON.stringify(p)}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label>{hu.controls.parentB}</label>
            <select onChange={e => setParentB(JSON.parse(e.target.value))}>
              <option value="">--</option>
              {pals.map(p => <option key={p.id} value={JSON.stringify(p)}>{p.name}</option>)}
            </select>
          </div>
          <button onClick={runBreeding}>{hu.controls.run}</button>

          {offspring && (
            <div className="offspring">
              <h3>{hu.controls.offspringResult}</h3>
              <div><strong>{offspring.name}</strong></div>
              <div>{hu.stats}:</div>
              <pre>{JSON.stringify(offspring.stats, null, 2)}</pre>
            </div>
          )}

          <h2>{hu.controls.items}</h2>
          <ul>
            {items.map(i => <li key={i.id}>{i.name} — {i.description}</li>)}
          </ul>
        </aside>
      </main>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{selected.name}</h2>
            <img src={selected.image} alt={selected.name} />
            <p>{selected.description}</p>
            <h4>{hu.stats}</h4>
            <pre>{JSON.stringify(selected.stats, null, 2)}</pre>
            <button onClick={() => setSelected(null)}>Bezár</button>
          </div>
        </div>
      )}
    </div>
  )
}
