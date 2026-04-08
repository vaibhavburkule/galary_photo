function ChangeData({printUserData,myData}){
    if (myData.length >0){
    printUserData = 
    myData.map((item,idx)=>{
      return(
        <a key={idx} href={item.url}>
          <div   >
          <div className='h-52 w-52 overflow-hidden rounded-xl'>
            <img className='h-full w-full object-cover' src={item.download_url} alt={item.author} />
          </div>
          <h4>{item.author}</h4>
        </div>
        </a>
      )
  })
  }

  return(
    <div className='flex flex-wrap gap-5'>
        {printUserData}
    </div>
  )
}
export default ChangeData;

