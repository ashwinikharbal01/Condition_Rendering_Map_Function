

function Mapfunction_num() {

    let number = [10,20,30,60,80,40,78];



  return (
    <>
    
    {number.map((a,b)=> <p key={b}> {b} {a}</p>)}
    
    </>
  )
}

export default Mapfunction_num