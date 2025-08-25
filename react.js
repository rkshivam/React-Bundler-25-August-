// real element created jus using React 
const element = React.createElement('h2',{},"My Payri  Bhanu and Choti Bacchi")
// ReactDOM.render( element , document.getElementById('root'))

const newfeature = ReactDOM.createRoot(document.getElementById('root'))
newfeature.render(element)



const element2 = React.createElement("p",{id:"me",style:{backgroundColor : "gray" , fontSize : "30px"}} , "bhanu is nanu")
const root = ReactDOM.createRoot(document.getElementById("kind"));
root.render(element2) 