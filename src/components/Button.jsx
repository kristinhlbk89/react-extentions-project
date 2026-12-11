
function Button(props) {
  return (
    <button
      className={props.active ? 'filter-button selected' : 'filter-button'}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  )
}

export default Button
