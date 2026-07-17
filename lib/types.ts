export interface Restaurant {
  id: string
  name: string
  menu: string
  imageUrl: string
  address: string
  score: number // 1~5, 기본값 3
  createdAt: string
  updatedAt: string
}
