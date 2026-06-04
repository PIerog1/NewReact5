import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import UserCard from "./components/UserCard"
import jerry from "./assets/jerry.png";
import tom from "./assets/tom.png"
import dziewczyna from "./assets/dziewczyna.png"
import Button from './Components/Button';

function App() {
  return (
    <>
    <h2>Zadanie 5.3</h2>
    <div className="container">
      <UserCard
        name="Tom"
        role="Kot"
        avatarUrl={tom}
        isOnline={true}
      />

      <UserCard
        name="Ania"
        role="Dziewczyna"
        avatarUrl={dziewczyna}
        isOnline={false}
      />

      <UserCard
        name="Jerry"
        role="Mysz"
        avatarUrl={jerry}
      />
    </div>
    <h2>Zadanie 5.4</h2>
       <div className="container">
      <h1>Komponent Button</h1>

      <h2>Primary</h2>
      <Button label="Small" variant="primary" size="sm" />
      <Button label="Medium" variant="primary" size="md" />
      <Button label="Large" variant="primary" size="lg" />

      <h2>Secondary</h2>
      <Button label="Small" variant="secondary" size="sm" />
      <Button label="Medium" variant="secondary" size="md" />
      <Button label="Large" variant="secondary" size="lg" />

      <h2>Danger</h2>
      <Button label="Small" variant="danger" size="sm" />
      <Button label="Medium" variant="danger" size="md" />
      <Button label="Large" variant="danger" size="lg" />

      <h2>Disabled</h2>
      <Button label="Disabled Primary" disabled />
      <Button
        label="Disabled Secondary"
        variant="secondary"
        disabled
      />
      <Button
        label="Disabled Danger"
        variant="danger"
        disabled
      />
    </div>
    </>
  );
}

export default App;