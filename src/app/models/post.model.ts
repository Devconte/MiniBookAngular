export interface Post {
  id?: number;
  userId: number;
  title: string;
  content: string;
  createdAt?: string;
  user?: {
    id: number;
    username?: string;
    firstName?: string;
    lastName?: string;
  };
}

export interface CreatePostRequest {
  userId: number;
  title: string;
  content: string;
}
