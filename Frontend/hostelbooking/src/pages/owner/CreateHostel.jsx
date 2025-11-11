import { Link, useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik'
import { hostelSchema } from '../../utils/validationSchemas'
import { useCreateHostel } from '../../hooks/useHostels'
import { motion } from 'framer-motion'
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  Users, 
  FileText, 
  Plus, 
  X, 
  Save, 
  ArrowLeft,
  Home,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import Layout from '../../components/Layout'

const CreateHostel = () => {
  const navigate = useNavigate()
  const createHostel = useCreateHostel()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link 
              to="/owner/hostels"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors mb-4 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back to Hostels</span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl shadow-lg">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  Add New Property
                </h1>
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                  Fill in the details to list your hostel
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200 overflow-hidden"
          >
            <Formik
              initialValues={{
                name: '',
                city: '',
                address: '',
                price: '',
                advanceAmount: '',
                genderType: 'male',
                description: '',
                totalRooms: '',
                availableRooms: '',
                facilities: [''],
                rules: [''],
                images: [],
                roomTypes: [],
              }}
              validationSchema={hostelSchema}
              onSubmit={(values) => {
                const cleanedValues = {
                  ...values,
                  facilities: values.facilities.filter(f => f.trim()),
                  rules: values.rules.filter(r => r.trim()),
                }
                createHostel.mutate(cleanedValues, {
                  onSuccess: () => navigate('/owner/hostels'),
                })
              }}
            >
              {({ values, isSubmitting, errors, touched }) => (
                <Form className="p-8 space-y-8">
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6"
                  >
                    {/* Basic Information Section */}
                    <motion.div variants={itemVariants} className="space-y-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                          <Home className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Basic Information</h2>
                      </div>

                      {/* Hostel Name */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Hostel Name</label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                          <Field 
                            name="name" 
                            placeholder="Enter hostel name"
                            className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl transition-all focus:outline-none ${
                              errors.name && touched.name 
                                ? 'border-red-300 focus:border-red-500 bg-red-50' 
                                : 'border-gray-200 focus:border-purple-500 focus:bg-purple-50/30'
                            }`}
                          />
                          {!errors.name && touched.name && values.name && (
                            <CheckCircle2 className="absolute right-3 top-3 text-green-500 w-5 h-5" />
                          )}
                        </div>
                        <ErrorMessage name="name" component="div" className="text-red-600 text-sm mt-1 flex items-center gap-1">
                          {msg => <><AlertCircle className="w-3 h-3" />{msg}</>}
                        </ErrorMessage>
                      </div>

                      {/* City & Gender Type */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                            <Field 
                              name="city" 
                              placeholder="Enter city"
                              className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl transition-all focus:outline-none ${
                                errors.city && touched.city 
                                  ? 'border-red-300 focus:border-red-500 bg-red-50' 
                                  : 'border-gray-200 focus:border-purple-500 focus:bg-purple-50/30'
                              }`}
                            />
                            {!errors.city && touched.city && values.city && (
                              <CheckCircle2 className="absolute right-3 top-3 text-green-500 w-5 h-5" />
                            )}
                          </div>
                          <ErrorMessage name="city" component="div" className="text-red-600 text-sm mt-1 flex items-center gap-1">
                            {msg => <><AlertCircle className="w-3 h-3" />{msg}</>}
                          </ErrorMessage>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Gender Type</label>
                          <div className="relative">
                            <Users className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                            <Field 
                              as="select" 
                              name="genderType" 
                              className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-purple-50/30 transition-all appearance-none bg-white"
                            >
                              <option value="male">Male Only</option>
                              <option value="female">Female Only</option>
                              <option value="co-ed">Co-ed</option>
                            </Field>
                          </div>
                          <ErrorMessage name="genderType" component="div" className="text-red-600 text-sm mt-1" />
                        </div>
                      </div>

                      {/* Address */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                        <Field 
                          as="textarea" 
                          name="address" 
                          rows="3" 
                          placeholder="Enter complete address"
                          className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none resize-none ${
                            errors.address && touched.address 
                              ? 'border-red-300 focus:border-red-500 bg-red-50' 
                              : 'border-gray-200 focus:border-purple-500 focus:bg-purple-50/30'
                          }`}
                        />
                        <ErrorMessage name="address" component="div" className="text-red-600 text-sm mt-1 flex items-center gap-1">
                          {msg => <><AlertCircle className="w-3 h-3" />{msg}</>}
                        </ErrorMessage>
                      </div>
                    </motion.div>

                    {/* Pricing Section */}
                    <motion.div variants={itemVariants} className="space-y-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg">
                          <DollarSign className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Pricing & Rooms</h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Rent (₹)</label>
                          <div className="relative">
                            <span className="absolute left-3 top-3 text-gray-400 font-semibold">₹</span>
                            <Field 
                              type="number" 
                              name="price" 
                              placeholder="5000"
                              className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl transition-all focus:outline-none ${
                                errors.price && touched.price 
                                  ? 'border-red-300 focus:border-red-500 bg-red-50' 
                                  : 'border-gray-200 focus:border-green-500 focus:bg-green-50/30'
                              }`}
                            />
                          </div>
                          <ErrorMessage name="price" component="div" className="text-red-600 text-sm mt-1" />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Advance Amount (₹)</label>
                          <div className="relative">
                            <span className="absolute left-3 top-3 text-gray-400 font-semibold">₹</span>
                            <Field 
                              type="number" 
                              name="advanceAmount" 
                              placeholder="10000"
                              className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl transition-all focus:outline-none ${
                                errors.advanceAmount && touched.advanceAmount 
                                  ? 'border-red-300 focus:border-red-500 bg-red-50' 
                                  : 'border-gray-200 focus:border-green-500 focus:bg-green-50/30'
                              }`}
                            />
                          </div>
                          <ErrorMessage name="advanceAmount" component="div" className="text-red-600 text-sm mt-1" />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Total Rooms</label>
                          <Field 
                            type="number" 
                            name="totalRooms" 
                            placeholder="20"
                            className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none ${
                              errors.totalRooms && touched.totalRooms 
                                ? 'border-red-300 focus:border-red-500 bg-red-50' 
                                : 'border-gray-200 focus:border-green-500 focus:bg-green-50/30'
                            }`}
                          />
                          <ErrorMessage name="totalRooms" component="div" className="text-red-600 text-sm mt-1" />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Available Rooms</label>
                          <Field 
                            type="number" 
                            name="availableRooms" 
                            placeholder="15"
                            className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none ${
                              errors.availableRooms && touched.availableRooms 
                                ? 'border-red-300 focus:border-red-500 bg-red-50' 
                                : 'border-gray-200 focus:border-green-500 focus:bg-green-50/30'
                            }`}
                          />
                          <ErrorMessage name="availableRooms" component="div" className="text-red-600 text-sm mt-1" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Description Section */}
                    <motion.div variants={itemVariants} className="space-y-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                          <FileText className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Description</h2>
                      </div>

                      <div>
                        <Field 
                          as="textarea" 
                          name="description" 
                          rows="5" 
                          placeholder="Describe your hostel, its location, nearby facilities, and what makes it special..."
                          className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none resize-none ${
                            errors.description && touched.description 
                              ? 'border-red-300 focus:border-red-500 bg-red-50' 
                              : 'border-gray-200 focus:border-purple-500 focus:bg-purple-50/30'
                          }`}
                        />
                        <ErrorMessage name="description" component="div" className="text-red-600 text-sm mt-1" />
                      </div>
                    </motion.div>

                    {/* Facilities Section */}
                    <motion.div variants={itemVariants}>
                      <FieldArray name="facilities">
                        {({ push, remove }) => (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
                                  <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Facilities</h2>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                onClick={() => push('')}
                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                              >
                                <Plus className="w-4 h-4" />
                                Add Facility
                              </motion.button>
                            </div>

                            <div className="space-y-3">
                              {values.facilities.map((_, index) => (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: 20 }}
                                  className="flex gap-3"
                                >
                                  <Field 
                                    name={`facilities.${index}`} 
                                    placeholder={`Facility ${index + 1} (e.g., WiFi, Laundry, etc.)`}
                                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 focus:bg-cyan-50/30 transition-all"
                                  />
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                  >
                                    <X className="w-5 h-5" />
                                  </motion.button>
                                </motion.div>
                              ))}
                            </div>
                            <ErrorMessage name="facilities" component="div" className="text-red-600 text-sm" />
                          </div>
                        )}
                      </FieldArray>
                    </motion.div>

                    {/* Rules Section */}
                    <motion.div variants={itemVariants}>
                      <FieldArray name="rules">
                        {({ push, remove }) => (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg">
                                  <FileText className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Rules & Regulations</h2>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                onClick={() => push('')}
                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                              >
                                <Plus className="w-4 h-4" />
                                Add Rule
                              </motion.button>
                            </div>

                            <div className="space-y-3">
                              {values.rules.map((_, index) => (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: 20 }}
                                  className="flex gap-3"
                                >
                                  <Field 
                                    name={`rules.${index}`} 
                                    placeholder={`Rule ${index + 1} (e.g., No smoking, Quiet hours, etc.)`}
                                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:bg-orange-50/30 transition-all"
                                  />
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                  >
                                    <X className="w-5 h-5" />
                                  </motion.button>
                                </motion.div>
                              ))}
                            </div>
                            <ErrorMessage name="rules" component="div" className="text-red-600 text-sm" />
                          </div>
                        )}
                      </FieldArray>
                    </motion.div>
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting || createHostel.isPending}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {createHostel.isPending ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Creating...
                          </>
                        ) : (
                          <>
                            <Save className="w-5 h-5" />
                            Create Hostel
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </motion.button>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Link
                        to="/owner/hostels"
                        className="flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-xl font-bold transition-all"
                      >
                        <X className="w-5 h-5" />
                        Cancel
                      </Link>
                    </motion.div>
                  </motion.div>
                </Form>
              )}
            </Formik>
          </motion.div>
        </div>
      </div>
    </Layout>
  )
}

export default CreateHostel
