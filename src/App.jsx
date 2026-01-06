import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(){
    super();
    this.state = {data: {
      name: "KAVYA REDDY",
      role: "Artist",
      bio: "Traditional Artist & Minimalist. Exploring the intersection of craft and design",
      status: [
        {label:"Posts", value: "20"},
        {label: "Followers", value: "600k"},
        {label: "Following", value: "300"}
      ]
    }};
  }

  render() {
    const {data} = this.state;
    const BASEURL = import.meta.env.BASE_URL;

    return (
      <div className='app'>
        <div className='profile'>
          <img src={BASEURL + "woman.png"} alt='' />
          <div className='info'>
            <legend className='name'>{data.name}</legend>
            <legend className='role'>{data.role}</legend>
            <legend className='bio'>{data.bio}</legend>
            <button className='follow'>Follow</button>
            <button className='message'>Message</button>
          </div>
        </div>

        <div className='status'>
          {
            data.status.map((d) => (
              <div className='info'>
                <legend>{d.value}</legend>
                <legend>{d.label.toUpperCase()}</legend>
              </div>
            ))
          }
        </div>
      </div>
    );
  }
}

export default App;
