import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import {
  getEventRegistrationCount,
  isDuplicateRegistration,
  saveRegistration,
} from '../services/storage';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLL_REGEX = /^[A-Za-z0-9-]+$/;

function RegistrationForm({ event, onSuccess }) {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    rollNumber: '',
    department: '',
    yearOfStudy: '1st Year',
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [confirmedRegistration, setConfirmedRegistration] = useState(null);

  const registeredCount = event ? getEventRegistrationCount(event.id) : 0;
  const isFull = event ? registeredCount >= event.capacity : false;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'Student name is required.';
    }

    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Student email is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const trimmedRoll = formData.rollNumber.trim();
    if (!trimmedRoll) {
      nextErrors.rollNumber = 'Roll number is required.';
    } else if (!ROLL_REGEX.test(trimmedRoll) || trimmedRoll.length < 3) {
      nextErrors.rollNumber = 'Enter a valid alphanumeric roll number (min 3 characters).';
    }

    if (!formData.department.trim()) {
      nextErrors.department = 'Department is required.';
    }

    if (!formData.yearOfStudy.trim()) {
      nextErrors.yearOfStudy = 'Please select your year of study.';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!event) {
      setSubmitError('Please select a valid event before registering.');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (getEventRegistrationCount(event.id) >= event.capacity) {
      setSubmitError('This event has reached full capacity. Registration is closed.');
      return;
    }

    if (isDuplicateRegistration(event.id, formData.email, formData.rollNumber)) {
      setSubmitError(
        'You have already registered for this event with this email or roll number.'
      );
      return;
    }

    const result = saveRegistration({
      eventId: event.id,
      ...formData,
    });

    if (!result.success) {
      setSubmitError(result.message);
      return;
    }

    setConfirmedRegistration(result.registration);
    setErrors({});
    setFormData({
      studentName: '',
      email: '',
      rollNumber: '',
      department: '',
      yearOfStudy: '1st Year',
    });

    if (onSuccess) {
      onSuccess(result.registration);
    }
  };

  if (confirmedRegistration) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={40} aria-hidden="true" />
        <h3>Registration Confirmed</h3>
        <p>
          You are registered for <strong>{confirmedRegistration.eventTitle}</strong>.
        </p>
        <p>
          <strong>Registration ID:</strong> {confirmedRegistration.id}
        </p>
        <p>
          <strong>Student:</strong> {confirmedRegistration.studentName} (
          {confirmedRegistration.rollNumber})
        </p>
        <div className="success-actions">
          <Link to="/my-registrations" className="btn-primary">
            View My Registrations
          </Link>
          <Link to="/events" className="btn-secondary">
            Browse More Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="basic-form" onSubmit={handleSubmit} noValidate>
      {isFull && (
        <div className="form-error">
          This event has reached full capacity ({event.capacity} seats). Registration is closed.
        </div>
      )}

      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          type="text"
          name="studentName"
          value={formData.studentName}
          aria-invalid={Boolean(errors.studentName)}
          onChange={handleChange}
          placeholder="Enter full name"
          disabled={isFull}
        />
        {errors.studentName && <span className="field-error">{errors.studentName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Student Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          aria-invalid={Boolean(errors.email)}
          onChange={handleChange}
          placeholder="student@college.edu"
          disabled={isFull}
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number</label>
        <input
          id="rollNumber"
          type="text"
          name="rollNumber"
          value={formData.rollNumber}
          aria-invalid={Boolean(errors.rollNumber)}
          onChange={handleChange}
          placeholder="e.g., CS2024001"
          disabled={isFull}
        />
        {errors.rollNumber && <span className="field-error">{errors.rollNumber}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          id="department"
          type="text"
          name="department"
          value={formData.department}
          aria-invalid={Boolean(errors.department)}
          onChange={handleChange}
          placeholder="e.g., Computer Science"
          disabled={isFull}
        />
        {errors.department && <span className="field-error">{errors.department}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="yearOfStudy">Year of Study</label>
        <select
          id="yearOfStudy"
          name="yearOfStudy"
          value={formData.yearOfStudy}
          aria-invalid={Boolean(errors.yearOfStudy)}
          onChange={handleChange}
          disabled={isFull}
        >
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>
        {errors.yearOfStudy && <span className="field-error">{errors.yearOfStudy}</span>}
      </div>

      <button type="submit" className="btn-primary" disabled={isFull}>
        {isFull ? 'Event Full' : 'Submit Registration'}
      </button>

      {submitError && <p className="form-error" role="alert">{submitError}</p>}
    </form>
  );
}

export default RegistrationForm;