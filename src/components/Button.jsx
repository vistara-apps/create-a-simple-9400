import './Button.css'

function Button({ value, onClick, isWide, isTall, isOperator, isClear }) {
  const handleClick = () => {
    onClick(value)
  }

  const className = `button ${isWide ? 'wide' : ''} ${isTall ? 'tall' : ''} ${isOperator ? 'operator' : ''} ${isClear ? 'clear' : ''}`

  return (
    <button className={className} onClick={handleClick}>
      {value}
    </button>
  )
}

export default Button