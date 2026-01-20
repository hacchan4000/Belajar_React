import Page1 from "./components/Page1"
import Page2 from "./components/Page2"
import Page3 from "./components/Page3"
import Parent from "./components/Parent";
import Children from "./components/Children";
import './App.css'

function App() {
  //buat 

  return (
    <> {/* ini react fragment dipake krn fungsi js cuma bisa return satu benda aj */}
      <div>
         {/* tiap komponen itu cuma fungsi js yg ngembaliin markup pake jsx/tsx */}
        <Page1 /> {/* ini komponen, ini building blocks pembuat apk react */}
        <Page2 /> {/* komponen isinya html yg bsa dilihat user dr button sampe semua pagenya */}
        <Page3 text={'halo mek'}/> {/* komponen ini pake atribut kustom ato dsbt props, km bsa pass apa aj sbg props bahkan komponen lain (children) */}

        <Parent>
          <Children /> {/* ini untuk buat komponen layout agar komposisi kode jd teratur  */}
        </Parent>

      </div>
      
    </>
  )
}

export default App // react render semua komponen pake VDOM untuk tau apa dan kapan render stuff

//
