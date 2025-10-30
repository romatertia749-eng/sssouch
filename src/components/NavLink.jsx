function NavLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-amber-900 hover:text-amber-700 font-medium transition-colors"
    >
      {children}
    </button>
  )
}

export default NavLink

