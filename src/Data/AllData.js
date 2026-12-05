import axios from 'axios';
import { createContext, useEffect, useState } from 'react'
import { Link } from 'react-router';

const Apivalue = createContext();

function AllData({children}) {
    const [api,setApi] = useState ([]);
    useEffect (()=>{

        axios.get("/assets/js/Api.json")
        .then( (item)=>{
          setApi(item.data.products);
        })

    } ,[])

  return (
    <Apivalue.Provider value={api}>
      {children}
    </Apivalue.Provider >
  )
}

export { AllData , Apivalue }

 