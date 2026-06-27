import React, { useEffect, useState } from 'react';
import { auth, db } from '../../firebase/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';

const Account = ({ currentUser, setCurrentUser }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    setName(currentUser.name || currentUser.displayName || '');
    setPhone(currentUser.phoneNumber || '');
    setCompany(currentUser.company || '');
    setLocation(currentUser.location || '');
  }, [currentUser]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!currentUser?.uid) return;

    setSubmitting(true);
    setMessage('');

    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const updatedData = {
        name: name.trim() || currentUser.displayName || currentUser.name,
        phoneNumber: phone.trim(),
        company: company.trim(),
        location: location.trim()
      };

      await updateDoc(userRef, updatedData);

      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { displayName: updatedData.name });
      }

      const nextUser = {
        ...currentUser,
        ...updatedData,
        displayName: updatedData.name
      };

      setCurrentUser?.(nextUser);
      setMessage('Profile updated successfully.');
    } catch (error) {
      console.error('Profile update failed:', error);
      setMessage('Unable to update profile. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!currentUser) {
    return (
      <section className="min-h-screen p-6">
        <h1 className="text-2xl font-semibold">Account</h1>
        <p className="mt-4 text-gray-500">You must be signed in to view account settings.</p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-white p-6 rounded-lg shadow-sm">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Account Settings</h1>
        <p className="text-gray-500 mt-2">Update your personal profile details and account preferences.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">Full Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-black"
              placeholder="Full name"
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">Email</label>
            <input
              value={currentUser.email || ''}
              disabled
              className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">Phone</label>
            <input
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-black"
              placeholder="Phone number"
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">Company</label>
            <input
              value={company}
              onChange={e => setCompany(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-black"
              placeholder="Company name"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-semibold text-gray-700">Location</label>
          <input
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-black"
            placeholder="City, state, country"
          />
        </div>

        {message && <p className="text-sm text-green-600">{message}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-900 disabled:opacity-60"
        >
          {submitting ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </section>
  );
};

export default Account;
