import { useState } from 'react'
import './App.css'

function App() {
  const [screen, setScreen] = useState('home');
  const [income, setIncome] = useState(80000);
  const [selectedExpenses, setSelectedExpenses] = useState<{ [key: string]: number }>({});

  const toggleExpense = (id: string, price: number) => {
    setSelectedExpenses(prev => {
      const newState = { ...prev };
      if (newState[id]) {
        delete newState[id];
      } else {
        newState[id] = price;
      }
      return newState;
    });
  };

  const totalExpenses = Object.values(selectedExpenses).reduce((acc, curr) => acc + curr, 0);
  const netProfit = income - totalExpenses;
  const yearlyForecast = netProfit * 12;

  return (
    <div className="app-wrapper">
      {screen === 'home' && (
        <div className="hero-container">
          <h1 className="main-title">
            <span className="white-text">Твое финансовое будущее</span>
            <span className="accent-blue">начинается здесь.</span>
          </h1>
          
          <p className="description">
            Управляй своими доходами, планируй расходы и строй <br /> 
            прогнозы на годы вперед с помощью умных алгоритмов Fin5.
          </p>

          <button className="btn-primary" onClick={() => setScreen('register')}>
            Создать прогноз <span>→</span>
          </button>

          {}
          <div className="hero-footer-text">
            <div className="mini-features">
              <span>✓ Без скрытых комиссий</span>
              <span>✓ Точные расчеты</span>
              <span>✓ Безопасно</span>
            </div>
          </div>
        </div>
      )}

      {screen === 'register' && (
        <div className="auth-container">
          <h2 className="auth-title-dark">Регистрация</h2>
          <div className="auth-card">
            <div className="input-vertical-group">
              <input type="text" placeholder="Ваше имя" />
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Пароль" />
            </div>
            <div className="btn-group-spaced">
              <button className="btn-secondary" onClick={() => setScreen('home')}>Назад</button>
              <button className="btn-primary-small" onClick={() => setScreen('income')}>Далее</button>
            </div>
          </div>
        </div>
      )}

      {screen === 'income' && (
        <div className="step-container">
          <div className="progress-bar"><div className="progress-fill" style={{width: '33%'}}></div></div>
          <div className="step-card">
             <h2 className="step-title">Ваш ежемесячный доход</h2>
             <div className="number-input">
               <button className="val-btn" onClick={() => setIncome(income + 5000)}>▲</button>
               <div className="value">{income.toLocaleString()} <span className="curr">с</span></div>
               <button className="val-btn" onClick={() => setIncome(income - 5000)}>▼</button>
             </div>
             <div className="btn-group-spaced">
               <button className="btn-secondary" onClick={() => setScreen('register')}>Назад</button>
               <button className="btn-primary-small" onClick={() => setScreen('expenses')}>Далее →</button>
             </div>
          </div>
        </div>
      )}

      {screen === 'expenses' && (
        <div className="step-container">
          <div className="progress-bar"><div className="progress-fill" style={{width: '66%'}}></div></div>
          <div className="step-card">
            <h2 className="step-title">На что вы тратите?</h2>
            <p className="total-counter">Выбрано: {totalExpenses.toLocaleString()} с</p>
            
            <div className="expense-scroll-area">
              {[
                { id: 'food', name: '🍴 Еда и продукты', price: 30000 },
                { id: 'rent', name: '🏠 Аренда и ЖКХ', price: 25000 },
                { id: 'transport', name: '🚗 Транспорт', price: 8000 },
                { id: 'fun', name: '🎬 Развлечения', price: 5000 },
                { id: 'health', name: '💊 Здоровье', price: 3000 },
                { id: 'clothes', name: '👕 Одежда', price: 10000 }
              ].map(item => (
                <label key={item.id} className={`expense-checkbox-item ${selectedExpenses[item.id] ? 'active' : ''}`}>
                  <input 
                    type="checkbox" 
                    checked={!!selectedExpenses[item.id]} 
                    onChange={() => toggleExpense(item.id, item.price)}
                  />
                  <span className="checkbox-custom"></span>
                  <span className="expense-name">{item.name}</span>
                  <strong className="expense-price">{item.price.toLocaleString()} с</strong>
                </label>
              ))}
            </div>

            <div className="btn-group-spaced">
              <button className="btn-secondary" onClick={() => setScreen('income')}>Назад</button>
              <button className="btn-primary-small" onClick={() => setScreen('dashboard')}>Итог</button>
            </div>
          </div>
        </div>
      )}

      {screen === 'dashboard' && (
        <div className="dashboard-container">
          <div className="stats-grid">
            <div className="stat-card border-red">
              <span className="stat-label">Всего расходов</span>
              <span className="stat-value">{totalExpenses.toLocaleString()} с</span>
            </div>
            <div className="stat-card border-blue">
              <span className="stat-label">Чистый остаток</span>
              <span className="stat-value">{netProfit.toLocaleString()} с</span>
            </div>
          </div>
          
          <div className="main-chart-card">
            <div className="chart-info">
              <h2 className="chart-title">Прогноз за 1 год</h2>
              <span className="total-value">{yearlyForecast.toLocaleString()} с</span>
            </div>
            <div className="chart-viz"><div className="blue-line"></div></div>
          </div>
          
          <button className="btn-secondary" style={{marginTop: '30px'}} onClick={() => {
            setSelectedExpenses({});
            setScreen('home');
          }}>Начать заново</button>
        </div>
      )}
    </div>
  )
}

export default App