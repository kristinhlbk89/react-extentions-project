
import Toggle from './Toggle'

function Card(props) {
  return (
    <div>
      <img src={props.extension.logo} alt={props.extension.name} />
      <h2>{props.extension.name}</h2>
      <p>{props.extension.description}</p>

      <Toggle
        isActive={props.extension.isActive}
        onToggle={() => props.onToggle(props.extension.id)}
      />

      <button onClick={() => props.onRemove(props.extension.id)}>
        Remove
      </button>
    </div>
  )
}

export default Card
