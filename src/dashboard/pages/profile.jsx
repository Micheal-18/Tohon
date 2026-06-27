import React, { useState } from 'react';
import { auth } from '../../firebase/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

const Profile = ({ currentUser }) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const userName = currentUser?.displayName || currentUser?.name || 'Admin';
  const email = currentUser?.email || 'no-email@example.com';

  const handlePasswordChange = async () => {
    setMessage('');
    setError('');
    if (!email) {
      setError('No email address available to send password reset.');
      return;
    }

    setSending(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Password reset email sent. Check your inbox.');
    } catch (err) {
      console.error('Password reset failed:', err);
      setError('Unable to send reset email. Please try again later.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="min-h-screen bg-white p-6 rounded-lg shadow-sm">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-gray-500 mt-2">Manage your account and profile details.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Account Summary</h2>
            <div className="space-y-4 text-sm text-gray-700">
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="font-medium">Full name</span>
                <span>{userName}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="font-medium">Email</span>
                <span>{email}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="font-medium">Role</span>
                <span>{currentUser?.role || 'Store Manager'}</span>
              </div>
              <div className="flex justify-between pt-3">
                <span className="font-medium">Member since</span>
                <span>{currentUser?.createdAt ? new Date(currentUser.createdAt.seconds * 1000).toLocaleDateString() : 'Not available'}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Security</h2>
            <div className="space-y-4 text-sm text-gray-700">
              <p>Password is securely stored and never visible to anyone.</p>
              {message && <p className="text-sm text-green-600">{message}</p>}
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                onClick={handlePasswordChange}
                disabled={sending}
                className="inline-flex items-center justify-center rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-900 disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Change Password'}
              </button>
            </div>
          </div>
        </div>

        <aside className="rounded-3xl border border-gray-200 p-6 shadow-sm bg-gray-50">
          <div className="mb-6">
            <h3 className="text-lg font-semibold">Profile details</h3>
            <p className="text-gray-500 text-sm mt-2">Keep your profile information up to date.</p>
          </div>
          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <p className="font-medium">Phone</p>
              <p>{currentUser?.phoneNumber || 'Not added'}</p>
            </div>
            <div>
              <p className="font-medium">Company</p>
              <p>{currentUser?.company || 'Tohon Fashion'}</p>
            </div>
            <div>
              <p className="font-medium">Location</p>
              <p>{currentUser?.location || 'Lagos, Nigeria'}</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Profile;
