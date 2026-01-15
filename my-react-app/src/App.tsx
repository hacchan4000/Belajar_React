import Page1 from "./components/Page1"
import Page2 from "./components/Page2"
import './App.css'

function App() {
  //buat 

  return (
    <>
      <div>
        <Page1 /> {/* ini komponen, ini building blocks pembuat apk react */}
        <Page2 /> {/* komponen isinya html yg bsa dilihat user dr button sampe semua pagenya */}
      </div>
      
    </>
  )
}

export default App
