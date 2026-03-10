import { useEffect, useState } from "react"
import { Post } from "../types/post"
import PostCard from "../components/PostCard"
import { Grid, Container } from "@mui/material"

function HomePage() {

  const [posts, setPosts] = useState<Post[]>([])

  const fetchPosts = async () => {
    const res = await fetch("https://dummyjson.com/posts")
    const data = await res.json()
    setPosts(data.posts)
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <Container>

      <Grid container spacing={3}>

        {posts.map(post => (
          <Grid item xs={12} md={4} key={post.id}>
            <PostCard post={post}/>
          </Grid>
        ))}

      </Grid>

    </Container>
  )
}

export default HomePage