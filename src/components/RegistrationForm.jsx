import { useState } from 'react';

function RegistrationForm({ event }) {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    rollNumber: '',
    department: '',
    yearOfStudy: '1st Year',
  });

  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO (Team Member 2): Validate required fields, email format, and roll number format.
    // TODO (Team Member 2): Check for duplicate registration using isDuplicateRegistration().
    // TODO (Team Member 2): Save registration via saveRegistration() to LocalStorage.
    // TODO (Team Member 2): Redirect to /my-registrations or display confirmed registration receipt.

    console.log('Placeholder registration form submitted:', {
      eventId: event?.id,
      ...formData,
    });

    setStatusMessage(
      'Placeholder submission triggered. Registration saving and validation are not implemented yet.'
    );
  };

  return (
    <form className="basic-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          type="text"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          placeholder="Enter full name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Student Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="student@college.edu"
        />
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number</label>
        <input
          id="rollNumber"
          type="text"
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleChange}
          placeholder="e.g., CS2024001"
        />
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          id="department"
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
          placeholder="e.g., Computer Science"
        />
      </div>

      <div className="form-group">
        <label htmlFor="yearOfStudy">Year of Study</label>
        <select
          id="yearOfStudy"
          name="yearOfStudy"
          value={formData.yearOfStudy}
          onChange={handleChange}
        >
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>
      </div>

      <button type="submit" className="btn-primary">
        Submit Registration
      </button>

      {statusMessage && <p className="placeholder-notice">{statusMessage}</p>}
    </form>
  );
}

export default RegistrationForm;
