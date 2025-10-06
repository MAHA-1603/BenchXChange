// import { useState } from 'react';
// import styles from './RegisterPage.module.scss';
// import videoBg from '../assets/videoBg.mp4'

// const RegisterPage = () => {
//   const [formData, setFormData] = useState({
//     companyName: '',
//     fullName: '',
//     email: '',
//     password: '',
//     gstNumber: '',
//     panNumber: '',
//     cinNumber: '',
//     typeOfEntity: '',
//     dateOfIncorporation: '',
//     industryFocus: '',
//     regesteredAddress: '',
//     businessAddress: '',
//     state: '',
//     city: '',
//     pincode: '',
//     ceoOrFounder: { name: '', email: '', designation: '', number: '' },
//     hrInfo: { name: '', email: '', designation: '', number: '' },
//     rmgOrBenchSales: { name: '', email: '', designation: '', number: '' }
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   // const [cid, setCid] = useState('');

//   const handleTopLevelChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };
  
//   const handleNestedChange = (e, category) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [category]: {
//         ...prev[category],
//         [name]: value
//       }
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setSuccess('');

//     try {
//       // Step 1: Call the first API
//       const registerPayload = {
//         companyName: formData.companyName,
//         fullName: formData.fullName,
//         email: formData.email,
//         password: formData.password,
//       };

//       const registerResponse = await fetch('http://localhost:5000/api/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(registerPayload),
//       });

//       const registerData = await registerResponse.json();
//       // const cid = registerData.user._id;
//       // setCid(cid);
//       // console.log("cid:", cid);
//       console.log("registerData:", registerData );
      

//       const companyId = registerData.user?._id;      
      
//       if (!registerResponse.ok) {
//         throw new Error(registerData.message || 'Failed to register user.');
//       }
      
      
//       if (!companyId) {
//         throw new Error('Registration succeeded, but did not return a companyId.');
//       }
//       console.log("companyId:", companyId);


//       // Step 2: Call the second API
//       const verificationPayload = {
//         userId: companyId,
//         gstNumber: formData.gstNumber,
//         panNumber: formData.panNumber,
//         cinNumber: formData.cinNumber,
//         typeOfEntity: formData.typeOfEntity,
//         dateOfIncorporation: formData.dateOfIncorporation,
//         industryFocus: formData.industryFocus,
//         regesteredAddress: formData.regesteredAddress,
//         businessAddress: formData.businessAddress,
//         state: formData.state,
//         city: formData.city,
//         pincode: formData.pincode,
//         ceoOrFounder: { ...formData.ceoOrFounder },
//         hrInfo: { ...formData.hrInfo },
//         rmgOrBenchSales: { ...formData.rmgOrBenchSales }
//       };

//       const verificationResponse = await fetch('http://localhost:5000/company/verification', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(verificationPayload),
//       });
      
//       const verificationData = await verificationResponse.json();

//       if (!verificationResponse.ok) {
//         throw new Error(verificationData.message || 'User was created, but company details failed to save.');
//       }
      
//       setSuccess('Registration successful! Your account is pending verification.');

//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className={styles.pageContainer}>
//       {/* Video Background */}
//       <video className={styles.videoBg} autoPlay muted loop>
//         <source src={videoBg} type="video/mp4" />
//         Your browser does not support HTML5 video.
//       </video>
      
//       <div className={styles.formContainer}>
//         <h2>Register Your Company</h2>
//         {error && <p className={styles.error}>{error}</p>}
//         {success && <p className={styles.success}>{success}</p>}
        
//         <form onSubmit={handleSubmit}>
//           {/* Section 1: Basic Info */}
//           <div className={styles.inputGrid}>
//             <input type="text" name="companyName" placeholder="Company Name" onChange={handleTopLevelChange} required />
//             <input type="text" name="fullName" placeholder="Your Full Name" onChange={handleTopLevelChange} required />
//             <input type="email" name="email" placeholder="Work Email" onChange={handleTopLevelChange} required />
//             <input type="password" name="password" placeholder="Password" onChange={handleTopLevelChange} required />
//           </div>
          
//           {/* Section 2: Company Details */}
//           <h3>Company Details</h3>
//           <div className={styles.inputGrid}>
//             <input type="text" name="gstNumber" placeholder="GST Number" onChange={handleTopLevelChange} required />
//             <input type="text" name="panNumber" placeholder="PAN Number" onChange={handleTopLevelChange} required />
//             <input type="text" name="cinNumber" placeholder="CIN Number" onChange={handleTopLevelChange} required />
//             <input type="text" name="typeOfEntity" placeholder="Type of Entity (e.g., Pvt Ltd)" onChange={handleTopLevelChange} required />
//             <input type="text" name="industryFocus" placeholder="Industry Focus" onChange={handleTopLevelChange} required />
//             <input type="date" name="dateOfIncorporation" placeholder="Date of Incorporation" onChange={handleTopLevelChange} required />
//           </div>
//           <input type="text" name="regesteredAddress" placeholder="Registered Address" onChange={handleTopLevelChange} required className={styles.add} />
//           <input type="text" name="businessAddress" placeholder="Business Address (if different)" onChange={handleTopLevelChange} className={styles.add}/>
//           <div className={styles.inputGridThree}>
//             <input type="text" name="city" placeholder="City" onChange={handleTopLevelChange} required />
//             <input type="text" name="state" placeholder="State" onChange={handleTopLevelChange} required />
//             <input type="text" name="pincode" placeholder="Pincode" onChange={handleTopLevelChange} required />
//           </div>

//           {/* Section 3: Contact Persons */}
//           <div className={styles.formSection}>
//             <h3>CEO / Founder Details</h3>
//             <div className={styles.inputGrid}>
//               <input type="text" name="name" placeholder="Name" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
//               <input type="email" name="email" placeholder="Email" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
//               <input type="text" name="designation" placeholder="Designation" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
//               <input type="tel" name="number" placeholder="Phone Number" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
//             </div>
//           </div>
          
//           <div className={styles.formSection}>
//             <h3>HR Details</h3>
//             <div className={styles.inputGrid}>
//               <input type="text" name="name" placeholder="Name" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
//               <input type="email" name="email" placeholder="Email" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
//               <input type="text" name="designation" placeholder="Designation" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
//               <input type="tel" name="number" placeholder="Phone Number" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
//             </div>
//           </div>
          
//           <div className={styles.formSection}>
//             <h3>RMG / Bench Sales Details</h3>
//             <div className={styles.inputGrid}>
//               <input type="text" name="name" placeholder="Name" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
//               <input type="email" name="email" placeholder="Email" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
//               <input type="text" name="designation" placeholder="Designation" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
//               <input type="tel" name="number" placeholder="Phone Number" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
//             </div>
//           </div>
          
//           <button type="submit" disabled={loading}>
//             {loading ? 'Registering...' : 'Complete Registration'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default RegisterPage;






import { useState } from 'react';
import styles from './RegisterPage.module.scss';
import videoBg from '../assets/videoBg.mp4'

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    fullName: '',
    email: '',
    password: '',
    gstNumber: '',
    panNumber: '',
    cinNumber: '',
    typeOfEntity: '',
    dateOfIncorporation: '',
    industryFocus: '',
    registeredAddress: '',   // frontend key
    businessAddress: '',
    state: '',
    city: '',
    pincode: '',
    ceoOrFounder: { name: '', email: '', designation: '', number: '' },
    hrInfo: { name: '', email: '', designation: '', number: '' },
    rmgOrBenchSales: { name: '', email: '', designation: '', number: '' }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleTopLevelChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleNestedChange = (e, category) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [name]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Step 1: Register API
      const registerPayload = {
        companyName: formData.companyName,
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      };

      const registerResponse = await fetch(' https://benchbackend-194z.onrender.com/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerPayload),
      });

      const registerData = await registerResponse.json();
      console.log("registerData:", registerData );

      if (!registerResponse.ok) {
        throw new Error(registerData.message || registerData.error || 'Failed to register user.');
      }

      const userId = registerData.user?._id;      
      if (!userId) {
        throw new Error('Registration succeeded, but no userId returned.');
      }
      console.log("userId:", userId);

      // Step 2: Verification API
      const verificationPayload = {
        userId: userId,   // ✅ fixed (was companyId)
        gstNumber: formData.gstNumber,
        panNumber: formData.panNumber,
        cinNumber: formData.cinNumber,
        typeOfEntity: formData.typeOfEntity,
        dateOfIncorporation: formData.dateOfIncorporation,
        industryFocus: formData.industryFocus,
        regesteredAddress: formData.registeredAddress,  // ✅ spelling matches backend
        businessAddress: formData.businessAddress,
        state: formData.state,
        city: formData.city,
        pincode: formData.pincode,
        ceoOrFounder: { ...formData.ceoOrFounder },
        hrInfo: { ...formData.hrInfo },
        rmgOrBenchSales: { ...formData.rmgOrBenchSales }
      };

      const verificationResponse = await fetch(' https://benchbackend-194z.onrender.com/company/verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(verificationPayload),
      });
      
      const verificationData = await verificationResponse.json();
      console.log("verificationData:", verificationData );

      if (!verificationResponse.ok) {
        throw new Error(verificationData.message || 'Company details failed to save.');
      }
      
      setSuccess('Registration successful! Your account is pending verification.');

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.pageContainer}>
      {/* Video Background */}
      <video className={styles.videoBg} autoPlay muted loop>
        <source src={videoBg} type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>
      
      <div className={styles.formContainer}>
        <h2>Register Your Company</h2>
        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}
        
        <form onSubmit={handleSubmit}>
          {/* Section 1: Basic Info */}
          <div className={styles.inputGrid}>
            <input type="text" name="companyName" placeholder="Company Name" onChange={handleTopLevelChange} required />
            <input type="text" name="fullName" placeholder="Your Full Name" onChange={handleTopLevelChange} required />
            <input type="email" name="email" placeholder="Work Email" onChange={handleTopLevelChange} required />
            <input type="password" name="password" placeholder="Password" onChange={handleTopLevelChange} required />
          </div>
          
          {/* Section 2: Company Details */}
          <h3>Company Details</h3>
          <div className={styles.inputGrid}>
            <input type="text" name="gstNumber" placeholder="GST Number" onChange={handleTopLevelChange} required />
            <input type="text" name="panNumber" placeholder="PAN Number" onChange={handleTopLevelChange} required />
            <input type="text" name="cinNumber" placeholder="CIN Number" onChange={handleTopLevelChange} required />
            <input type="text" name="typeOfEntity" placeholder="Type of Entity (e.g., Pvt Ltd)" onChange={handleTopLevelChange} required />
            <input type="text" name="industryFocus" placeholder="Industry Focus" onChange={handleTopLevelChange} required />
            <input type="date" name="dateOfIncorporation" placeholder="Date of Incorporation" onChange={handleTopLevelChange} required />
          </div>
          <input type="text" name="registeredAddress" placeholder="Registered Address" onChange={handleTopLevelChange} required className={styles.add} />
          <input type="text" name="businessAddress" placeholder="Business Address (if different)" onChange={handleTopLevelChange} className={styles.add}/>
          <div className={styles.inputGridThree}>
            <input type="text" name="city" placeholder="City" onChange={handleTopLevelChange} required />
            <input type="text" name="state" placeholder="State" onChange={handleTopLevelChange} required />
            <input type="text" name="pincode" placeholder="Pincode" onChange={handleTopLevelChange} required />
          </div>

          {/* Section 3: Contact Persons */}
          <div className={styles.formSection}>
            <h3>CEO / Founder Details</h3>
            <div className={styles.inputGrid}>
              <input type="text" name="name" placeholder="Name" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
              <input type="email" name="email" placeholder="Email" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
              <input type="text" name="designation" placeholder="Designation" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
              <input type="tel" name="number" placeholder="Phone Number" onChange={(e) => handleNestedChange(e, 'ceoOrFounder')} required />
            </div>
          </div>
          
          <div className={styles.formSection}>
            <h3>HR Details</h3>
            <div className={styles.inputGrid}>
              <input type="text" name="name" placeholder="Name" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
              <input type="email" name="email" placeholder="Email" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
              <input type="text" name="designation" placeholder="Designation" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
              <input type="tel" name="number" placeholder="Phone Number" onChange={(e) => handleNestedChange(e, 'hrInfo')} required />
            </div>
          </div>
          
          <div className={styles.formSection}>
            <h3>RMG / Bench Sales Details</h3>
            <div className={styles.inputGrid}>
              <input type="text" name="name" placeholder="Name" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
              <input type="email" name="email" placeholder="Email" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
              <input type="text" name="designation" placeholder="Designation" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
              <input type="tel" name="number" placeholder="Phone Number" onChange={(e) => handleNestedChange(e, 'rmgOrBenchSales')} required />
            </div>
          </div>
          
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Complete Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
