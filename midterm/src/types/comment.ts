export interface Coment {
  id: number
  body: string
  reactions: {
    likes: number
    dislikes: number
  }
  userId: number
}