import React from 'react' 
import Destructingprops from './Destructingprops'
import PortfolioList from './ListRendering'
import ConditionalRendering from './ConditionalRendering'
import Task3 from './task3'
import SigninSignout from './task4'
import ConditionalForm from './conform'
import Watch from './Timer'
import ProfileUpload from './profilepic'
import { DataProvider } from './context/context'
import Parent from './context/Parent'

export default function App() {
  const name = "Sai";
  const age = 21;
  const id = 1;
  const mail = " sai@gmail.com";
  const role = "Developer";

  const name1 = "Raghavendra";
  const age1 = 30;
  const id1 = 2;
  const mail1 = "raghavendra@gmail.com";
  const role1 = "Manager";

  const name2 = "Poojitha";
  const age2 = 25;
  const id2 = 3;
  const mail2 = "poojitha@gmail.com";
  const role2 = "Designer";

  const name3 = "manasa";
  const age3 = 28;
  const id3 = 4;
  const mail3 = "manasa@gmail.com";
  const role3 = "Tester";

  const name4 = "Lakshmi";
  const age4 = 21;
  const id4 = 5;
  const mail4 = "lakshmi@gmail.com";
  const role4 = "HR";



  return (
    <DataProvider>
      <div>
        <ProfileUpload />
        <Watch />
        <Destructingprops name={name} age={age} id={id} mail={mail} role={role} />
        <Destructingprops name={name1} age={age1} id={id1} mail={mail1} role={role1} />
        <Destructingprops name={name2} age={age2} id={id2} mail={mail2} role={role2} />
        <Destructingprops name={name3} age={age3} id={id3} mail={mail3} role={role3} />
        <Destructingprops name={name4} age={age4} id={id4} mail={mail4} role={role4} />
        <PortfolioList />
        <ConditionalRendering />
        <Task3 />
        <SigninSignout />
        <ConditionalForm />
        <Parent />
      </div>
    </DataProvider>
  )
}
