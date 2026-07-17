"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import {
  getRestaurants,
  saveRestaurants,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant,
  pickRandom,
  generateId,
} from "@/lib/storage"
import { getSeedRestaurants } from "@/lib/seed-data"
import type { Restaurant } from "@/lib/types"

// ===== 식당 카드 =====
function RestaurantCard({
  restaurant,
  onEdit,
  onDelete,
}: {
  restaurant: Restaurant
  onEdit: (r: Restaurant) => void
  onDelete: (id: string) => void
}) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-40 w-full bg-neutral-100">
        {restaurant.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-300">
            🍽️
          </div>
        )}
        <div className="absolute bottom-2 right-2">
          <Badge variant="secondary" className="bg-orange-500 text-white text-xs">
            ⭐ {restaurant.score}
          </Badge>
        </div>
      </div>
      <CardContent className="p-3">
        <h3 className="font-semibold text-sm">{restaurant.name}</h3>
        <p className="text-xs text-neutral-500 mt-1">{restaurant.menu}</p>
        <div className="flex gap-1 mt-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs flex-1"
            onClick={() => onEdit(restaurant)}
          >
            ✏️ 수정
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs flex-1 text-red-500 hover:text-red-600"
            onClick={() => onDelete(restaurant.id)}
          >
            🗑 삭제
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// ===== 식당 등록/수정 폼 =====
function RestaurantForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Restaurant | null
  onSave: (data: Omit<Restaurant, "id" | "createdAt" | "updatedAt">) => void
  onCancel: () => void
}) {
  const [name, setName] = useState(initial?.name ?? "")
  const [menu, setMenu] = useState(initial?.menu ?? "")
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "")
  const [address, setAddress] = useState(initial?.address ?? "판교")
  const [score, setScore] = useState(initial?.score ?? 3)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onSave({ name: name.trim(), menu, imageUrl, address, score })
  }

  return (
    <Card className="p-4">
      <h3 className="font-semibold mb-3">
        {initial ? "식당 수정" : "식당 추가"}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          placeholder="식당명"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Textarea
          placeholder="메뉴 (쉼표로 구분)"
          value={menu}
          onChange={(e) => setMenu(e.target.value)}
          rows={2}
        />
        <Input
          placeholder="사진 URL (인터넷에서 구한 이미지 주소)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        {imageUrl && (
          <div className="h-24 rounded overflow-hidden bg-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt="preview"
              className="h-full w-full object-cover"
              onError={(e) => {
                ;(e.target as HTMLImageElement).style.display = "none"
              }}
            />
          </div>
        )}
        <Input
          placeholder="주소"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <div>
          <label className="text-xs text-neutral-500 mb-1 block">
            추천 점수 (높을수록 더 자주 추천)
          </label>
          <Slider value={score} onValueChange={setScore} min={1} max={5} step={0.5} />
        </div>
        <div className="flex gap-2">
          <Button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600">
            {initial ? "수정 완료" : "추가"}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
            취소
          </Button>
        </div>
      </form>
    </Card>
  )
}

// ===== 랜덤 선택 (슬롯머신) =====
function LunchRoulette({ restaurants }: { restaurants: Restaurant[] }) {
  const [isSpinning, setIsSpinning] = useState(false)
  const [selected, setSelected] = useState<Restaurant | null>(null)
  const [candidates, setCandidates] = useState<Restaurant[]>([])
  const [spinCount, setSpinCount] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const spin = useCallback(() => {
    if (restaurants.length === 0) return

    setIsSpinning(true)
    setSelected(null)
    setSpinCount(0)

    const shuffled = [...restaurants].sort(() => Math.random() - 0.5)
    const totalTicks = 20 + Math.floor(Math.random() * 10)

    let count = 0
    timerRef.current = setInterval(() => {
      count++
      setSpinCount(count)
      setSelected(shuffled[count % shuffled.length])
      setCandidates(shuffled.slice(0, Math.min(count + 1, 3)))

      if (count >= totalTicks) {
        clearInterval(timerRef.current!)
        const picked = pickRandom(restaurants)
        setSelected(picked)
        setIsSpinning(false)
      }
    }, 80 + count * 5) // 점점 느려짐
  }, [restaurants])

  // cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-6">
      {/* 슬롯 영역 */}
      <div className="w-full h-72 relative overflow-hidden rounded-2xl bg-neutral-900 flex items-center justify-center">
        {isSpinning && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div
              className="text-6xl animate-bounce"
              style={{ animationDuration: "0.3s" }}
            >
              🎰
            </div>
          </div>
        )}
        {selected && !isSpinning && (
          <div className="relative w-full h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.imageUrl}
              alt={selected.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                ;(e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h2 className="text-xl font-bold">{selected.name}</h2>
              <p className="text-sm opacity-80 mt-1">{selected.menu}</p>
              <div className="flex gap-2 mt-2">
                <Badge className="bg-orange-500 text-white">
                  ⭐ {selected.score}
                </Badge>
                {selected.address && (
                  <Badge variant="secondary" className="text-white bg-white/20">
                    📍 {selected.address}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        )}
        {!selected && !isSpinning && (
          <div className="text-center text-neutral-400">
            <p className="text-5xl mb-3">🍽️</p>
            <p className="text-sm">버튼을 눌러 오늘의 점심을 고르세요!</p>
          </div>
        )}
      </div>

      {/* 버튼 */}
      <Button
        onClick={spin}
        disabled={isSpinning || restaurants.length === 0}
        className="w-full max-w-xs h-14 text-lg font-bold bg-orange-500 hover:bg-orange-600 rounded-full"
      >
        {isSpinning
          ? "고르는 중... 🎰"
          : selected
            ? "다시 고르기 🔄"
            : "오늘 뭐 먹지? 🎰"}
      </Button>

      {/* 결과 텍스트 */}
      {selected && !isSpinning && (
        <div className="text-center animate-fade-in">
          <p className="text-2xl font-bold text-orange-500">짠~ 🔔</p>
          <p className="text-neutral-500 mt-1">
            오늘은 <span className="font-semibold text-neutral-800">{selected.name}</span> 어때요?
          </p>
        </div>
      )}
    </div>
  )
}

// ===== 메인 앱 =====
export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [editing, setEditing] = useState<Restaurant | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // 초기 로드 — 빈 리스트면 시드 데이터 주입
  useEffect(() => {
    const stored = getRestaurants()
    if (stored.length === 0) {
      const seeds = getSeedRestaurants()
      saveRestaurants(seeds)
      setRestaurants(seeds)
    } else {
      setRestaurants(stored)
    }
    setLoaded(true)
  }, [])

  const handleAdd = (data: Omit<Restaurant, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString()
    const newR: Restaurant = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    }
    const updated = addRestaurant(newR)
    setRestaurants(updated)
    setShowForm(false)
  }

  const handleEdit = (data: Omit<Restaurant, "id" | "createdAt" | "updatedAt">) => {
    if (!editing) return
    const updated: Restaurant = {
      ...editing,
      ...data,
      updatedAt: new Date().toISOString(),
    }
    const list = updateRestaurant(updated)
    setRestaurants(list)
    setEditing(null)
  }

  const handleDelete = (id: string) => {
    if (!confirm("정말 삭제할까요?")) return
    const list = deleteRestaurant(id)
    setRestaurants(list)
  }

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-neutral-400 animate-pulse">로딩 중...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* 헤더 */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-3">
          <h1 className="text-xl font-bold">
            🍱 <span className="text-orange-500">Lunchbox</span>
          </h1>
          <p className="text-xs text-neutral-400">오늘 뭐 먹지? 판교 점심 선택기</p>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-4">
        <Tabs defaultValue="pick" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="pick">🎰 오늘 점심</TabsTrigger>
            <TabsTrigger value="list">📋 식당 목록 ({restaurants.length})</TabsTrigger>
          </TabsList>

          {/* 오늘 점심 탭 */}
          <TabsContent value="pick" className="mt-4">
            <LunchRoulette restaurants={restaurants} />
          </TabsContent>

          {/* 식당 목록 탭 */}
          <TabsContent value="list" className="mt-4 space-y-4">
            {showForm || editing ? (
              <RestaurantForm
                initial={editing}
                onSave={editing ? handleEdit : handleAdd}
                onCancel={() => {
                  setShowForm(false)
                  setEditing(null)
                }}
              />
            ) : (
              <Button
                onClick={() => setShowForm(true)}
                className="w-full bg-orange-500 hover:bg-orange-600"
              >
                + 식당 추가
              </Button>
            )}

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              {restaurants.map((r) => (
                <RestaurantCard
                  key={r.id}
                  restaurant={r}
                  onEdit={(r) => setEditing(r)}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {restaurants.length === 0 && (
              <p className="text-center text-neutral-400 text-sm py-8">
                아직 등록된 식당이 없어요.<br />식당을 추가해보세요!
              </p>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
