// MenuItem.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';

interface MenuItemProps {
  to: string;
  index: number;
  activeIndex: number;
  icon: LucideIcon;
  label: string;
  open: boolean;
  onClick: (index: number) => void;
}

const MenuItem: React.FC<MenuItemProps> = ({
  to,
  index,
  activeIndex,
  icon: Icon,
  label,
  open,
  onClick
}) => {
  const isActive = activeIndex === index;
  
  const itemStyle: React.CSSProperties = {
    transition: "0.3s",
    cursor: "pointer",
    borderRadius: "5px",
    marginTop: open && index > 0 ? "5px" : "0",
    marginBottom: !open && index > 0 ? "5px" : "0",
    width: "100%",
    display: "flex",
    alignItems: "center",  

  };

  return (
    <Link 
      to={to} 
      style={{ textDecoration: 'none' }}
      title={!open ? label : undefined}
    >
      <div 
        className={`menu-item ${isActive ? 'active' : ''}`}
        onClick={() => onClick(index)}
        style={itemStyle}
      >
        <Icon className="house m-1" size={20} />
        {open && <p className="m-1" style={{ margin: 0 }}>{label}</p>}
      </div>
    </Link>
  );
};

export default MenuItem;