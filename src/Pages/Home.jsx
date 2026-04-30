import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ThemeToggle from '../components/ui/ThemeToggle';

const Home = () => {
  const navigate = useNavigate();
  const [emailRemindersPaused, setEmailRemindersPaused] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Mock data
  const selectedPlatform = 'LeetCode';
  const preferredTime = '6:30 PM';

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 transition-colors duration-300">
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-linear-to-br from-blue-400 to-purple-400 shadow-md" />
            <span className="text-xl font-bold text-gray-800">
              Just<span className="text-blue-500">One</span>
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" onClick={() => navigate('/preferences')}>
              Edit Preferences
            </Button>
            <Button variant="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Hi 👋</h1>
          <p className="text-gray-600">Welcome back! Here's your daily update.</p>
        </div>

        <Card className="mb-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Today's Selection
              </h2>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium border border-blue-200">
                {selectedPlatform}
              </span>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <p className="text-gray-600">
                Your next problem will arrive at your preferred time.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Preferred time:{' '}
                <span className="font-medium text-gray-700">
                  {preferredTime}
                </span>
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Settings</h2>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="font-medium text-gray-800">Edit Preferences</p>
                <p className="text-sm text-gray-500">
                  Change platform, frequency, or time
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={() => navigate('/preferences')}
              >
                Edit
              </Button>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-gray-800">
                  Pause Email Reminders
                </p>
                <p className="text-sm text-gray-500">
                  Temporarily stop receiving daily problems
                </p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailRemindersPaused}
                  onChange={(e) =>
                    setEmailRemindersPaused(e.target.checked)
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-500 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:bg-white after:rounded-full after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Home;
