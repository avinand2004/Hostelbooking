import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { X, Upload, FileText, CheckCircle, AlertCircle, Loader, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { documentService } from '../api/services/documentService'
import { uploadService } from '../api/services/uploadService'

const DocumentUploadModal = ({ isOpen, onClose, onSuccess }) => {
  const { userInfo } = useSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [documents, setDocuments] = useState({ studentId: null, bonafide: null, govtId: null, propertyProof: null })
  const [previews, setPreviews] = useState({ studentId: null, bonafide: null, govtId: null, propertyProof: null })
  const [uploadProgress, setUploadProgress] = useState('')

  useEffect(() => {
    if (!isOpen) {
      setDocuments({ studentId: null, bonafide: null, govtId: null, propertyProof: null })
      setPreviews({ studentId: null, bonafide: null, govtId: null, propertyProof: null })
      setError('')
      setSuccess('')
      setUploadProgress('')
    }
  }, [isOpen])

  const handleFileChange = (e, docType) => {
    const file = e.target.files[0]
    if (!file) return
    setError('')

    if (file.size > 5 * 1024 * 1024) {
      setError(`File too large: ${(file.size / (1024 * 1024)).toFixed(2)}MB (max 5MB)`)
      e.target.value = ''
      return
    }

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
    if (!allowedTypes.includes(file.type)) {
      setError(`Invalid file type. Only JPG, PNG, PDF allowed.`)
      e.target.value = ''
      return
    }

    setDocuments(prev => ({ ...prev, [docType]: file }))
    
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => setPreviews(prev => ({ ...prev, [docType]: reader.result }))
      reader.onerror = () => setError('Failed to read file')
      reader.readAsDataURL(file)
    } else {
      setPreviews(prev => ({ ...prev, [docType]: 'pdf' }))
    }
  }

  const handleRemoveFile = (docType) => {
    setDocuments(prev => ({ ...prev, [docType]: null }))
    setPreviews(prev => ({ ...prev, [docType]: null }))
    setError('')
  }

  const uploadFile = async (file) => {
    const formData = new FormData()
    formData.append('image', file)
    const response = await uploadService.uploadFile(formData)
    if (!response?.url) throw new Error('Invalid response')
    return { url: response.url, publicId: response.publicId }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    setUploading(true)

    try {
      const isStudent = userInfo.role === 'student'
      if ((isStudent && (!documents.studentId || !documents.bonafide || !documents.govtId)) || 
          (!isStudent && (!documents.govtId || !documents.propertyProof))) {
        setError('Please upload all required documents')
        setLoading(false)
        setUploading(false)
        return
      }

      const uploadedDocs = {}
      const files = [
        documents.studentId && { type: 'studentId', file: documents.studentId, label: 'Student ID' },
        documents.bonafide && { type: 'bonafide', file: documents.bonafide, label: 'Bonafide' },
        documents.govtId && { type: 'govtId', file: documents.govtId, label: 'Govt ID' },
        documents.propertyProof && { type: 'propertyProof', file: documents.propertyProof, label: 'Property' }
      ].filter(Boolean)

      for (let i = 0; i < files.length; i++) {
        const { type, file, label } = files[i]
        setUploadProgress(`Uploading ${label} (${i + 1}/${files.length})...`)
        uploadedDocs[type] = await uploadFile(file)
      }

      setUploading(false)
      await documentService.uploadDocuments(uploadedDocs)
      setSuccess('Documents uploaded successfully!')
      setTimeout(() => { onSuccess?.(); onClose() }, 2000)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Upload failed')
      setUploading(false)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4 overflow-y-auto lg:overflow-hidden">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl sm:rounded-2xl max-w-xl w-full my-auto border border-white/20 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 p-3 sm:p-4 rounded-t-xl sm:rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white/20 rounded-lg">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">Document Upload</h2>
                  <p className="text-white/80 text-xs">Verify your identity</p>
                </div>
              </div>
              <button onClick={onClose} className="text-white hover:bg-white/20 rounded-lg p-1.5 transition-colors" disabled={loading}>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit} className="p-3 sm:p-4">
            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-2 p-2 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-300 text-xs">{error}</p>
              </motion.div>
            )}

            {success && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-2 p-2 bg-green-500/10 border border-green-500/30 rounded-lg flex items-start gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0 mt-0.5" />
                <p className="text-green-300 text-xs">{success}</p>
              </motion.div>
            )}

            <div className="mb-2 p-2 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <p className="text-xs text-white/70">
                {userInfo?.role === 'student' ? '• Student ID • Bonafide • Govt ID' : '• Govt ID • Property Proof'} | Max 5MB
              </p>
            </div>

            {/* Upload Fields */}
            <div className="space-y-2">
              {userInfo?.role === 'student' && (
                <>
                  <DocField label="Student ID" required file={documents.studentId} preview={previews.studentId} onChange={(e) => handleFileChange(e, 'studentId')} onRemove={() => handleRemoveFile('studentId')} disabled={loading} />
                  <DocField label="Bonafide" required file={documents.bonafide} preview={previews.bonafide} onChange={(e) => handleFileChange(e, 'bonafide')} onRemove={() => handleRemoveFile('bonafide')} disabled={loading} />
                </>
              )}
              <DocField label="Government ID" required file={documents.govtId} preview={previews.govtId} onChange={(e) => handleFileChange(e, 'govtId')} onRemove={() => handleRemoveFile('govtId')} disabled={loading} />
              {userInfo?.role === 'owner' && (
                <DocField label="Property Proof" required file={documents.propertyProof} preview={previews.propertyProof} onChange={(e) => handleFileChange(e, 'propertyProof')} onRemove={() => handleRemoveFile('propertyProof')} disabled={loading} />
              )}
            </div>

            {uploading && (
              <div className="mt-2 p-2 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center gap-2">
                <Loader className="w-3.5 h-3.5 text-blue-400 animate-spin" />
                <p className="text-xs text-blue-300">{uploadProgress || 'Uploading...'}</p>
              </div>
            )}

            <div className="mt-2 flex gap-2">
              <button type="button" onClick={onClose} className="flex-1 px-3 py-2 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-colors text-xs font-semibold" disabled={loading}>
                Cancel
              </button>
              <button type="submit" className="flex-1 px-3 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg hover:from-cyan-600 hover:to-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 text-xs font-semibold" disabled={loading}>
                {loading ? <><Loader className="w-3.5 h-3.5 animate-spin" />Uploading</> : <><Upload className="w-3.5 h-3.5" />Submit</>}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

const DocField = ({ label, required, file, preview, onChange, onRemove, disabled }) => (
  <div className="border border-white/10 rounded-lg p-2 hover:border-cyan-400/30 transition-colors bg-white/5">
    <label className="block mb-1">
      <span className="text-xs font-semibold text-white">{label} {required && <span className="text-red-400">*</span>}</span>
    </label>
    <div className="flex items-center gap-2">
      <label className="flex-1 cursor-pointer">
        <div className="border-2 border-dashed border-white/20 rounded-lg p-1.5 hover:border-cyan-400/50 transition-colors">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              {file ? <CheckCircle className="w-3 h-3 text-white" /> : <Upload className="w-3 h-3 text-white" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">{file ? file.name : 'Choose file'}</p>
              <p className="text-xs text-white/50">{file ? `${(file.size / 1024).toFixed(1)} KB` : 'Max 5MB'}</p>
            </div>
          </div>
        </div>
        <input type="file" className="hidden" accept="image/jpeg,image/jpg,image/png,application/pdf" onChange={onChange} disabled={disabled} />
      </label>
      {file && (
        <div className="flex items-center gap-1">
          {preview && preview !== 'pdf' && (
            <div className="w-12 h-12 border border-white/20 rounded-lg overflow-hidden flex-shrink-0">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
          {preview === 'pdf' && (
            <div className="w-12 h-12 border border-white/20 rounded-lg flex items-center justify-center bg-red-500/10 flex-shrink-0">
              <FileText className="w-4 h-4 text-red-400" />
            </div>
          )}
          <button type="button" onClick={onRemove} disabled={disabled} className="p-1 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Remove">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  </div>
)

export default DocumentUploadModal
