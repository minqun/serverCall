import { useState } from 'react'
import { Button, ConfigProvider, theme, Card } from 'antd';

function App() {
  const [count, setCount] = useState(0)

  return (
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-8 text-blue-600">Admin Panel</h1>
        
        <Card title="Tech Stack Demo" className="w-96 shadow-lg">
          <div className="space-y-4">
            <p className="text-gray-600">
              <span className="font-semibold text-black">React:</span> 19.2.0
            </p>
            <p className="text-gray-600">
              <span className="font-semibold text-black">UI:</span> Ant Design + Tailwind CSS
            </p>
            <p className="text-gray-600">
              <span className="font-semibold text-black">Style:</span> Sass Support
            </p>
            
            <div className="pt-4 border-t border-gray-100">
              <Button type="primary" block onClick={() => setCount((count) => count + 1)}>
                Count is {count}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </ConfigProvider>
  )
}

export default App
