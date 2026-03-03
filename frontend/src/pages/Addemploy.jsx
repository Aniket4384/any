import React, { useState, useCallback, memo } from 'react';
import { 
  User, 
  FileText, 
  CreditCard, 
  Landmark, 
  Calendar,
  Hash,
  IndianRupee,
  Building,
  Mail,
  Phone,
  MapPin,
  Save,
  X,
  ChevronDown,
  Upload,
  Briefcase,
  Percent,
  Wallet,
  AlertCircle,
  Award,
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addEmploys } from '../redux/emplosySlice';

// Move InputField outside and memoize it
const InputField = memo(({ 
  label, 
  icon: Icon, 
  value, 
  onChange, 
  onBlur,
  name, 
  type = 'text', 
  required = false, 
  placeholder = '',
  error,
  touched
}) => {
  const showError = touched && error;
  
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className={`h-5 w-5 ${showError ? 'text-red-400' : 'text-gray-400'}`} />
          </div>
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`
            block w-full rounded-xl border ${showError ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'} 
            ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 text-gray-900 placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            transition-all duration-200 shadow-sm
          `}
        />
      </div>
      {showError && (
        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
});

// Move ImageUploadField outside and memoize it
const ImageUploadField = memo(({ profileImage, previewUrl, onFileChange, onRemove }) => (
  <div>
    <label htmlFor="profileImage" className="block text-sm font-medium text-gray-700 mb-1.5">
      Profile Image
    </label>
    <div className="flex items-center gap-4">
      {previewUrl ? (
        <div className="relative">
          <img 
            src={previewUrl} 
            alt="Preview" 
            className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
          />
          <button
            type="button"
            onClick={onRemove}
            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
          >
            ×
          </button>
        </div>
      ) : (
        <div className="w-16 h-16 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
          <User className="w-8 h-8 text-gray-400" />
        </div>
      )}
      
      <div className="flex-1">
        <input
          type="file"
          id="profileImage"
          name="profileImage"
          onChange={onFileChange}
          accept="image/*"
          className="hidden"
        />
        <label
          htmlFor="profileImage"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <Upload className="w-5 h-5 text-gray-500" />
          <span className="text-sm text-gray-600">
            {profileImage ? 'Change image' : 'Upload image'}
          </span>
        </label>
      </div>
    </div>
  </div>
));

const Addemploy = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  
  // Personal Details - Individual useState hooks
  const [employeeId, setEmployeeId] = useState('');
  const [name, setEmployeeName] = useState('');
  const [fathersName, setFathersName] = useState('');
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState(''); // Changed from joiningDate to dateOfBirth
  
  // Identity Documents
  const [panNo, setPanNo] = useState('');
  const [aadhaarNo, setAadhaarNo] = useState('');
  
  // Bank Details
  const [bankName, setBankName] = useState('');
  const [accountNo, setAccountNo] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  
  // Payment & Salary
  const [modeOfPayment, setModeOfPayment] = useState('');
  const [basicSalary, setBasicSalary] = useState('');
  const [hra, setHra] = useState('');
  const [incentive, setIncentive] = useState('');
  const [pf, setPf] = useState('');
  const [esi, setEsi] = useState('');
  
  // Attendance
  const [workingDays, setWorkingDays] = useState('');
  const [paidDays, setPaidDays] = useState('');
  
  // Additional Fields
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  
  // File Upload
  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  
  // UI States
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState({});

  // Wrap all handlers with useCallback
  const handleEmployeeIdChange = useCallback((e) => setEmployeeId(e.target.value), []);
  const handleEmployeeNameChange = useCallback((e) => setEmployeeName(e.target.value), []);
  const handleFathersNameChange = useCallback((e) => setFathersName(e.target.value), []);
  const handleDesignationChange = useCallback((e) => setDesignation(e.target.value), []);
  const handleDepartmentChange = useCallback((e) => setDepartment(e.target.value), []);
  const handleDateOfBirthChange = useCallback((e) => setDateOfBirth(e.target.value), []); // Changed handler
  
  const handlePanNoChange = useCallback((e) => setPanNo(e.target.value.toUpperCase()), []);
  const handleAadhaarNoChange = useCallback((e) => setAadhaarNo(e.target.value), []);
  const handleBankNameChange = useCallback((e) => setBankName(e.target.value), []);
  const handleAccountNoChange = useCallback((e) => setAccountNo(e.target.value), []);
  const handleIfscCodeChange = useCallback((e) => setIfscCode(e.target.value.toUpperCase()), []);
  const handleModeOfPaymentChange = useCallback((e) => setModeOfPayment(e.target.value), []);
  const handleBasicSalaryChange = useCallback((e) => setBasicSalary(e.target.value), []);
  const handleHraChange = useCallback((e) => setHra(e.target.value), []);
  const handleIncentiveChange = useCallback((e) => setIncentive(e.target.value), []);
  const handlePfChange = useCallback((e) => setPf(e.target.value), []);
  const handleEsiChange = useCallback((e) => setEsi(e.target.value), []);
  const handleWorkingDaysChange = useCallback((e) => setWorkingDays(e.target.value), []);
  const handlePaidDaysChange = useCallback((e) => setPaidDays(e.target.value), []);
  const handleEmailChange = useCallback((e) => setEmail(e.target.value), []);
  const handlePhoneChange = useCallback((e) => setPhone(e.target.value), []);
  const handleAddressChange = useCallback((e) => setAddress(e.target.value), []);

  // Handle file upload
  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleRemoveImage = useCallback(() => {
    setProfileImage(null);
    setPreviewUrl('');
  }, []);

  // Mark field as touched on blur
  const handleBlur = useCallback((fieldName) => {
    setTouched(prev => ({
      ...prev,
      [fieldName]: true
    }));
  }, []);

  // Validate individual field
  const getFieldError = useCallback((fieldName, value) => {
    if (!value && (fieldName === 'employeeName' || fieldName === 'employeeId' || fieldName === 'designation' || fieldName === 'department')) {
      return 'This field is required';
    }
    
    switch(fieldName) {
      case 'employeeName':
        return !value?.trim() ? 'Employee name is required' : '';
      case 'employeeId':
        return !value?.trim() ? 'Employee ID is required' : '';
      case 'designation':
        return !value?.trim() ? 'Designation is required' : '';
      case 'department':
        return !value?.trim() ? 'Department is required' : '';
      case 'panNo':
        if (value && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) {
          return 'Invalid PAN format (e.g., ABCDE1234F)';
        }
        return '';
      case 'aadhaarNo':
        if (value && !/^\d{12}$/.test(value.replace(/\s/g, ''))) {
          return 'Aadhaar must be 12 digits';
        }
        return '';
      case 'ifscCode':
        if (value && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(value)) {
          return 'Invalid IFSC code';
        }
        return '';
      case 'email':
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return 'Invalid email format';
        }
        return '';
      case 'phone':
        if (value && !/^\d{10}$/.test(value.replace(/\D/g, ''))) {
          return 'Phone number must be 10 digits';
        }
        return '';
      default:
        return '';
    }
  }, []);

  // Validate entire form
  const validateForm = useCallback(() => {
    const newErrors = {};

    // Required fields
    if (!name?.trim()) newErrors.employeeName = 'Employee name is required';
    if (!employeeId?.trim()) newErrors.employeeId = 'Employee ID is required';
    if (!designation?.trim()) newErrors.designation = 'Designation is required';
    if (!department?.trim()) newErrors.department = 'Department is required';
    
    // Optional fields with format validation
    if (panNo && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNo)) {
      newErrors.panNo = 'Invalid PAN format (e.g., ABCDE1234F)';
    }
    
    if (aadhaarNo && !/^\d{12}$/.test(aadhaarNo.replace(/\s/g, ''))) {
      newErrors.aadhaarNo = 'Aadhaar must be 12 digits';
    }
    
    if (ifscCode && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode)) {
      newErrors.ifscCode = 'Invalid IFSC code';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (phone && !/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, employeeId, designation, department, panNo, aadhaarNo, ifscCode, email, phone]);

  // Handle form submission
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Create FormData for API
      const formData = new FormData();
      
      // Append all fields (only if they have values)
      if (employeeId) formData.append('employeeId', employeeId);
      if (name) formData.append('name', name);
      if (fathersName) formData.append('fathersName', fathersName);
      if (designation) formData.append('designation', designation);
      if (department) formData.append('department', department);
      if (dateOfBirth) formData.append('dateOfBirth', dateOfBirth); // Changed from joiningDate to dateOfBirth
      if (panNo) formData.append('panNo', panNo);
      if (aadhaarNo) formData.append('aadhaarNo', aadhaarNo);
      if (bankName) formData.append('bankName', bankName);
      if (accountNo) formData.append('accountNo', accountNo);
      if (ifscCode) formData.append('ifscCode', ifscCode);
      if (modeOfPayment) formData.append('modeOfPayment', modeOfPayment);
      if (basicSalary) formData.append('basicSalary', basicSalary);
      if (hra) formData.append('hra', hra);
      if (incentive) formData.append('incentive', incentive);
      if (pf) formData.append('pf', pf);
      if (esi) formData.append('esi', esi);
      if (workingDays) formData.append('workingDays', workingDays);
      if (paidDays) formData.append('paidDays', paidDays);
      if (email) formData.append('email', email);
      if (phone) formData.append('phone', phone);
      if (address) formData.append('address', address);
      
      if (profileImage) {
        formData.append('image', profileImage);
      }

      try {
        // API Call
        const response = await axios.post('http://localhost:3000/employ/createEmploy', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
          withCredentials: true
        });
        dispatch(addEmploys(response.data.employees))  // Add new employee to Redux state
        console.log('Response:', response.data);
        
        // Success
        alert('Employee added successfully!');
        
        // Reset all fields
        setEmployeeId('');
        setEmployeeName('');
        setFathersName('');
        setDesignation('');
        setDepartment('');
        setDateOfBirth(''); // Reset dateOfBirth
        setPanNo('');
        setAadhaarNo('');
        setBankName('');
        setAccountNo('');
        setIfscCode('');
        setModeOfPayment('');
        setBasicSalary('');
        setHra('');
        setIncentive('');
        setPf('');
        setEsi('');
        setWorkingDays('');
        setPaidDays('');
        setEmail('');
        setPhone('');
        setAddress('');
        setProfileImage(null);
        setPreviewUrl('');
        setErrors({});
        setTouched({});
        
        // Navigate back to employees list
        navigate('/adminDashboard');
        
      } catch (error) {
        console.error('Error adding employee:', error);
        alert(error.response?.data?.message || 'Failed to add employee. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Mark all fields as touched to show errors
      const allFields = [
        'employeeId', 'employeeName', 'fathersName', 'designation', 'department',
        'panNo', 'aadhaarNo', 'ifscCode', 'email', 'phone'
      ];
      const touchedFields = {};
      allFields.forEach(field => { touchedFields[field] = true; });
      setTouched(touchedFields);
    }
  }, [validateForm, employeeId, name, fathersName, designation, department, dateOfBirth, panNo, aadhaarNo, bankName, accountNo, ifscCode, modeOfPayment, basicSalary, hra, incentive, pf, esi, workingDays, paidDays, email, phone, address, profileImage, navigate]);

  // Handle cancel
  const handleCancel = useCallback(() => {
    if (window.confirm('Are you sure you want to cancel? All unsaved data will be lost.')) {
      navigate('/admin/employees');
    }
  }, [navigate]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Add New Employee</h1>
        <p className="text-gray-500 mt-2">Fill in the employee details to create a new record</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <div className="p-1.5 bg-blue-100 rounded-lg">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              Personal Information
            </h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <InputField 
                label="Employee ID"
                icon={Hash}
                name="employeeId"
                value={employeeId}
                onChange={handleEmployeeIdChange}
                onBlur={() => handleBlur('employeeId')}
                placeholder="e.g., EMP001"
                required
                error={getFieldError('employeeId', employeeId)}
                touched={touched.employeeId}
              />
              
              <InputField 
                label="Employee Name"
                icon={User}
                name="name"
                value={name}
                onChange={handleEmployeeNameChange}
                onBlur={() => handleBlur('employeeName')}
                placeholder="Full name"
                required
                error={getFieldError('employeeName', name)}
                touched={touched.employeeName}
              />
              
              <InputField 
                label="Father's Name"
                icon={User}
                name="fathersName"
                value={fathersName}
                onChange={handleFathersNameChange}
                onBlur={() => handleBlur('fathersName')}
                placeholder="Father's full name"
              />
              
              <InputField 
                label="Designation"
                icon={Briefcase}
                name="designation"
                value={designation}
                onChange={handleDesignationChange}
                onBlur={() => handleBlur('designation')}
                placeholder="e.g., Software Developer"
                required
                error={getFieldError('designation', designation)}
                touched={touched.designation}
              />
              
              <InputField 
                label="Department"
                icon={Building}
                name="department"
                value={department}
                onChange={handleDepartmentChange}
                onBlur={() => handleBlur('department')}
                placeholder="e.g., Engineering"
                required
                error={getFieldError('department', department)}
                touched={touched.department}
              />
              
              <InputField 
                label="Date of Birth"
                icon={Calendar}
                name="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={handleDateOfBirthChange}
                onBlur={() => handleBlur('dateOfBirth')}
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <div className="p-1.5 bg-green-100 rounded-lg">
                <Mail className="w-5 h-5 text-green-600" />
              </div>
              Contact Information
            </h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <InputField 
                label="Email Address"
                icon={Mail}
                name="email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                onBlur={() => handleBlur('email')}
                placeholder="employee@company.com"
                error={getFieldError('email', email)}
                touched={touched.email}
              />
              
              <InputField 
                label="Phone Number"
                icon={Phone}
                name="phone"
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                onBlur={() => handleBlur('phone')}
                placeholder="9876543210"
                error={getFieldError('phone', phone)}
                touched={touched.phone}
              />
              
              <InputField 
                label="Address"
                icon={MapPin}
                name="address"
                value={address}
                onChange={handleAddressChange}
                onBlur={() => handleBlur('address')}
                placeholder="Current address"
              />
            </div>
          </div>
        </div>

        {/* Identity Documents */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <div className="p-1.5 bg-purple-100 rounded-lg">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              Identity Documents
            </h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <InputField 
                label="PAN Number"
                icon={CreditCard}
                name="panNo"
                value={panNo}
                onChange={handlePanNoChange}
                onBlur={() => handleBlur('panNo')}
                placeholder="ABCDE1234F"
                error={getFieldError('panNo', panNo)}
                touched={touched.panNo}
              />
              
              <InputField 
                label="Aadhaar Number"
                icon={CreditCard}
                name="aadhaarNo"
                value={aadhaarNo}
                onChange={handleAadhaarNoChange}
                onBlur={() => handleBlur('aadhaarNo')}
                placeholder="123412341234"
                error={getFieldError('aadhaarNo', aadhaarNo)}
                touched={touched.aadhaarNo}
              />
              
              <ImageUploadField 
                profileImage={profileImage}
                previewUrl={previewUrl}
                onFileChange={handleFileChange}
                onRemove={handleRemoveImage}
              />
            </div>
          </div>
        </div>

        {/* Bank Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <div className="p-1.5 bg-indigo-100 rounded-lg">
                <Landmark className="w-5 h-5 text-indigo-600" />
              </div>
              Bank Details
            </h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <InputField 
                label="Bank Name"
                icon={Building}
                name="bankName"
                value={bankName}
                onChange={handleBankNameChange}
                onBlur={() => handleBlur('bankName')}
                placeholder="e.g., State Bank of India"
              />
              
              <InputField 
                label="Account Number"
                icon={Wallet}
                name="accountNo"
                value={accountNo}
                onChange={handleAccountNoChange}
                onBlur={() => handleBlur('accountNo')}
                placeholder="Account number"
              />
              
              <InputField 
                label="IFSC Code"
                icon={Hash}
                name="ifscCode"
                value={ifscCode}
                onChange={handleIfscCodeChange}
                onBlur={() => handleBlur('ifscCode')}
                placeholder="SBIN0001234"
                error={getFieldError('ifscCode', ifscCode)}
                touched={touched.ifscCode}
              />
            </div>
          </div>
        </div>

        {/* Salary & Payment */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <div className="p-1.5 bg-orange-100 rounded-lg">
                <IndianRupee className="w-5 h-5 text-orange-600" />
              </div>
              Salary & Payment Details
            </h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <InputField 
                label="Basic Salary"
                icon={IndianRupee}
                name="basicSalary"
                type="number"
                value={basicSalary}
                onChange={handleBasicSalaryChange}
                placeholder="25000"
              />
              
              <InputField 
                label="HRA"
                icon={IndianRupee}
                name="hra"
                type="number"
                value={hra}
                onChange={handleHraChange}
                placeholder="5000"
              />
              
              <InputField 
                label="Incentive"
                icon={Award}
                name="incentive"
                type="number"
                value={incentive}
                onChange={handleIncentiveChange}
                placeholder="2000"
              />
              
              <InputField 
                label="PF (%)"
                icon={Percent}
                name="pf"
                type="number"
                value={pf}
                onChange={handlePfChange}
                placeholder="12"
              />
              
              <InputField 
                label="ESI (%)"
                icon={Percent}
                name="esi"
                type="number"
                value={esi}
                onChange={handleEsiChange}
                placeholder="1.75"
              />
              
              <InputField 
                label="Mode of Payment"
                icon={Wallet}
                name="modeOfPayment"
                value={modeOfPayment}
                onChange={handleModeOfPaymentChange}
                placeholder="Bank Transfer / Cheque / Cash"
              />
              
              <InputField 
                label="Working Days"
                icon={Calendar}
                name="workingDays"
                type="number"
                value={workingDays}
                onChange={handleWorkingDaysChange}
                placeholder="30"
              />
              
              <InputField 
                label="Paid Days"
                icon={Calendar}
                name="paidDays"
                type="number"
                value={paidDays}
                onChange={handlePaidDaysChange}
                placeholder="30"
              />
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 flex items-center gap-2 shadow-sm"
          >
            <X className="w-5 h-5" />
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl text-white font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center gap-2 shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Employee
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Addemploy;