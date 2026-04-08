function PageEdit({page,setPage}){
    return(
        <div className='flex flex-col justify-center items-center'>
        <h3>Page No - {page}</h3>
        <div className='flex justify-center'>
          <button 
            onClick={()=>{
              if (page>1)
              {setPage(page-1);
               setMyData([]);
               
              }
            }} 
            className='m-7 px-5 py-2 bg-orange-400 rounded '>
            privious
          </button>
          <button 
            onClick={()=>{
              setPage(page+1);
              setMyData([]);
            }} 
            className='m-7 px-5 py-2 bg-orange-400 rounded '>
            next
          </button>
       
        </div>
      </div>
    )
}
export default PageEdit;