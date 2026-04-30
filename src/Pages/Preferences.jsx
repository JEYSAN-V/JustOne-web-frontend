import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ThemeToggle from "../components/ui/ThemeToggle";

const Preferences = () => {
  const [platforms, setPlatforms] = useState({
    leetcode: false,
    geeksforgeeks: false,
  });
  const [frequency, setFrequency] = useState("daily");
  const [preferredTime, setPreferredTime] = useState("18:30");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handlePlatformChange = (platform) => {
    setPlatforms((prev) => ({
      ...prev,
      [platform]: !prev[platform],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if at least one platform is selected
    if (!platforms.leetcode && !platforms.geeksforgeeks) {
      setError("Please select at least one platform");
      return;
    }

    setError("");
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Simulate success - redirect to home
      navigate("/home");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 px-4 py-12 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-10 w-10 rounded-xl bg-linear-to-br from-blue-400 to-purple-400 shadow-md" />
            <span className="text-2xl font-bold text-gray-800">
              Just<span className="text-blue-500">One</span>
            </span>
          </div>
          <div className="flex items-center justify-center gap-3 mb-4">
            <h1 className="text-3xl font-bold text-gray-800">
              Set Your Preferences
            </h1>
            <ThemeToggle />
          </div>
          <p className="text-gray-600">
            Choose how you want to receive your daily coding problems
          </p>
        </div>

        <Card>
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-red-600 shrink-0 h-5 w-5 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-red-800 text-sm">{error}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Platform Selection */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Platform Selection
              </h2>
              <div className="space-y-3">
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={platforms.leetcode}
                    onChange={() => handlePlatformChange("leetcode")}
                    className="w-5 h-5 text-blue-500 rounded border-gray-300 bg-white focus:ring-blue-400"
                  />
                  <span className="ml-3 text-gray-700 font-medium">
                    LeetCode
                  </span>
                </label>
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={platforms.geeksforgeeks}
                    onChange={() => handlePlatformChange("geeksforgeeks")}
                    className="w-5 h-5 text-blue-500 rounded border-gray-300 bg-white focus:ring-blue-400"
                  />
                  <span className="ml-3 text-gray-700 font-medium">
                    GeeksforGeeks
                  </span>
                </label>
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={platforms.leetcode && platforms.geeksforgeeks}
                    onChange={() => {
                      const bothSelected =
                        platforms.leetcode && platforms.geeksforgeeks;
                      setPlatforms({
                        leetcode: !bothSelected,
                        geeksforgeeks: !bothSelected,
                      });
                    }}
                    className="w-5 h-5 text-blue-500 rounded border-gray-300 bg-white focus:ring-blue-400"
                  />
                  <span className="ml-3 text-gray-700 font-medium">Both</span>
                </label>
              </div>
            </div>

            {/* Frequency */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Frequency
              </h2>
              <div className="space-y-3">
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="frequency"
                    value="daily"
                    checked={frequency === "daily"}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-5 h-5 text-blue-500 border-gray-300 bg-white focus:ring-blue-400"
                  />
                  <span className="ml-3 text-gray-700 font-medium">Daily</span>
                </label>
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Preferred Time
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="text-gray-700 font-medium whitespace-nowrap">
                  Preferred Time:
                </label>
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="px-4 py-2 border border-gray-200 bg-white text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <span className="text-gray-600 text-sm">
                    {new Date(`2000-01-01T${preferredTime}`).toLocaleTimeString(
                      "en-US",
                      { hour: "numeric", minute: "2-digit", hour12: true },
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                variant="primary"
                disabled={loading}
                className="w-full"
              >
                {loading ? "Saving..." : "Save Preferences"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Preferences;
