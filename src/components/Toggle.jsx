
import Switch from 'react-switch'

function Toggle(props) {
  return (
    <Switch
      checked={props.isActive}
      onChange={props.onToggle}
      onColor="#e34b5f"
      offColor="#555665"
      uncheckedIcon={false}
      checkedIcon={false}
    />
  )
}

export default Toggle
