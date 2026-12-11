
import { useState } from 'react'
import data from '../data'
import Card from '../components/Card'
import Button from '../components/Button'

function Home() {
  const [extensions, setExtensions] = useState(data)
  const [filter, setFilter] = useState('All')

  function handleToggle(id) {
    const updatedExtensions = extensions.map((extension) => {
      if (extension.id === id) {
        return {
          id: extension.id,
          logo: extension.logo,
          name: extension.name,
          description: extension.description,
          isActive: !extension.isActive
        }
      }
      return extension
    })

    setExtensions(updatedExtensions)
  }

  function handleRemove(id) {
    const updatedExtensions = extensions.filter((extension) => {
      return extension.id !== id
    })

    setExtensions(updatedExtensions)
  }

  return (
    <div className="home">
      <div className="header">
        <h1>Extensions</h1>

        <div className="filters">
          <Button label="All" active={filter === 'All'} onClick={() => setFilter('All')} />
<Button label="Active" active={filter === 'Active'} onClick={() => setFilter('Active')} />
<Button label="Inactive" active={filter === 'Inactive'} onClick={() => setFilter('Inactive')} />
        </div>
      </div>

      <div className="extensions-list">
        {extensions
          .filter((extension) => {
            if (filter === 'Active') {
              return extension.isActive === true
            }

            if (filter === 'Inactive') {
              return extension.isActive === false
            }

            return true
          })
          .map((extension) => (
            <Card
              extension={extension}
              key={extension.id}
              onToggle={handleToggle}
              onRemove={handleRemove}
            />
          ))}
      </div>
    </div>
  )
}

export default Home
