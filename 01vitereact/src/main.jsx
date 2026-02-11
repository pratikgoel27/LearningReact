import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

/*

Trying to use this tree struct directly in the render, but we cannot do that because here we have used the key names as our own wish which is not allowed :-
const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click me to visit google'
}


Created an another element :-
const anotherElement = (
    <a href="https://google.com">visit google</a>
)

const user = "Pratik Goel"

This is converted or transpiled by Babel :-
first parameter-> element
second para -> attributes
third para -> children text inside that element
evaluated expression
*/
const reactElement = React.createElement(
    'a',
    {href: 'https://google.com', target: '_blank'},
    'Click to visit google',
    user
)
//*///


createRoot(document.getElementById('root')).render(
  
    <App/>
  
)
 