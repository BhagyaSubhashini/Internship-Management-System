import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./styles.css";

const Profile = () => {
    const { userId } = useParams(); // Get userId from URL
    const navigate = useNavigate(); // For navigation
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editMode, setEditMode] = useState({
        personalInfo: false,
        professionalDetails: false,
        education: false,
        skills: false,
        projects: false,
        socialContact: false,
        internshipCompletion: false,
    });
    const [formData, setFormData] = useState({
        userId: "",
        role: "",
        profile_pic: "",
        bio: "",
        name: "",
        email: "",
        phone_number: "",
        date_of_birth: "",
        gender: "",
        nationality: "",
        address: "",
        city: "",
        state_province: "",
        languages_spoken: "",
        companyName: "",
        roleJobTitle: "",
        startDate: "",
        endDate: "",
        internshipType: "",
        workLocation: "",
        currentSalary: "",
        previousEmployers: "",
        yearsOfExperience: "",
        degree: "",
        university: "University of Colombo",
        department: "",
        startYear: "",
        endYear: "",
        gpaPercentage: "",
        certificationsCourses: "",
        technicalSkills: "",
        softSkills: "",
        programmingLanguages: "",
        frameworksLibraries: "",
        databases: "",
        toolsSoftware: "",
        cloudPlatforms: "",
        operatingSystem: "",
        projectTitle: "",
        projectDescription: "",
        technologiesUsed: "",
        projectStartDate: "",
        projectEndDate: "",
        projectRole: "",
        projectOutcome: "",
        projectFile: "",
        linkedinProfile: "",
        githubProfile: "",
        portfolioWebsite: "",
        personalBlog: "",
        twitterHandle: "",
        completionDate: "",
        certificateOfCompletion: "",
        finalFeedback: "",
    });

    // Dropdown options
    const genderOptions = ["Male", "Female", "Other"];
    const provinceOptions = [
        "Central", "Eastern", "Northern", "North Central", "North Western",
        "Sabaragamuwa", "Southern", "Uva", "Western"
    ];
    const nationalityOptions = ["Sinhala", "Tamil", "Islam", "Other"];

    const interntOptions = [
        "Software Developer",
        "Data Analyst",
        "Cybersecurity Analyst",
        "Cloud Engineer",
        "Web Developer",
        "IT Support Specialist",
        "AI/ML Engineer",
        "Mobile App Developer",
        "UI/UX Designer",
        "DevOps Engineer"
      ];
      

    const token = localStorage.getItem("token"); // Get JWT token

    // Fetch User Profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get(`http://localhost:5001/profile/${userId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUser(response.data);
                setFormData(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [userId, token]);

    // Fetch Professional Details
    useEffect(() => {
        const fetchProfessionalDetails = async () => {
            try {
                const response = await axios.get(`http://localhost:5001/profile/${userId}/professional-details`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setFormData((prevData) => ({ ...prevData, ...response.data }));
            } catch (err) {
                console.error("Failed to fetch professional details:", err);
            }
        };

        fetchProfessionalDetails();
    }, [userId, token]);

    // Update Professional Details
    const handleUpdateProfessionalDetails = async () => {
        try {
            await axios.put(`http://localhost:5001/profile/${userId}/professional-details`, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            alert("Professional details updated successfully!");
            setEditMode({ ...editMode, professionalDetails: false });
        } catch (err) {
            console.error("Failed to update professional details:", err);
        }
    };

    // Handle Form Input Change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle File Upload
    const handleFileUpload = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.files[0] });
    };

    // Update Profile
    const handleUpdate = async (section) => {
        try {
            await axios.put(`http://localhost:5001/profile/${userId}`, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            alert(`${section} updated successfully!`);
            setEditMode({ ...editMode, [section]: false });
        } catch (err) {
            console.error(err);
        }
    };

    // Logout Function
    const handleLogout = () => {
        localStorage.removeItem("token"); // Remove token
        navigate("/login"); // Redirect to login page
    };

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
    if (error) return <div className="flex justify-center items-center h-screen text-red-500">Error: {error}</div>;

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
            {/* Fixed Side Navigation Bar */}
            <header className="bg-blue-500 text-white p-4 fixed w-full z-10 shadow-lg">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Profile </h1>
                    <nav className="flex space-x-4">
                        <button
                            onClick={() => navigate("/announcements")}
                            className="hover:bg-blue-700 px-4 py-2 rounded transition duration-300"
                        >
                            Announcement Center
                        </button>
                        <button
                            onClick={() => navigate("/downloadableResources")}
                            className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
                        >
                            Downloadable Resources
                        </button>
                        <button
                            onClick={() => navigate("/community-forum")}
                            className="hover:bg-blue-700 px-4 py-2 rounded transition duration-300"
                        >
                            Community Forum
                        </button>
                        <button
                            onClick={() => navigate("/intern-details")}
                            className="hover:bg-blue-700 px-4 py-2 rounded transition duration-300"
                        >
                            Intern Details Wall
                        </button>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-700 px-4 py-2 rounded transition duration-300"
                        >
                            Logout
                        </button>
                    </nav>
                </div>
            </header>

            {/* Fixed Sidebar */}
            <div className="w-64 bg-blue-600 text-white p-4 fixed h-full mt-16 hidden md:block">
               
                <nav className="space-y-2">
                    <button onClick={() => document.getElementById("personal-info").scrollIntoView()} className="block w-full text-left p-2 hover:bg-blue-700 rounded">
                        Personal Information
                    </button>
                    <button onClick={() => document.getElementById("professional-details").scrollIntoView()} className="block w-full text-left p-2 hover:bg-blue-700 rounded">
                        Professional Details
                    </button>
                    <button onClick={() => document.getElementById("education").scrollIntoView()} className="block w-full text-left p-2 hover:bg-blue-700 rounded">
                        Education
                    </button>
                    <button onClick={() => document.getElementById("skills").scrollIntoView()} className="block w-full text-left p-2 hover:bg-blue-700 rounded">
                        Skills & Expertise
                    </button>
                    <button onClick={() => document.getElementById("projects").scrollIntoView()} className="block w-full text-left p-2 hover:bg-blue-700 rounded">
                        Projects
                    </button>
                    <button onClick={() => document.getElementById("social-contact").scrollIntoView()} className="block w-full text-left p-2 hover:bg-blue-700 rounded">
                        Social & Contact
                    </button>
                    <button onClick={() => document.getElementById("internship-completion").scrollIntoView()} className="block w-full text-left p-2 hover:bg-blue-700 rounded">
                        Internship Completion
                    </button>
                   
                </nav>
            </div>

            {/* Profile Content */}
            <div className="flex-1 p-6 ml-0 md:ml-64 mt-16 overflow-x-auto">
                {/* Profile Header */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <div className="flex items-center space-x-4">
                        <img
                            src={formData.profile_pic || "default.jpg"}
                            alt="Profile"
                            className="w-24 h-24 rounded-full"
                        />
                        <div>
                            <h1 className="text-2xl font-bold">{formData.name || "Your Profile"}</h1>
                            <h6 className="text-2xl font-bold">{formData.userId || "Your Userid"}</h6>
                            <h6 className="text-2xl font-bold">{formData.role}</h6>
                            <p className="text-gray-600">{formData.bio || "No bio provided"}</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <button
                            onClick={() => setEditMode({ ...editMode, personalInfo: true })}
                            className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded"
                        >
                            Update Profile Picture & Bio
                        </button>
                    </div>
                </div>

                {/* Personal Information */}
                <Section
                    id="personal-info"
                    title="Personal Information"
                    editMode={editMode.personalInfo}
                    onEdit={() => setEditMode({ ...editMode, personalInfo: true })}
                    onSave={() => handleUpdate("personalInfo")}
                    onCancel={() => setEditMode({ ...editMode, personalInfo: false })}
                >
                    <InputField label="Name" name="name" type="text" value={formData.name} onChange={handleChange} editMode={editMode.personalInfo} />
                    <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} editMode={editMode.personalInfo} />
                    <InputField label="Phone Number" name="phone_number" type="tel" value={formData.phone_number} onChange={handleChange} editMode={editMode.personalInfo} />
                    <InputField label="Date of Birth" name="date_of_birth" type="date" value={formData.date_of_birth} onChange={handleChange} editMode={editMode.personalInfo} />
                    <DropdownField label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={genderOptions} editMode={editMode.personalInfo} />
                    <DropdownField label="Nationality" name="nationality" value={formData.nationality} onChange={handleChange} options={nationalityOptions} editMode={editMode.personalInfo} />
                    <InputField label="Address" name="address" type="text" value={formData.address} onChange={handleChange} editMode={editMode.personalInfo} />
                    <InputField label="City" name="city" type="text" value={formData.city} onChange={handleChange} editMode={editMode.personalInfo} />
                    <DropdownField label="Province" name="state_province" value={formData.state_province} onChange={handleChange} options={provinceOptions} editMode={editMode.personalInfo} />
                    <InputField label="Languages Spoken" name="languages_spoken" type="text" value={formData.languages_spoken} onChange={handleChange} editMode={editMode.personalInfo} />
                    <InputField label="Bio" name="bio" type="text" value={formData.bio} onChange={handleChange} editMode={editMode.personalInfo} />
                    <InputField label="Profile Picture:" name="profile_pic" type="text" value={formData.profile_pic} onChange={handleChange} editMode={editMode.personalInfo} />
                </Section>

                {/* Professional Details */}
                <Section
                    id="professional-details"
                    title="Professional Details"
                    editMode={editMode.professionalDetails}
                    onEdit={() => setEditMode({ ...editMode, professionalDetails: true })}
                    onSave={handleUpdateProfessionalDetails}
                    onCancel={() => setEditMode({ ...editMode, professionalDetails: false })}
                >
                    <InputField label="UserId" name="userId" value={formData.userId} onChange={handleChange} editMode={editMode.professionalDetails} />
                    <InputField label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange} editMode={editMode.professionalDetails} />
                    <InputField label="Role/Job Title" name="roleJobTitle" value={formData.roleJobTitle} onChange={handleChange} editMode={editMode.professionalDetails} />
                    <InputField label="Start Date" name="startDate" value={formData.startDate} onChange={handleChange} editMode={editMode.professionalDetails} type="date" />
                    <InputField label="End Date" name="endDate" value={formData.endDate} onChange={handleChange} editMode={editMode.professionalDetails} type="date" />
                    <InputField label="Internship Type" name="internshipType" value={formData.internshipType} onChange={handleChange} editMode={editMode.professionalDetails} />
                    <InputField label="Work Location" name="workLocation" value={formData.workLocation} onChange={handleChange} editMode={editMode.professionalDetails} />
                    <InputField label="Current Salary" name="currentSalary" value={formData.currentSalary} onChange={handleChange} editMode={editMode.professionalDetails} />
                    <InputField label="Previous Employers" name="previousEmployers" value={formData.previousEmployers} onChange={handleChange} editMode={editMode.professionalDetails} />
                    <InputField label="Years of Experience" name="yearsOfExperience" value={formData.yearsOfExperience} onChange={handleChange} editMode={editMode.professionalDetails} />
                </Section>

                {/* Education */}
                <Section
                    id="education"
                    title="Education"
                    editMode={editMode.education}
                    onEdit={() => setEditMode({ ...editMode, education: true })}
                    onSave={() => handleUpdate("education")}
                    onCancel={() => setEditMode({ ...editMode, education: false })}
                >
                    <InputField label="Degree" name="degree" value={formData.degree} onChange={handleChange} editMode={editMode.education} />
                    <InputField label="University" name="university" value={formData.university} onChange={handleChange} editMode={editMode.education} />
                    <InputField label="Department" name="department" value={formData.department} onChange={handleChange} editMode={editMode.education} />
                    <InputField label="Start Year" name="startYear" value={formData.startYear} onChange={handleChange} editMode={editMode.education} />
                    <InputField label="End Year" name="endYear" value={formData.endYear} onChange={handleChange} editMode={editMode.education} />
                    <InputField label="GPA/Percentage" name="gpaPercentage" value={formData.gpaPercentage} onChange={handleChange} editMode={editMode.education} />
                    <InputField label="Certifications & Courses" name="certificationsCourses" value={formData.certificationsCourses} onChange={handleChange} editMode={editMode.education} />
                </Section>

                {/* Skills & Expertise */}
                <Section
                    id="skills"
                    title="Skills & Expertise"
                    editMode={editMode.skills}
                    onEdit={() => setEditMode({ ...editMode, skills: true })}
                    onSave={() => handleUpdate("skills")}
                    onCancel={() => setEditMode({ ...editMode, skills: false })}
                >
                    <InputField label="Technical Skills" name="technicalSkills" value={formData.technicalSkills} onChange={handleChange} editMode={editMode.skills} />
                    <InputField label="Soft Skills" name="softSkills" value={formData.softSkills} onChange={handleChange} editMode={editMode.skills} />
                    <InputField label="Programming Languages" name="programmingLanguages" value={formData.programmingLanguages} onChange={handleChange} editMode={editMode.skills} />
                    <InputField label="Frameworks & Libraries" name="frameworksLibraries" value={formData.frameworksLibraries} onChange={handleChange} editMode={editMode.skills} />
                    <InputField label="Databases" name="databases" value={formData.databases} onChange={handleChange} editMode={editMode.skills} />
                    <InputField label="Tools & Software" name="toolsSoftware" value={formData.toolsSoftware} onChange={handleChange} editMode={editMode.skills} />
                    <InputField label="Cloud Platforms" name="cloudPlatforms" value={formData.cloudPlatforms} onChange={handleChange} editMode={editMode.skills} />
                    <InputField label="Operating System" name="operatingSystem" value={formData.operatingSystem} onChange={handleChange} editMode={editMode.skills} />
                </Section>

                {/* Projects */}
                <Section
                    id="projects"
                    title="Projects"
                    editMode={editMode.projects}
                    onEdit={() => setEditMode({ ...editMode, projects: true })}
                    onSave={() => handleUpdate("projects")}
                    onCancel={() => setEditMode({ ...editMode, projects: false })}
                >
                    <InputField label="Project Title" name="projectTitle" value={formData.projectTitle} onChange={handleChange} editMode={editMode.projects} />
                    <TextAreaField label="Project Description" name="projectDescription" value={formData.projectDescription} onChange={handleChange} editMode={editMode.projects} />
                    <InputField label="Technologies Used" name="technologiesUsed" value={formData.technologiesUsed} onChange={handleChange} editMode={editMode.projects} />
                    <InputField label="Start Date" name="projectStartDate" value={formData.projectStartDate} onChange={handleChange} editMode={editMode.projects} />
                    <InputField label="End Date" name="projectEndDate" value={formData.projectEndDate} onChange={handleChange} editMode={editMode.projects} />
                    <InputField label="Project Role" name="projectRole" value={formData.projectRole} onChange={handleChange} editMode={editMode.projects} />
                    <InputField label="Project Outcome" name="projectOutcome" value={formData.projectOutcome} onChange={handleChange} editMode={editMode.projects} />
                    <FileUploadField label="Project File" name="projectFile" onChange={handleFileUpload} editMode={editMode.projects} />
                </Section>

                {/* Social & Contact Information */}
                <Section
                    id="social-contact"
                    title="Social & Contact Information"
                    editMode={editMode.socialContact}
                    onEdit={() => setEditMode({ ...editMode, socialContact: true })}
                    onSave={() => handleUpdate("socialContact")}
                    onCancel={() => setEditMode({ ...editMode, socialContact: false })}
                >
                    <InputField label="LinkedIn Profile" name="linkedinProfile" value={formData.linkedinProfile} onChange={handleChange} editMode={editMode.socialContact} />
                    <InputField label="GitHub Profile" name="githubProfile" value={formData.githubProfile} onChange={handleChange} editMode={editMode.socialContact} />
                    <InputField label="Portfolio Website" name="portfolioWebsite" value={formData.portfolioWebsite} onChange={handleChange} editMode={editMode.socialContact} />
                    <InputField label="Personal Blog" name="personalBlog" value={formData.personalBlog} onChange={handleChange} editMode={editMode.socialContact} />
                    <InputField label="Twitter Handle" name="twitterHandle" value={formData.twitterHandle} onChange={handleChange} editMode={editMode.socialContact} />
                </Section>

                {/* Internship Completion */}
                <Section
                    id="internship-completion"
                    title="Internship Completion"
                    editMode={editMode.internshipCompletion}
                    onEdit={() => setEditMode({ ...editMode, internshipCompletion: true })}
                    onSave={() => handleUpdate("internshipCompletion")}
                    onCancel={() => setEditMode({ ...editMode, internshipCompletion: false })}
                >
                    <InputField label="Completion Date" name="completionDate" value={formData.completionDate} onChange={handleChange} editMode={editMode.internshipCompletion} />
                    <FileUploadField label="Certificate of Completion" name="certificateOfCompletion" onChange={handleFileUpload} editMode={editMode.internshipCompletion} />
                    <TextAreaField label="Final Feedback from Intern" name="finalFeedback" value={formData.finalFeedback} onChange={handleChange} editMode={editMode.internshipCompletion} />
                </Section>
            </div>
        </div>
    );
};

// Reusable Section Component
const Section = ({ id, title, editMode, onEdit, onSave, onCancel, children }) => (
    <div id={id} className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">{title}</h3>
            {!editMode ? (
                <button onClick={onEdit} className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">
                    Edit
                </button>
            ) : (
                <div className="flex gap-2">
                    <button onClick={onSave} className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded">
                        Save
                    </button>
                    <button onClick={onCancel} className="bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded">
                        Cancel
                    </button>
                </div>
            )}
        </div>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

// Reusable Input Field Component
const InputField = ({ label, name, value, onChange, editMode, type = "text" }) => (
    <div>
        <label className="block text-sm text-gray-600">{label}</label>
        {editMode ? (
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className="w-full p-2 border rounded-lg"
            />
        ) : (
            <p className="font-medium">{value || "Not provided"}</p>
        )}
    </div>
);

// Reusable Dropdown Field Component
const DropdownField = ({ label, name, value, onChange, options, editMode }) => (
    <div>
        <label className="block text-sm text-gray-600">{label}</label>
        {editMode ? (
            <select
                name={name}
                value={value}
                onChange={onChange}
                className="w-full p-2 border rounded-lg"
            >
                <option value="">Select {label}</option>
                {options.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>
        ) : (
            <p className="font-medium">{value || "Not provided"}</p>
        )}
    </div>
);

// Reusable TextArea Field Component
const TextAreaField = ({ label, name, value, onChange, editMode }) => (
    <div>
        <label className="block text-sm text-gray-600">{label}</label>
        {editMode ? (
            <textarea
                name={name}
                value={value}
                onChange={onChange}
                className="w-full p-2 border rounded-lg"
                rows="4"
            />
        ) : (
            <p className="font-medium">{value || "Not provided"}</p>
        )}
    </div>
);

// Reusable File Upload Field Component
const FileUploadField = ({ label, name, onChange, editMode }) => (
    <div>
        <label className="block text-sm text-gray-600">{label}</label>
        {editMode ? (
            <input
                type="file"
                name={name}
                onChange={onChange}
                className="w-full p-2 border rounded-lg"
            />
        ) : (
            <p className="font-medium">File uploaded</p>
        )}
    </div>
);

export default Profile;