import { useState } from "react";
import data from "../../posts.json";
import Card from './../Cards/Card';


export default function Allposts() {

  const { posts, categories, siteInfo } = data;
  const [post, setpost] = useState(posts);
 console.log(post);


  return (
      <div>

      <Card posts={posts}/>
      </div>
  )
    
}