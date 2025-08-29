import Button from './Button'
import './ButtonGrid.css'

function ButtonGrid({ onButtonClick }) {
  const buttons = [
    ['C', '÷', '×', '-'],
    ['7', '8', '9', '+'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '='],
    ['0', '0', '.', '=']
  ]

  return (
    <div className="button-grid">
      {buttons.map((row, rowIndex) => (
        <div key={rowIndex} className="button-row">
          {row.map((button, buttonIndex) => {
            const isWide = (rowIndex === 4 && buttonIndex === 0) || (rowIndex === 4 && buttonIndex === 1)
            const isTall = (rowIndex === 1 && buttonIndex === 3) || (rowIndex === 3 && buttonIndex === 3) || (rowIndex === 4 && buttonIndex === 3)
            const isOperator = ['+', '-', '×', '÷', '='].includes(button)
            const isClear = button === 'C'
            
            if (isWide && buttonIndex === 1) return null // Skip second "0" button
            if (isTall && rowIndex !== 1 && rowIndex !== 3) return null // Skip duplicate tall buttons
            
            return (
              <Button
                key={`${rowIndex}-${buttonIndex}`}
                value={button}
                onClick={onButtonClick}
                isWide={isWide}
                isTall={isTall}
                isOperator={isOperator}
                isClear={isClear}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default ButtonGrid