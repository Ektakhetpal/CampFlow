function Card({ children, className = '', hover = true }) {
  return (
    <div className={`bg-white rounded-2xl shadow-soft ${hover ? 'hover:shadow-hover hover:-translate-y-1' : ''} transition-all duration-300 overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

export default Card;