import type { Restaurant } from "./types"
import { generateId } from "./storage"

export function getSeedRestaurants(): Restaurant[] {
  const now = new Date().toISOString()
  return [
    {
      id: generateId(),
      name: "김치도가 판교테크점",
      menu: "김치찌개, 된장찌개, 제육볶음, 불고기정식",
      imageUrl: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=800&q=80",
      address: "판교테크노밸리",
      score: 4,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(),
      name: "가락시장 해산물",
      menu: "대게, 꽃게, 생선구이, 회덮밥",
      imageUrl: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
      address: "송파구 가락시장",
      score: 4.5,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(),
      name: "샤브샤브 정",
      menu: "샤브샤브, 불고기샤브샤브, 맥적떡",
      imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80",
      address: "판교",
      score: 4,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(),
      name: "초밥의 미학",
      menu: "특 초밥, 연어덮밥, 장어초밥",
      imageUrl: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80",
      address: "판교테크노밸리",
      score: 3.5,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(),
      name: "샐러드바 그린테이블",
      menu: "시그니처 샐러드, 그릭요거트볼, 에그베네딕트",
      imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
      address: "판교테크노밸리",
      score: 3,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(),
      name: "우마주 판교점",
      menu: "소고기덮밥, 와규카츠, 돈카츠, 라멘",
      imageUrl: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=80",
      address: "판교",
      score: 4.5,
      createdAt: now,
      updatedAt: now,
    },
  ]
}
