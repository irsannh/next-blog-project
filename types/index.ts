export interface Blogs {
  title: string;
  description: string;
  imageUrl: string;
}

export interface DTOBlogs {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
