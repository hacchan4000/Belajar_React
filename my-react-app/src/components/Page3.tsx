
const Page3 = (props:any) => {
  const greet = "halo user"
  return (
    <div>
      {/* atribut dlm tsx selalu pake camel case */}
      <button className="anu"></button>
      <h1>{greet}</h1> {/* ini cara display value apapun di manapun */}

      <h2 style={{
        color: 'red'
      }}> hiii </h2>

      <h3>{props.text}</h3>


    </div>
  )
}

export default Page3
