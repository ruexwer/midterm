import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Post } from "../types/post"
import PostCard from "../components/PostCard"
import { Container, Grid } from "@mui/material"

function UserPostsPage() {

  const { userId } = useParams()

  const [posts, setPosts] = useState<Post[]>([])

  const fetchUserPosts = async () => {
    const res = await fetch(`https://dummyjson.com/posts/user/${userId}`)
    const data = await res.json()
    setPosts(data.posts)
  }

  useEffect(() => {
    fetchUserPosts()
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

export default UserPostsPage