
import Toggle from './Toggle'

function Card(props) {
  return (
    <div className="card">
      <img src={props.extension.logo} alt={props.extension.name} />
      <h2>{props.extension.name}</h2>
      <p>{props.extension.description}</p>

      <div className="card-buttons">
        <button onClick={() => props.onRemove(props.extension.id)}>
          Remove
        </button>

        <Toggle
          isActive={props.extension.isActive}
          onToggle={() => props.onToggle(props.extension.id)}
        />
      </div>
    </div>
  )
}

export default Card
