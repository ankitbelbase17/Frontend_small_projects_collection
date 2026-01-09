

import {gql ,useQuery} from '@apollo/client'



const query = gql`
  query GetTodosWithUser {

  getTodos {
    todo
    completed
    user {
      firstName
      lastName
    }
    
  }
}
`;


function App() {
  const {data , loading} = useQuery(query)
  if (loading) return <h1>Loading.....please wait</h1>
  return (
    <div className="App">
      <table>
        <tbody>
          {
            data.getTodos.map(todo =>
            <tr key ={todo.todo}>
            <td>
              {todo?.user?.firstName}
            </td>
            <td>
              {todo.todo}
            </td>
            </tr>
            )
          }
        </tbody>
      </table>
      {JSON.stringify(data)}
    </div>
  );
}

export default App;
