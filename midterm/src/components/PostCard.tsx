import { Card, CardContent, Typography, Chip, Button } from "@mui/material"
import { Post } from "../types/post"
import { useNavigate } from "react-router-dom"

type Props = {
  post: Post
}

function PostCard({ post }: Props) {

  const navigate = useNavigate()

  return (
    <Card>

      <CardContent>

        <Typography variant="h6">
          {post.title}
        </Typography>

        <Typography>
          👍 {post.reactions.likes} | 👎 {post.reactions.dislikes}
        </Typography>

        {post.tags.map(tag => (
          <Chip
            key={tag}
            label={`#${tag}`}
            style={{ marginRight: 5 }}
          />
        ))}

        <Button
          onClick={() => navigate(`/post/${post.id}`)}
        >
          Open Post
        </Button>

      </CardContent>

    </Card>
  )
}

export default PostCard