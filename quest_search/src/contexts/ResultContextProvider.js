import React ,{useState, useContext , createContext} from 'react';

const ResultContext = createContext(null);
export const useResult = () => useContext(ResultContext);
const baseUrl = 'https://serpapi.com';


export const ResultContextProvider =(props) =>{
  const [results , setResults] = useState([]);
  const [isLoading , setIsLoading] = useState(false);
  const [searchTerm , setSearchTerm] = useState('');
  const getResults = async(type) =>{
    setIsLoading(true);
    const response = await fetch(`${baseUrl}${type}`,{
      method: 'GET',
      
    })
  }




  <ResultContext.Provider>
    {props.children}
  </ResultContext.Provider>
}