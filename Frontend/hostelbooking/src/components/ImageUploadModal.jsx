import { X, Upload, Image as ImageIcon, Trash2, CheckCircle2, Sparkles } from 'lucide-react'
import PropTypes from 'prop-types'
import { useState } from 'react'
import { uploadService } from '../api/services/uploadService'
import { motion, AnimatePresence } from 'framer-motion'

const ImageUploadModal = ({ isOpen, onClose, onImagesSelected, existingImages = [] }) => {
  const [selectedFiles, setSelectedFiles] = useState([])
  const [previews, setPreviews] = useState(existingImages)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  if (!isOpen) return null

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files)
    
    // Create preview URLs for selected files
    const newPreviews = files.map(file => ({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size
    }))

    setSelectedFiles([...selectedFiles, ...files])
    setPreviews([...previews, ...newPreviews])
  }

  const removeImage = (index) => {
    const newPreviews = previews.filter((_, i) => i !== index)
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setPreviews(newPreviews)
    setSelectedFiles(newFiles)
  }

  const handleUpload = async () => {
    setUploading(true)
    setUploadProgress(0)
    
    try {
      // Separate new files from existing images
      const newFiles = previews.filter(p => p.file).map(p => p.file)
      const existingImages = previews.filter(p => !p.file)
      
      let uploadedImages = [...existingImages]
      
      if (newFiles.length > 0) {
        setUploadProgress(30)
        
        // Upload all new files to backend using uploadService
        const response = await uploadService.uploadMultiple(newFiles)
        
        setUploadProgress(80)
        
        // Add metadata to uploaded images
        const processedImages = response.data.map(img => ({
          url: img.url,
          publicId: img.publicId,
          id: Date.now() + Math.random(),
          uploadedAt: new Date().toISOString()
        }))
        
        uploadedImages = [...uploadedImages, ...processedImages]
      }
      
      setUploadProgress(100)
      
      // Pass images to parent component
      onImagesSelected(uploadedImages)
      
      setTimeout(() => {
        setUploading(false)
        setUploadProgress(0)
        handleClose()
      }, 500)
    } catch (error) {
      console.error('Error uploading images:', error)
      setUploading(false)
      setUploadProgress(0)
      
      const errorMessage = error.response?.data?.message || error.message || 'Upload failed'
      alert(`Error uploading images!\n\n${errorMessage}\n\nPlease check:\n1. You are logged in\n2. Backend server is running\n3. Cloudinary is configured in backend`)
    }
  }

  const handleClose = () => {
    setSelectedFiles([])
    setPreviews(existingImages)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen px-4 py-6">
        {/* Background overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 transition-opacity"
          onClick={handleClose}
        />

        {/* Modal panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl max-w-2xl w-full z-10 max-h-[75vh] overflow-hidden border border-gray-200"
        >
          {/* Header with Gradient */}
          <div className="sticky top-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 px-4 py-2.5 flex justify-between items-center z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-white/20 backdrop-blur-sm rounded-lg">
                <ImageIcon className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-base font-bold text-white">Upload Images</h3>
            </div>
            <button
              onClick={handleClose}
              className="p-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-all"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="px-4 py-3 overflow-y-auto max-h-[calc(75vh-120px)] scrollbar-hide">
            {/* Upload Area */}
            <div className="mb-3">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Select Images
              </label>
              <div className="relative border-2 border-dashed border-purple-300 rounded-lg p-6 text-center hover:border-purple-500 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 transition-all cursor-pointer group">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6 text-purple-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700 mb-1">
                    Click to upload
                  </p>
                  <p className="text-xs text-gray-500 mb-2">
                    PNG, JPG, JPEG up to 5MB
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-xs font-semibold shadow-lg group-hover:shadow-xl transition-all">
                    <Upload className="w-3 h-3" />
                    Choose Files
                  </div>
                </label>
              </div>
            </div>

            {/* Image Previews */}
            <AnimatePresence>
              {previews.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      Selected ({previews.length})
                    </label>
                    <div className="px-2 py-0.5 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-xs font-bold">
                      {previews.length}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                    {previews.map((preview, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ delay: index * 0.05 }}
                        className="relative group"
                      >
                        <div className="aspect-square rounded-lg overflow-hidden border-2 border-purple-200 shadow-md group-hover:shadow-lg transition-all">
                          <img
                            src={preview.url}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-1 -right-1 p-1 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        {index === 0 && (
                          <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-bold rounded shadow-lg flex items-center gap-0.5">
                            <Sparkles className="w-2 h-2" />
                            1st
                          </div>
                        )}
                        <div className="absolute top-1 left-1 w-5 h-5 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[10px] font-bold text-purple-600">
                          {index + 1}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-purple-200">
                    <p className="text-xs text-gray-600 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-purple-600" />
                      First image will be the primary display
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {previews.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-6"
              >
                <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-purple-400" />
                </div>
                <p className="text-gray-500 font-medium text-xs">No images selected yet</p>
                <p className="text-xs text-gray-400 mt-0.5">Upload images to get started</p>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 px-5 py-3 flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold text-sm transition-all"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpload}
              disabled={previews.length === 0 || uploading}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-lg font-bold text-sm shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {uploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Uploading... {uploadProgress}%
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Add {previews.length} Image{previews.length !== 1 ? 's' : ''}
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Progress Bar */}
              {uploading && (
                <div className="absolute bottom-0 left-0 h-1 bg-white/30 rounded-full overflow-hidden" style={{ width: '100%' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                    className="h-full bg-white rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

ImageUploadModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onImagesSelected: PropTypes.func.isRequired,
  existingImages: PropTypes.array,
}

export default ImageUploadModal
