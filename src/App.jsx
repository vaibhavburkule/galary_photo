import { useEffect, useState } from 'react'
import axios from 'axios'
import PageEdit from './conponent/PageEdit.jsx'
import './App.css'
import ChangeData from './conponent/ChangeData.jsx';

function App() {
  const [myData, setMyData] = useState([]);
  const [page, setPage] = useState(1);
 
  

  useEffect(()=>{
    const getData = async ()=> {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=10`);
    console.log(response.data);
    setMyData(response.data)
    }
    getData();
  },[page])

  let printUserData ="there is no data";


  return (
    <div className='bg-black h-screen overflow-auto  p-5 text-white ' >
      

      <ChangeData printUserData={printUserData} myData={myData}/>
      
      <PageEdit  page={page} setPage={setPage}/>


    </div>
  )
}

export default App
