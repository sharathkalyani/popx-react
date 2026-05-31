function Button({ text, bgColor, color = '#fff', onClick }) {
  return (
    <button
      className="custom-btn"
      style={{ background: bgColor, color }}
      onClick={onClick}
    >
      {text}
    </button>
  )
}

export default Button
