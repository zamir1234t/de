// FooterMenu.tsx
import React, {  useState } from 'react';
import { Settings, User, LogOut, Moon, Sun, Bell, HelpCircle, X } from 'lucide-react';
import { useTheme } from '../context/context';
import './setting.css'
import Snowfall from 'react-snowfall'

interface FooterMenuProps {
  open: boolean;
  onSettingsClick: () => void;
}

const FooterMenu: React.FC<FooterMenuProps> = ({ open, onSettingsClick }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [showWave, setShowWave] = useState(false);

  const menuItems = [
    { icon: User, label: 'Профиль', onClick: () => console.log('Профиль') },
    { icon: Settings, label: 'Настройки', onClick: onSettingsClick },
    { icon: Bell, label: 'Уведомления', onClick: () => console.log('Уведомления') },
    { icon: HelpCircle, label: 'Помощь', onClick: () => console.log('Помощь') },
    { 
      icon: theme === 'light' ? Sun : Moon,
      label: theme === 'light' ? 'Темная тема' : 'Светлая тема',
      onClick: () => {
        // Активируем волну
        setShowWave(true);
        toggleTheme();
        // Удаляем волну через 1 секунду
        setTimeout(() => setShowWave(false), 1000);
      },
    },
    { icon: LogOut, label: 'Выйти', onClick: () => console.log('Выйти'), color: '#dc3545' },
  ];

  return (
    <>
    
      {showWave && <div className="theme-wave" />}
      
      {/* КНОПКА */}
      <div className='panel-footer' >
        <div 
          onClick={() => setIsDrawerOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: open ? 'flex-start' : 'center',
            cursor: 'pointer',
            padding: '12px',
            borderRadius: '8px',
            width: open ? 'auto' : '40px',
            height: '40px',
            transition: 'background-color 0.2s',
            backgroundColor: open ? 'rgba(0,0,0,0.05)' : '',
          }}
          title={!open ? "Настройки" : undefined}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = open ? 'rgba(0,0,0,0.05)' : '';
          }}
        >
          <Settings size={20} />
          {open && <span style={{ marginLeft: '12px' }}>Настройки</span>}
        </div>
      </div>

      {/* DRAWER */}
      {isDrawerOpen && (
        <>
          <div className='drawer'
          onClick={() => setIsDrawerOpen(false)}
        >

          </div>

          <div className='local-drawer'>
            <div className='drawer-header' >
              <h3 style={{ margin: 0, fontSize: '18px', color: '#333' }}>
                Настройки
              </h3>
              <button
                onClick={() => setIsDrawerOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className='drawer-content'>
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  onClick={item.onClick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    padding: '12px 20px',
                    color: item.color || '#333',
                    transition: 'background-color 0.2s',
                    fontSize: '15px',
                    borderLeft: '3px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8f9fa';
                    e.currentTarget.style.borderLeftColor = '#9730caff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderLeftColor = 'transparent';
                  }}
                >
                  <item.icon size={20} style={{ marginRight: '12px', opacity: 0.8 }} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          <div className="show" style={{color: 'red'}}>
              <Snowfall 
               snowflakeCount={200}
              />
          </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
};

export default FooterMenu;