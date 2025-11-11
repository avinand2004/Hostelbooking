import { useState } from 'react'
import { X, Upload, ImageIcon, Trash2 } from 'lucide-react'
import PropTypes from 'prop-types'
import ImageUploadModal from './ImageUploadModal'

const HostelViewModal = ({ isOpen, onClose, hostel, onUpdateImages }) => {
  const [selectedImageTab, setSelectedImageTab] = useState('hostel')
  const [selectedRoomType, setSelectedRoomType] = useState(null)
  const [showImageUpload, setShowImageUpload] = useState(false)
  const [currentUploadType, setCurrentUploadType] = useState(null) // 'hostel' or room type name
  const [draggedImage, setDraggedImage] = useState(null)
  const [isDragOver, setIsDragOver] = useState(false)

  if (!isOpen || !hostel) return null

  const handleUploadClick = (type) => {
    setCurrentUploadType(type)
    setShowImageUpload(true)
  }

  const handleImagesSelected = (images) => {
    if (onUpdateImages) {
      onUpdateImages(hostel._id, currentUploadType, images)
    }
    setShowImageUpload(false)
    setCurrentUploadType(null)
  }

  const handleSetPrimary = (imageIndex, imageType) => {
    if (onUpdateImages) {
      let updatedImages
      
      if (imageType === 'hostel') {
        updatedImages = [...(hostel.images || [])]
        // Reset all isPrimary flags
        updatedImages.forEach(img => img.isPrimary = false)
        // Set the clicked image as primary
        if (updatedImages[imageIndex]) {
          updatedImages[imageIndex].isPrimary = true
        }
      } else {
        // Room type images
        updatedImages = [...(hostel.roomTypePricing[imageType]?.images || [])]
        // Reset all isPrimary flags
        updatedImages.forEach(img => img.isPrimary = false)
        // Set the clicked image as primary
        if (updatedImages[imageIndex]) {
          updatedImages[imageIndex].isPrimary = true
        }
      }
      
      onUpdateImages(hostel._id, imageType, updatedImages)
    }
  }

  const handleDeleteImage = (imageIndex, imageType) => {
    if (onUpdateImages) {
      let updatedImages
      
      if (imageType === 'hostel') {
        updatedImages = [...(hostel.images || [])]
        updatedImages.splice(imageIndex, 1)
        
        // If we deleted the primary image, set the first remaining image as primary
        if (updatedImages.length > 0 && !updatedImages.some(img => img.isPrimary)) {
          updatedImages[0].isPrimary = true
        }
      } else {
        // Room type images
        updatedImages = [...(hostel.roomTypePricing[imageType]?.images || [])]
        updatedImages.splice(imageIndex, 1)
        
        // If we deleted the primary image, set the first remaining image as primary
        if (updatedImages.length > 0 && !updatedImages.some(img => img.isPrimary)) {
          updatedImages[0].isPrimary = true
        }
      }
      
      onUpdateImages(hostel._id, imageType, updatedImages)
    }
  }

  const handleDragStart = (e, imageIndex, imageType) => {
    setDraggedImage({ index: imageIndex, type: imageType })
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setDraggedImage(null)
    setIsDragOver(false)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    // Only set isDragOver to false if we're leaving the drop zone entirely
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    
    if (draggedImage) {
      handleDeleteImage(draggedImage.index, draggedImage.type)
      setDraggedImage(null)
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 py-6">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="relative bg-white rounded-lg shadow-xl max-w-6xl w-full z-10 max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center z-10">
            <h3 className="text-xl font-bold text-gray-900">{hostel.name}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="px-6 py-4">
            {/* Drag to Delete Zone */}
            {draggedImage && (
              <div 
                className={`fixed top-4 right-4 p-4 rounded-lg border-2 border-dashed transition-all z-50 ${
                  isDragOver 
                    ? 'bg-red-100 border-red-500 text-red-700' 
                    : 'bg-red-50 border-red-300 text-red-600'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="flex items-center gap-2">
                  <Trash2 className="w-5 h-5" />
                  <span className="font-medium">
                    {isDragOver ? 'Drop to Delete' : 'Drag Here to Delete'}
                  </span>
                </div>
              </div>
            )}

            {/* Images Section - Full Width */}
            <div>
              {/* Image Tabs */}
              <div className="flex justify-between items-center mb-4 border-b">
                <div className="flex">
                  <button
                    onClick={() => setSelectedImageTab('hostel')}
                    className={`px-4 py-2 font-medium text-sm ${
                      selectedImageTab === 'hostel'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Hostel Images ({hostel.images?.length || 0})
                  </button>
                  {hostel.roomTypePricing && Object.keys(hostel.roomTypePricing).length > 0 && (
                    <button
                      onClick={() => {
                        setSelectedImageTab('rooms')
                        if (!selectedRoomType) {
                          setSelectedRoomType(Object.keys(hostel.roomTypePricing)[0])
                        }
                      }}
                      className={`px-4 py-2 font-medium text-sm ${
                        selectedImageTab === 'rooms'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Room Images
                    </button>
                  )}
                </div>
              </div>

              {/* Main Image Display */}
              <div className="h-96 bg-gray-200 rounded-lg mb-4 relative">
                {selectedImageTab === 'hostel' ? (
                  hostel.images?.[0]?.url ? (
                    <>
                      <img src={hostel.images.find(img => img.isPrimary)?.url || hostel.images[0].url} alt={hostel.name} className="w-full h-full object-cover rounded-lg" />
                      <div className="absolute top-2 left-2 px-2 py-1 bg-blue-600 text-white text-xs rounded">
                        Primary Image
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                      <ImageIcon className="w-16 h-16 mb-2" />
                      <p>No Hostel Images</p>
                      <button
                        onClick={() => handleUploadClick('hostel')}
                        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                      >
                        Upload First Image
                      </button>
                    </div>
                  )
                ) : (
                  selectedRoomType && hostel.roomTypePricing[selectedRoomType]?.images?.[0]?.url ? (
                    <>
                      <img 
                        src={hostel.roomTypePricing[selectedRoomType].images.find(img => img.isPrimary)?.url || hostel.roomTypePricing[selectedRoomType].images[0].url} 
                        alt={`${selectedRoomType} room`} 
                        className="w-full h-full object-cover rounded-lg" 
                      />
                      <div className="absolute top-2 left-2 px-2 py-1 bg-blue-600 text-white text-xs rounded">
                        Primary Image
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                      <ImageIcon className="w-16 h-16 mb-2" />
                      <p>No {selectedRoomType} Room Images</p>
                      <button
                        onClick={() => handleUploadClick(selectedRoomType)}
                        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                      >
                        Upload First Image
                      </button>
                    </div>
                  )
                )}
              </div>

              {/* Room Type Selector for Room Images */}
              {selectedImageTab === 'rooms' && hostel.roomTypePricing && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(hostel.roomTypePricing).map((roomType) => (
                      <button
                        key={roomType}
                        onClick={() => setSelectedRoomType(roomType)}
                        className={`px-3 py-1 text-sm rounded-full ${
                          selectedRoomType === roomType
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {roomType} ({hostel.roomTypePricing[roomType]?.images?.length || 0})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Image Gallery */}
              {selectedImageTab === 'hostel' && hostel.images?.length > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-sm text-gray-600">Click to set primary • Drag to delete zone or use red badges</p>
                    <button
                      onClick={() => {
                        if (confirm('Delete all hostel images?')) {
                          onUpdateImages && onUpdateImages(hostel._id, 'hostel', [])
                        }
                      }}
                      className="p-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                      title="Delete all hostel images"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {hostel.images.map((img, idx) => (
                      <div 
                        key={idx} 
                        className="aspect-square relative group"
                      >
                        <img 
                          src={img.url} 
                          alt="" 
                          draggable="true"
                          onDragStart={(e) => handleDragStart(e, idx, 'hostel')}
                          onDragEnd={handleDragEnd}
                          className={`w-full h-full object-cover rounded-lg transition-all cursor-move ${
                            img.isPrimary 
                              ? 'ring-4 ring-blue-500 ring-offset-2' 
                              : 'hover:ring-2 hover:ring-blue-300 hover:ring-offset-1'
                          } ${draggedImage?.index === idx && draggedImage?.type === 'hostel' ? 'opacity-50' : ''}`}
                          onClick={() => handleSetPrimary(idx, 'hostel')}
                        />
                        
                        {/* Primary Badge */}
                        {img.isPrimary && (
                          <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-blue-600 text-white text-xs rounded">
                            Primary
                          </div>
                        )}
                        

                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedImageTab === 'rooms' && selectedRoomType && hostel.roomTypePricing[selectedRoomType]?.images?.length > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-sm text-gray-600">Click to set primary • Drag to delete zone or use red badges</p>
                    <button
                      onClick={() => {
                        if (confirm(`Delete all ${selectedRoomType} room images?`)) {
                          onUpdateImages && onUpdateImages(hostel._id, selectedRoomType, [])
                        }
                      }}
                      className="p-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                      title={`Delete all ${selectedRoomType} room images`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {hostel.roomTypePricing[selectedRoomType].images.map((img, idx) => (
                      <div 
                        key={idx} 
                        className="aspect-square relative group"
                      >
                        <img 
                          src={img.url} 
                          alt="" 
                          draggable="true"
                          onDragStart={(e) => handleDragStart(e, idx, selectedRoomType)}
                          onDragEnd={handleDragEnd}
                          className={`w-full h-full object-cover rounded-lg transition-all cursor-move ${
                            img.isPrimary 
                              ? 'ring-4 ring-blue-500 ring-offset-2' 
                              : 'hover:ring-2 hover:ring-blue-300 hover:ring-offset-1'
                          } ${draggedImage?.index === idx && draggedImage?.type === selectedRoomType ? 'opacity-50' : ''}`}
                          onClick={() => handleSetPrimary(idx, selectedRoomType)}
                        />
                        
                        {/* Primary Badge */}
                        {img.isPrimary && (
                          <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-blue-600 text-white text-xs rounded">
                            Primary
                          </div>
                        )}
                        

                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty State for No Images */}
              {selectedImageTab === 'hostel' && (!hostel.images || hostel.images.length === 0) && (
                <div className="text-center py-12">
                  <ImageIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 mb-4">No hostel images uploaded yet</p>
                  <button
                    onClick={() => handleUploadClick('hostel')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Upload Hostel Images
                  </button>
                </div>
              )}

              {selectedImageTab === 'rooms' && selectedRoomType && (!hostel.roomTypePricing[selectedRoomType]?.images || hostel.roomTypePricing[selectedRoomType].images.length === 0) && (
                <div className="text-center py-12">
                  <ImageIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 mb-4">No {selectedRoomType} room images uploaded yet</p>
                  <button
                    onClick={() => handleUploadClick(selectedRoomType)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Upload {selectedRoomType} Images
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Image Upload Modal */}
      <ImageUploadModal
        isOpen={showImageUpload}
        onClose={() => {
          setShowImageUpload(false)
          setCurrentUploadType(null)
        }}
        onImagesSelected={handleImagesSelected}
        existingImages={
          currentUploadType === 'hostel' 
            ? (hostel.images || [])
            : (hostel.roomTypePricing?.[currentUploadType]?.images || [])
        }
      />
    </div>
  )
}

HostelViewModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  hostel: PropTypes.object,
  onUpdateImages: PropTypes.func,
}

export default HostelViewModal