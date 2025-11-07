'use client'

import { useState } from 'react'

type DSType = 'stack' | 'queue' | 'list' | 'tree'

export default function Home() {
  const [selectedDS, setSelectedDS] = useState<DSType>('stack')
  const [stackData, setStackData] = useState<string[]>([])
  const [queueData, setQueueData] = useState<string[]>([])
  const [listData, setListData] = useState<string[]>([])
  const [treeData, setTreeData] = useState<number[]>([])
  const [inputValue, setInputValue] = useState('')

  const handlePush = () => {
    if (!inputValue.trim()) return
    if (selectedDS === 'stack') {
      setStackData([...stackData, inputValue])
    } else if (selectedDS === 'queue') {
      setQueueData([...queueData, inputValue])
    } else if (selectedDS === 'list') {
      setListData([...listData, inputValue])
    } else if (selectedDS === 'tree') {
      const num = parseInt(inputValue)
      if (!isNaN(num)) {
        setTreeData([...treeData, num])
      }
    }
    setInputValue('')
  }

  const handlePop = () => {
    if (selectedDS === 'stack') {
      setStackData(stackData.slice(0, -1))
    } else if (selectedDS === 'queue') {
      setQueueData(queueData.slice(1))
    }
  }

  const handleRemove = (index: number) => {
    if (selectedDS === 'list') {
      setListData(listData.filter((_, i) => i !== index))
    } else if (selectedDS === 'tree') {
      setTreeData(treeData.filter((_, i) => i !== index))
    }
  }

  const handleClear = () => {
    if (selectedDS === 'stack') setStackData([])
    else if (selectedDS === 'queue') setQueueData([])
    else if (selectedDS === 'list') setListData([])
    else if (selectedDS === 'tree') setTreeData([])
  }

  const getCurrentData = () => {
    if (selectedDS === 'stack') return stackData
    if (selectedDS === 'queue') return queueData
    if (selectedDS === 'list') return listData
    if (selectedDS === 'tree') return treeData
    return []
  }

  const currentData = getCurrentData()

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '2rem',
          color: 'white'
        }}>
          <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 'bold' }}>
            Data Structures Visualizer
          </h1>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>
            Interactive visualization of common data structures
          </p>
        </div>

        <div style={{ padding: '2rem' }}>
          <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}>
            {(['stack', 'queue', 'list', 'tree'] as DSType[]).map((ds) => (
              <button
                key={ds}
                onClick={() => setSelectedDS(ds)}
                style={{
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  background: selectedDS === ds
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : '#f0f0f0',
                  color: selectedDS === ds ? 'white' : '#333',
                  transition: 'all 0.3s',
                  boxShadow: selectedDS === ds
                    ? '0 4px 15px rgba(102, 126, 234, 0.4)'
                    : 'none'
                }}
              >
                {ds}
              </button>
            ))}
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handlePush()}
              placeholder={`Enter value for ${selectedDS}`}
              style={{
                flex: '1',
                padding: '0.75rem',
                fontSize: '1rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                outline: 'none',
                transition: 'border 0.3s'
              }}
            />
            <button
              onClick={handlePush}
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 'bold',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                background: '#10b981',
                color: 'white',
                transition: 'all 0.3s'
              }}
            >
              {selectedDS === 'stack' ? 'Push' : selectedDS === 'queue' ? 'Enqueue' : 'Add'}
            </button>
            {(selectedDS === 'stack' || selectedDS === 'queue') && (
              <button
                onClick={handlePop}
                disabled={currentData.length === 0}
                style={{
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: currentData.length === 0 ? 'not-allowed' : 'pointer',
                  background: currentData.length === 0 ? '#ccc' : '#ef4444',
                  color: 'white',
                  transition: 'all 0.3s'
                }}
              >
                {selectedDS === 'stack' ? 'Pop' : 'Dequeue'}
              </button>
            )}
            <button
              onClick={handleClear}
              disabled={currentData.length === 0}
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 'bold',
                border: 'none',
                borderRadius: '10px',
                cursor: currentData.length === 0 ? 'not-allowed' : 'pointer',
                background: currentData.length === 0 ? '#ccc' : '#f59e0b',
                color: 'white',
                transition: 'all 0.3s'
              }}
            >
              Clear
            </button>
          </div>

          <div style={{
            minHeight: '300px',
            background: '#f9fafb',
            borderRadius: '15px',
            padding: '2rem',
            border: '2px dashed #e0e0e0'
          }}>
            {currentData.length === 0 ? (
              <div style={{
                textAlign: 'center',
                color: '#999',
                fontSize: '1.2rem',
                paddingTop: '5rem'
              }}>
                No data yet. Add some values to visualize the {selectedDS}!
              </div>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: selectedDS === 'stack' ? 'column-reverse' :
                              selectedDS === 'queue' ? 'row' :
                              selectedDS === 'list' ? 'row' : 'row',
                gap: '1rem',
                alignItems: selectedDS === 'stack' ? 'center' :
                           selectedDS === 'tree' ? 'flex-start' : 'center',
                flexWrap: selectedDS === 'tree' ? 'wrap' : 'nowrap',
                justifyContent: selectedDS === 'queue' ? 'flex-start' : 'center'
              }}>
                {currentData.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      position: 'relative',
                      padding: '1.5rem 2rem',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      borderRadius: '12px',
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                      minWidth: selectedDS === 'tree' ? '80px' : '100px',
                      textAlign: 'center',
                      animation: 'slideIn 0.3s ease-out'
                    }}
                  >
                    {item}
                    {(selectedDS === 'list' || selectedDS === 'tree') && (
                      <button
                        onClick={() => handleRemove(index)}
                        style={{
                          position: 'absolute',
                          top: '-8px',
                          right: '-8px',
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          border: 'none',
                          background: '#ef4444',
                          color: 'white',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        ×
                      </button>
                    )}
                    {index === 0 && selectedDS === 'stack' && (
                      <div style={{
                        position: 'absolute',
                        bottom: '-30px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '0.8rem',
                        color: '#667eea',
                        fontWeight: 'normal'
                      }}>
                        ← TOP
                      </div>
                    )}
                    {index === 0 && selectedDS === 'queue' && (
                      <div style={{
                        position: 'absolute',
                        top: '-30px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '0.8rem',
                        color: '#667eea',
                        fontWeight: 'normal',
                        whiteSpace: 'nowrap'
                      }}>
                        FRONT →
                      </div>
                    )}
                    {index === currentData.length - 1 && selectedDS === 'queue' && (
                      <div style={{
                        position: 'absolute',
                        bottom: '-30px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '0.8rem',
                        color: '#667eea',
                        fontWeight: 'normal',
                        whiteSpace: 'nowrap'
                      }}>
                        ← REAR
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: '#f0f9ff',
            borderRadius: '10px',
            border: '2px solid #bae6fd'
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#0369a1' }}>
              {selectedDS.toUpperCase()} Info:
            </h3>
            <p style={{ margin: 0, color: '#0c4a6e' }}>
              {selectedDS === 'stack' && 'LIFO (Last In First Out) - Elements are added and removed from the top'}
              {selectedDS === 'queue' && 'FIFO (First In First Out) - Elements are added at the rear and removed from the front'}
              {selectedDS === 'list' && 'Linear collection - Elements can be added or removed from any position'}
              {selectedDS === 'tree' && 'Hierarchical structure - Elements are organized in a tree-like structure'}
            </p>
            <p style={{ margin: '0.5rem 0 0 0', color: '#0c4a6e', fontWeight: 'bold' }}>
              Current size: {currentData.length}
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}
