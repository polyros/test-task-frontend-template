import { useState, useEffect } from 'react'
import { fetchUsers, deleteUser } from '../api/mock'

// Компонент для отображения списка пользователей
// TODO: Добавить типы позже

function UserList() {
  const [users, setUsers] = useState<any>([])
  const [loading, setLoading] = useState<any>(true)
  const [searchTerm, setSearchTerm] = useState<any>('')
  const [selectedRole, setSelectedRole] = useState<any>('all')
  const [currentTime, setCurrentTime] = useState<any>(new Date())

  // Загрузка пользователей и обновление времени
  useEffect(() => {
    fetchUsers().then((data: any) => {
      setUsers(data)
      setLoading(false)
    })

    // Обновляем время каждую секунду для отображения "онлайн" статуса
    setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
  }, [])

  // Фильтрация пользователей
  const filteredUsers = users.filter((user: any) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = selectedRole === 'all' || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  // Удаление пользователя
  const handleDelete = async (id: any) => {
    if (window.confirm('Вы уверены?')) {
      await deleteUser(id)
      setUsers(users.filter((u: any) => u.id !== id))
    }
  }

  // Форматирование даты
  const formatDate = (dateString: any) => {
    return new Date(dateString).toLocaleDateString('ru-RU')
  }

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '40px' }}>Загрузка...</div>
  }

  return (
    <div>
      {/* Текущее время */}
      <div style={{ marginBottom: '10px', color: '#666', fontSize: '12px' }}>
        Последнее обновление: {currentTime.toLocaleTimeString()}
      </div>

      {/* Фильтры */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Поиск по имени или email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '4px', width: '300px' }}
        />
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '4px' }}
        >
          <option value="all">Все роли</option>
          <option value="admin">Администраторы</option>
          <option value="moderator">Модераторы</option>
          <option value="user">Пользователи</option>
        </select>
      </div>

      {/* Статистика */}
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <span style={{ marginRight: '20px' }}>Всего: {filteredUsers.length}</span>
        <span style={{ marginRight: '20px', color: 'green' }}>
          Активных: {filteredUsers.filter((u: any) => u.isActive).length}
        </span>
        <span style={{ color: 'red' }}>
          Неактивных: {filteredUsers.filter((u: any) => !u.isActive).length}
        </span>
      </div>

      {/* Список пользователей */}
      <div style={{ display: 'grid', gap: '15px' }}>
        {filteredUsers.map((user: any, index: any) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '15px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              backgroundColor: user.isActive ? '#fff' : '#fafafa',
            }}
          >
            {/* Аватар */}
            <img
              src={user.avatar}
              style={{ width: '50px', height: '50px', borderRadius: '50%', marginRight: '15px' }}
            />

            {/* Информация */}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                <strong style={{ fontSize: '16px' }}>{user.name}</strong>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    backgroundColor: user.role === 'admin' ? '#e3f2fd' : user.role === 'moderator' ? '#fff3e0' : '#f5f5f5',
                    color: user.role === 'admin' ? '#1976d2' : user.role === 'moderator' ? '#f57c00' : '#666',
                  }}
                >
                  {user.role}
                </span>
                {!user.isActive && (
                  <span style={{ padding: '2px 8px', borderRadius: '12px', fontSize: '12px', backgroundColor: '#ffebee', color: '#c62828' }}>
                    Неактивен
                  </span>
                )}
              </div>

              <div style={{ color: '#666', fontSize: '14px', marginBottom: '5px' }}>
                {user.email}
              </div>

              {/* Bio с HTML */}
              <div
                style={{ fontSize: '13px', color: '#888' }}
                dangerouslySetInnerHTML={{ __html: user.bio }}
              />

              <div style={{ fontSize: '12px', color: '#aaa', marginTop: '5px' }}>
                Зарегистрирован: {formatDate(user.createdAt)}
              </div>
            </div>

            {/* Действия */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => console.log('Edit user:', user.id)}
                style={{
                  padding: '6px 12px',
                  border: '1px solid #1976d2',
                  borderRadius: '4px',
                  backgroundColor: 'transparent',
                  color: '#1976d2',
                  cursor: 'pointer',
                }}
              >
                Редактировать
              </button>
              <button
                onClick={() => handleDelete(user.id)}
                style={{
                  padding: '6px 12px',
                  border: '1px solid #c62828',
                  borderRadius: '4px',
                  backgroundColor: 'transparent',
                  color: '#c62828',
                  cursor: 'pointer',
                }}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          Пользователи не найдены
        </div>
      )}
    </div>
  )
}

export default UserList
