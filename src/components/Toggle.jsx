
import Switch from 'react-switch'

function Toggle(props) {
  return (
    <Switch
      checked={props.isActive}
      onChange={props.onToggle}
    />
  )
}

export default Toggle
