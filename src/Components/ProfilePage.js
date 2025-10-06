



// import React, { useState, useEffect } from "react";
// import styles from "./ProfilePage.module.scss";

// const ProfilePage = () => {
//   const [profileData, setProfileData] = useState(null);
//   const [editData, setEditData] = useState({ user: {}, company: {} });
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   //  Fetch profile data
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await fetch("http://localhost:5000/api/getProfile", {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         if (!res.ok) throw new Error("Failed to fetch profile");

//         const data = await res.json();
//         setProfileData(data);
//         setEditData({ user: data.user, company: data.company });
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProfile();
//   }, []);

//   //  Handle input change
//   const handleUserChange = (e) => {
//     setEditData((prev) => ({
//       ...prev,
//       user: { ...prev.user, [e.target.name]: e.target.value },
//     }));
//   };

//   const handleCompanyChange = (e) => {
//     setEditData((prev) => ({
//       ...prev,
//       company: { ...prev.company, [e.target.name]: e.target.value },
//     }));
//   };

//   //  Save profile
//   const handleSave = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     setError("");
//     setSuccess("");

//     try {
//       const token = localStorage.getItem("token");
//       const payload = {
//         userUpdates: {
//           fullName: editData.user.fullName,
//           companyName: editData.user.companyName,
//         },
//         companyUpdates: {
//           regesteredAddress: editData.company.regesteredAddress,
//           businessAddress: editData.company.businessAddress,
//           state: editData.company.state,
//           city: editData.company.city,
//           pincode: editData.company.pincode,
//         },
//       };

//       const res = await fetch("http://localhost:5000/api/editProfile", {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await res.json();
//       if (!res.ok) throw new Error(result.message || "Failed to update profile");

//       setProfileData(result); // update with backend response
//       setEditData({ user: result.user, company: result.company });
//       setIsEditing(false);
//       setSuccess("Profile updated successfully!");
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setSaving(false);
//     }
//   };

//   //  Cancel editing
//   const handleCancel = () => {
//     setEditData({ user: profileData.user, company: profileData.company });
//     setIsEditing(false);
//   };

//   if (loading) return <p>Loading profile...</p>;

//   return (
//     <div className={styles.profileContainer}>
//       <h2>My Profile</h2>

//       {error && <p className={styles.error}>{error}</p>}
//       {success && <p className={styles.success}>{success}</p>}

//       {/* --- USER DETAILS --- */}
//       <div className={styles.detailsGrid}>
//       <div className={styles.card}>
//         <h3>User Details</h3>
//         {!isEditing ? (
//           <>
//             <p><b>Full Name:</b> {profileData.user.fullName}</p>
//             <p><b>Company Name:</b> {profileData.user.companyName}</p>
//             <p><b>Email:</b> {profileData.user.email}</p>
//           </>
//         ) : (
//           <>
//             <div className={styles.inputGroup}>
//               <label>Full Name</label>
//               <input
//                 type="text"
//                 name="fullName"
//                 value={editData.user.fullName || ""}
//                 onChange={handleUserChange}
//               />
//             </div>
//             <div className={styles.inputGroup}>
//               <label>Company Name</label>
//               <input
//                 type="text"
//                 name="companyName"
//                 value={editData.user.companyName || ""}
//                 onChange={handleUserChange}
//               />
//             </div>
//             <div className={styles.inputGroup}>
//               <label>Email</label>
//               <input type="email" value={editData.user.email || ""} disabled />
//             </div>
//           </>
//         )}
//       </div>

//       {/* --- COMPANY DETAILS --- */}
//       <div className={styles.card}>
//         <h3>Company Details</h3>
//         {!isEditing ? (
//           <>
//             <p><b>GST Number:</b> {profileData.company.gstNumber}</p>
//             <p><b>PAN Number:</b> {profileData.company.panNumber}</p>
//             <p><b>CIN Number:</b> {profileData.company.cinNumber}</p>
//             <p><b>Type of Entity:</b> {profileData.company.typeOfEntity}</p>
//             <p><b>Industry Focus:</b> {profileData.company.industryFocus}</p>
//             <p><b>Registered Address:</b> {profileData.company.regesteredAddress}</p>
//             <p><b>Business Address:</b> {profileData.company.businessAddress}</p>
//             <p><b>State:</b> {profileData.company.state}</p>
//             <p><b>City:</b> {profileData.company.city}</p>
//             <p><b>Pincode:</b> {profileData.company.pincode}</p>
//           </>
//         ) : (
//           <>
//             {/* Restricted fields */}
//             <div className={styles.inputGroup}><label>GST Number</label><input type="text" value={editData.company.gstNumber || ""} disabled /></div>
//             <div className={styles.inputGroup}><label>PAN Number</label><input type="text" value={editData.company.panNumber || ""} disabled /></div>
//             <div className={styles.inputGroup}><label>CIN Number</label><input type="text" value={editData.company.cinNumber || ""} disabled /></div>
//             <div className={styles.inputGroup}><label>Type of Entity</label><input type="text" value={editData.company.typeOfEntity || ""} disabled /></div>
//             <div className={styles.inputGroup}><label>Industry Focus</label><input type="text" value={editData.company.industryFocus || ""} disabled /></div>

//             {/* Editable fields */}
//             <div className={styles.inputGroup}><label>Registered Address</label><input type="text" name="regesteredAddress" value={editData.company.regesteredAddress || ""} onChange={handleCompanyChange} /></div>
//             <div className={styles.inputGroup}><label>Business Address</label><input type="text" name="businessAddress" value={editData.company.businessAddress || ""} onChange={handleCompanyChange} /></div>
//             <div className={styles.inputGroup}><label>State</label><input type="text" name="state" value={editData.company.state || ""} onChange={handleCompanyChange} /></div>
//             <div className={styles.inputGroup}><label>City</label><input type="text" name="city" value={editData.company.city || ""} onChange={handleCompanyChange} /></div>
//             <div className={styles.inputGroup}><label>Pincode</label><input type="text" name="pincode" value={editData.company.pincode || ""} onChange={handleCompanyChange} /></div>
//           </>
//         )}
//       </div>
//       </div>

//       {/* --- ACTION BUTTONS --- */}
//       <div className={styles.buttonGroup}>
//         {!isEditing ? (
//           <button className={styles.editButton} onClick={() => setIsEditing(true)}>
//             Edit Profile
//           </button>
//         ) : (
//           <>
//             <button className={styles.saveButton} onClick={handleSave} disabled={saving}>
//               {saving ? "Saving..." : "Save Changes"}
//             </button>
//             <button className={styles.cancelButton} onClick={handleCancel}>
//               Cancel
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;














import React, { useState, useEffect } from "react";
import styles from "./ProfilePage.module.scss";

const ProfilePage = () => {
  const [profileData, setProfileData] = useState(null);
  const [editData, setEditData] = useState({ user: {}, company: {} });
  const [editingSection, setEditingSection] = useState(""); // "user" or "company"
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(" https://benchbackend-194z.onrender.com/api/getProfile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch profile");

        const data = await res.json();
        setProfileData(data);
        setEditData({ user: data.user, company: data.company });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Input handlers
  const handleUserChange = (e) => {
    setEditData((prev) => ({
      ...prev,
      user: { ...prev.user, [e.target.name]: e.target.value },
    }));
  };

  const handleCompanyChange = (e) => {
    setEditData((prev) => ({
      ...prev,
      company: { ...prev.company, [e.target.name]: e.target.value },
    }));
  };

  // Save functions
  const handleSaveUser = async () => {
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const payload = {
        userUpdates: {
          fullName: editData.user.fullName,
          companyName: editData.user.companyName,
        },
      };

      const res = await fetch(" https://benchbackend-194z.onrender.com/api/editProfile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Failed to update user");

      setProfileData(result);
      setEditData({ ...editData, user: result.user });
      setEditingSection("");
      setSuccess("User profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCompany = async () => {
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const payload = {
        companyUpdates: {
          regesteredAddress: editData.company.regesteredAddress,
          businessAddress: editData.company.businessAddress,
          state: editData.company.state,
          city: editData.company.city,
          pincode: editData.company.pincode,
        },
      };

      const res = await fetch(" https://benchbackend-194z.onrender.com/api/editProfile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Failed to update company");

      setProfileData(result);
      setEditData({ ...editData, company: result.company });
      setEditingSection("");
      setSuccess("Company profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const handleCancel = (section) => {
    if (section === "user") setEditData((prev) => ({ ...prev, user: profileData.user }));
    if (section === "company")
      setEditData((prev) => ({ ...prev, company: profileData.company }));
    setEditingSection("");
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className={styles.profileContainer}>
      {/* <h2>My Profile</h2> */}

      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      <div className={styles.detailsGrid}>
        {/* --- USER DETAILS --- */}
        <div className={styles.card}>
          <h3>User Details</h3>
          {editingSection !== "user" ? (
            <>
              <p>
                <b>Full Name:</b> {profileData.user.fullName}
              </p>
              <p>
                <b>Company Name:</b> {profileData.user.companyName}
              </p>
              <p>
                <b>Email:</b> {profileData.user.email}
              </p>
            </>
          ) : (
            <>
              <div className={styles.inputGroup}>
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={editData.user.fullName || ""}
                  onChange={handleUserChange}
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={editData.user.companyName || ""}
                  onChange={handleUserChange}
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Email</label>
                <input type="email" value={editData.user.email || ""} disabled />
              </div>
            </>
          )}

          {/* Buttons */}
          <div className={styles.buttonGroup}>
            {editingSection !== "user" ? (
              <button
                className={styles.editButton}
                onClick={() => setEditingSection("user")}
              >
                Edit User
              </button>
            ) : (
              <>
                <button
                  className={styles.saveButton}
                  onClick={handleSaveUser}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  className={styles.cancelButton}
                  onClick={() => handleCancel("user")}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>

        {/* --- COMPANY DETAILS --- */}
        <div className={styles.card}>
          <h3>Company Details</h3>
          {editingSection !== "company" ? (
            <>
              <p>
                <b>GST Number:</b> {profileData.company.gstNumber}
              </p>
              <p>
                <b>PAN Number:</b> {profileData.company.panNumber}
              </p>
              <p>
                <b>CIN Number:</b> {profileData.company.cinNumber}
              </p>
              <p>
                <b>Type of Entity:</b> {profileData.company.typeOfEntity}
              </p>
              <p>
                <b>Industry Focus:</b> {profileData.company.industryFocus}
              </p>
              <p>
                <b>Registered Address:</b> {profileData.company.regesteredAddress}
              </p>
              <p>
                <b>Business Address:</b> {profileData.company.businessAddress}
              </p>
              <p>
                <b>State:</b> {profileData.company.state}
              </p>
              <p>
                <b>City:</b> {profileData.company.city}
              </p>
              <p>
                <b>Pincode:</b> {profileData.company.pincode}
              </p>
            </>
          ) : (
            <>
              {/* Disabled fields */}
              {["gstNumber", "panNumber", "cinNumber", "typeOfEntity", "industryFocus"].map((field) => (
                <div className={styles.inputGroup} key={field}>
                  <label>{field.replace(/([A-Z])/g, " $1")}</label>
                  <input type="text" value={editData.company[field] || ""} disabled />
                </div>
              ))}

              {/* Editable fields */}
              {["regesteredAddress", "businessAddress", "state", "city", "pincode"].map((field) => (
                <div className={styles.inputGroup} key={field}>
                  <label>{field.replace(/([A-Z])/g, " $1")}</label>
                  <input
                    type="text"
                    name={field}
                    value={editData.company[field] || ""}
                    onChange={handleCompanyChange}
                  />
                </div>
              ))}
            </>
          )}

          {/* Buttons */}
          <div className={styles.buttonGroup}>
            {editingSection !== "company" ? (
              <button
                className={styles.editButton}
                onClick={() => setEditingSection("company")}
              >
                Edit Company
              </button>
            ) : (
              <>
                <button
                  className={styles.saveButton}
                  onClick={handleSaveCompany}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  className={styles.cancelButton}
                  onClick={() => handleCancel("company")}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;