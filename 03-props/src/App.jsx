// import React from 'react'

import Card from "./components/Card";

const App = () => {
  return (
    <div className="parent">
      <Card user="Vikas Manral" age={22} img="https://plus.unsplash.com/premium_photo-1698201941202-a3b8cabc4189?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      <Card user="Vijeta Manral" age={25} img="https://images.unsplash.com/photo-1796676657960-34c7ff185b0d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    </div>
  );
};

export default App;
