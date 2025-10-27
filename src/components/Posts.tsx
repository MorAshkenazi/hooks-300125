import { FunctionComponent, useEffect, useState } from "react";

interface PostsProps {}

const Posts: FunctionComponent<PostsProps> = () => {
  const [posts, setPosts] = useState<any>([]);
  const [isPending, setIsPending] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response) => response.json())
        .then((posts) => {
          console.log(posts);
          setPosts(posts);
          setIsPending(false);
        })
        .catch((err) => console.log(err));
    }, 3000);
  }, []);

  return (
    <>
      {isPending ? (
        <div className="spinner-border text-success" role="status"></div>
      ) : (
        <ul>
          {posts.map((post: any) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </>
  );
};

export default Posts;
