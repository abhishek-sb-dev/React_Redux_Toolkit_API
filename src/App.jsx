import { useDispatch } from "react-redux"
import store from "./Store/UserStore"
import { getAllProducts, login } from "./Store/UserSlice"
import { useEffect, useState } from "react"

function App() {
  const[products, setProducts] = useState(store.getState().user.data);
  const[userInformation, setUserInformation] = useState(store.getState().user.userInformation);
  const dispatch = useDispatch();

  useEffect (() => {
    dispatch(getAllProducts());
  },[])

  store.subscribe(()=>{
    setProducts(store.getState().user.data);
    setUserInformation(store.getState().user.userInformation);
  })

  const handlerLogin = () => {
    dispatch(login({username:'emilys', password:'emilyspass'}));
  }
  // console.log(userInformation);
  return (
    <>
      <button onClick={handlerLogin}>Login</button>
        { userInformation && Object.keys(userInformation).length > 0 && (
         <div>
          <h2>User Data after Login</h2>
          <pre>{JSON.stringify(userInformation, null, 2)}</pre>
        </div>
        ) }
        <div>
          <h2>Products JSON Data</h2>
          <pre>{JSON.stringify(products, null, 2)}</pre>
        </div>
    </>
  )
}

export default App
