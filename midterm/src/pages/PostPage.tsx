import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Post } from "../types/post"
import { Comment } from "../types/comment"
import { Container, Typography, Button } from "@mui/material"

function PostPage() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>([])

  const fetchPost = async () => {
    const res = await fetch(`https://dummyjson.com/posts/${id}`)
    const data = await res.json()
    setPost(data)
  }

  const fetchComments = async () => {
    const res = await fetch(`https://dummyjson.com/posts/${id}/comments`)
    const data = await res.json()
    setComments(data.comments)
  }

  useEffect(() => {
    fetchPost()
    fetchComments()
  }, [])

  if (!post) return null

  return (
    <Container>

      <Typography variant="h4">
        {post.title}
      </Typography>

      <Typography>
        {post.body}
      </Typography>

      <Typography>
        👍 {post.reactions.likes} | 👎 {post.reactions.dislikes}
      </Typography>

      <Button
        onClick={() => navigate(`/user/${post.userId}`)}
      >
        Show author posts
      </Button>

      <Typography variant="h5" style={{ marginTop: 20 }}>
        Comments
      </Typography>

      {comments.map(comment => (

        <div key={comment.id}>

          <Typography>
            {comment.user.fullName}
          </Typography>

          <Typography>
            {comment.body}
          </Typography>

          <Typography>
            👍 {comment.likes}
          </Typography>

        </div>

      ))}

    </Container>
  )
}

export default PostPage