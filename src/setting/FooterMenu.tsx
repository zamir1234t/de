import React, { useState } from 'react';
import { Settings,   Moon, Sun,  HelpCircle, X,  WifiSync , Power} from 'lucide-react';
import { useTheme } from '../context/context';
import './setting.css'




interface FooterMenuProps {
  open: boolean;
  onStopSnow:() => void
  onStartSnow: () => void
}

const FooterMenu: React.FC<FooterMenuProps> = ({ open, onStopSnow, onStartSnow }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [showWave, setShowWave] = useState(false);

   const resets = () => {
    const confirmed = window.confirm(
      'Подтвердите сброс\n\nВы уверены, что хотите сбросить настройки?'
    );
    if (confirmed) {
      localStorage.clear();
      window.location.reload();
    }
  }

  
  const menuItems = [
    { icon: HelpCircle, label: 'Помощь', onClick: () => console.log('Помощь') },
    { icon: WifiSync, label: 'Сбросить настройки', onClick: resets, color: '#ffc107' },
    { icon: X, label: 'Отключить снег', onClick: () => { onStopSnow(); }, },
    { icon: Power, label: 'включить снег', onClick: () => { onStartSnow(); }, },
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
   
  ];
  
 
  return (
    <>
    
      {showWave && <div className="theme-wave" />}
      
      {/* КНОПКА */}
      <div className={`panel-footer ${theme}`} >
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

            <div className={`drawer-content ${theme}`} >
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