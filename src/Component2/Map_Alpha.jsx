

function Map_Alpha() {
    

    let alpha = ['Ashwini','Gayatri','Simran','Komal','Prachi'];
     
  return (
    <>
    
    {
        alpha.map((a,i)=> <h1 key={i}>{i} {a}</h1>)
    }

    </>
  )
}

export default Map_Alpha