import { useEffect, useState } from "react"

const Page2 = () => {
  // untuk ngatur data di react itu pake use state
  const [ count,setCount ] = useState(0) // count itu data/snapshot app kita yang bsa dirubah n bikin ui update
  // count nilai awalny itu 0
  // setcount itu fungsi yg update count
  // use count itu react hook yg memungkinkan
  // biasanya dipake buat toogle elemen nyimpen value dr tag input

  useEffect(()=>{ // ini mksdnya stlh react render komponen lain, jalanin kode yg di dalam sini kalo dependensi berubah. biasany dipake untuk ngmg sm komp lain ato anu web api dsb
    document.title = `km klik ${count}`
  },[count])// ini array dependensi, kalo nilai dlm array ini berubah fungsi di dalem use efek jalan

  return (
    <div>
      <button onClick={() => {setCount(count+1)}}>
        click
      </button>
      <h1>num clicks: {count}</h1>
    
    </div>
  )
}

export default Page2
