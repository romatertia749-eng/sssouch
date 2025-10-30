function Notification({ message }) {
  return (
    <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-slide-in">
      {message}
    </div>
  )
}

export default Notification

