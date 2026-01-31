// Mock API для локальной разработки
// Имитирует backend с задержкой

export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'moderator'
  bio: string
  avatar: string
  isActive: boolean
  createdAt: string
}

const mockUsers: User[] = [
  {
    id: 1,
    name: 'Алексей Петров',
    email: 'a.petrov@company.ru',
    role: 'admin',
    bio: '<strong>Главный администратор</strong> системы',
    avatar: 'https://i.pravatar.cc/150?img=1',
    isActive: true,
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 2,
    name: 'Мария Иванова',
    email: 'm.ivanova@company.ru',
    role: 'moderator',
    bio: 'Модератор контента',
    avatar: 'https://i.pravatar.cc/150?img=2',
    isActive: true,
    createdAt: '2024-02-20T14:45:00Z',
  },
  {
    id: 3,
    name: 'Дмитрий Сидоров',
    email: 'd.sidorov@company.ru',
    role: 'user',
    bio: 'Обычный пользователь <script>alert("xss")</script>',
    avatar: 'https://i.pravatar.cc/150?img=3',
    isActive: false,
    createdAt: '2024-03-01T09:00:00Z',
  },
  {
    id: 4,
    name: 'Елена Козлова',
    email: 'e.kozlova@company.ru',
    role: 'user',
    bio: 'Новый сотрудник',
    avatar: 'https://i.pravatar.cc/150?img=4',
    isActive: true,
    createdAt: '2024-03-10T16:20:00Z',
  },
  {
    id: 5,
    name: 'Сергей Николаев',
    email: 's.nikolaev@company.ru',
    role: 'moderator',
    bio: 'Опытный модератор',
    avatar: 'https://i.pravatar.cc/150?img=5',
    isActive: true,
    createdAt: '2024-01-05T11:15:00Z',
  },
]

// Имитация задержки сети
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function fetchUsers(): Promise<User[]> {
  await delay(800)
  return [...mockUsers]
}

export async function deleteUser(id: number): Promise<boolean> {
  await delay(500)
  const index = mockUsers.findIndex(u => u.id === id)
  if (index !== -1) {
    mockUsers.splice(index, 1)
    return true
  }
  return false
}

export async function updateUser(id: number, data: Partial<User>): Promise<User | null> {
  await delay(500)
  const user = mockUsers.find(u => u.id === id)
  if (user) {
    Object.assign(user, data)
    return user
  }
  return null
}
