import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Planner } from '../src/Planner';
import '../src/style.css';

const items = [
  { id: 1, name: 'Two-seat sofa', dimensions: '180 × 85 cm' },
  { id: 2, name: 'Lounge chair', dimensions: '75 × 78 cm' },
  { id: 3, name: 'Coffee table', dimensions: '110 × 60 cm' },
  { id: 4, name: 'Bookcase', dimensions: '90 × 32 cm' },
];

function Demo() {
  const [plannerOpen, setPlannerOpen] = useState(false);
  return (
    <main style={{ width: 'min(720px, calc(100% - 2rem))', margin: '3rem auto' }}>
      <h1>FurnitureSuite Room Planner Demo</h1>
      <p>Arrange sample pieces in a room, rotate them, and save the layout in this browser.</p>
      <button className="primary" type="button" onClick={() => setPlannerOpen(true)}>Open room planner</button>
      {plannerOpen && <Planner items={items} close={() => setPlannerOpen(false)} />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Demo />);
