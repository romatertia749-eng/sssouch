function MobileNavLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="block w-full text-left text-amber-900 hover:text-amber-700 font-medium py-2"
    >
      {children}
    </button>
  )
}

export default MobileNavLink

