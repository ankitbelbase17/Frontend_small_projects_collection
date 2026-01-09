import { useEffect, useState } from "react";
import { getPosts, getUser } from "./api";
import "./App.css";
import PostCard from "./components/postCard";
import { UserCard } from "./components/UserCard";

function App() {
  const [data, setdata] = useState(null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    getPosts().then((post) => setdata(post));
  }, []);

  useEffect(() => {
    getUser().then((user) => setUserData(user));
   
  }, []);
  return (
    <div className="App">
      {userData? (<UserCard data={userData.results[0]}/>): (<p>Not available</p>)}
      
      {data ? (
        data.map((post) => {
          return <PostCard title={post.title} body={post.body} />;
        })
      ) : (
        <p>Data fetching is Unsuccessful</p>
      )}
    </div>
  );
}

export default App;
