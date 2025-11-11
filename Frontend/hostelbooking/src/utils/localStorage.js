// Utility functions for managing hostel data in local storage

const HOSTELS_KEY = 'hostels'
const HOSTEL_IMAGES_KEY = 'hostelImages'

// Get all hostels from local storage
export const getHostels = () => {
  try {
    const hostels = localStorage.getItem(HOSTELS_KEY)
    return hostels ? JSON.parse(hostels) : []
  } catch (error) {
    console.error('Error reading hostels from local storage:', error)
    return []
  }
}

// Get a single hostel by ID
export const getHostelById = (id) => {
  const hostels = getHostels()
  return hostels.find(hostel => hostel.id === id)
}

// Save a new hostel
export const saveHostel = (hostelData) => {
  try {
    const hostels = getHostels()
    const newHostel = {
      ...hostelData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    localStorage.setItem(HOSTELS_KEY, JSON.stringify([...hostels, newHostel]))
    return newHostel
  } catch (error) {
    console.error('Error saving hostel to local storage:', error)
    throw new Error('Failed to save hostel. Images might be too large.')
  }
}

// Update an existing hostel
export const updateHostel = (id, updatedData) => {
  try {
    const hostels = getHostels()
    const updatedHostels = hostels.map(hostel => 
      hostel.id === id 
        ? { ...hostel, ...updatedData, updatedAt: new Date().toISOString() }
        : hostel
    )
    localStorage.setItem(HOSTELS_KEY, JSON.stringify(updatedHostels))
    return updatedHostels.find(h => h.id === id)
  } catch (error) {
    console.error('Error updating hostel:', error)
    throw new Error('Failed to update hostel')
  }
}

// Delete a hostel
export const deleteHostel = (id) => {
  try {
    const hostels = getHostels()
    const filteredHostels = hostels.filter(hostel => hostel.id !== id)
    localStorage.setItem(HOSTELS_KEY, JSON.stringify(filteredHostels))
    return true
  } catch (error) {
    console.error('Error deleting hostel:', error)
    return false
  }
}

// Get all hostel images
export const getHostelImages = () => {
  try {
    const images = localStorage.getItem(HOSTEL_IMAGES_KEY)
    return images ? JSON.parse(images) : []
  } catch (error) {
    console.error('Error reading images from local storage:', error)
    return []
  }
}

// Clear all hostel data (use with caution)
export const clearAllHostels = () => {
  try {
    localStorage.removeItem(HOSTELS_KEY)
    localStorage.removeItem(HOSTEL_IMAGES_KEY)
    return true
  } catch (error) {
    console.error('Error clearing hostel data:', error)
    return false
  }
}

// Get local storage usage info
export const getStorageInfo = () => {
  try {
    const hostels = getHostels()
    const images = getHostelImages()
    
    // Calculate approximate size
    const hostelsSize = new Blob([JSON.stringify(hostels)]).size
    const imagesSize = new Blob([JSON.stringify(images)]).size
    const totalSize = hostelsSize + imagesSize
    
    return {
      hostelCount: hostels.length,
      imageCount: images.length,
      hostelsSize: (hostelsSize / 1024).toFixed(2) + ' KB',
      imagesSize: (imagesSize / 1024).toFixed(2) + ' KB',
      totalSize: (totalSize / 1024).toFixed(2) + ' KB',
      totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2) + ' MB'
    }
  } catch (error) {
    console.error('Error getting storage info:', error)
    return null
  }
}
