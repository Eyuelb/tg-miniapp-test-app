"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("home");
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  // ESC to close modal
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <main className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6 transition">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl font-bold text-center">
            Tailwind Component Playground
          </h1>

          {/* Toggle Dark Mode */}
          <div className="flex justify-end">
            <button
              onClick={() => setDark(!dark)}
              className="px-4 py-2 rounded-lg bg-gray-800 text-white dark:bg-white dark:text-black"
            >
              Toggle Dark
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            {["home", "components", "cards"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-lg ${
                  tab === t
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* HOME TAB */}
          {tab === "home" && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-4">
              
              {/* Input */}
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                className="w-full border px-3 py-2 rounded-lg text-black"
              />

              {/* Counter */}
              <div className="flex justify-between items-center">
                <span>Count: {count}</span>
                <button
                  onClick={() => setCount(count + 1)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                >
                  +
                </button>
              </div>

              {/* Alert */}
              {count > 5 && (
                <div className="p-3 bg-yellow-200 text-yellow-900 rounded-lg">
                  Count is getting high ⚠️
                </div>
              )}
            </div>
          )}

          {/* COMPONENTS TAB */}
          {tab === "components" && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-4">
              
              {/* Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setDropdown(!dropdown)}
                  className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg w-full"
                >
                  Toggle Dropdown
                </button>

                {dropdown && (
                  <div className="absolute mt-2 w-full bg-white dark:bg-gray-700 shadow rounded-lg p-2 space-y-2">
                    <div className="hover:bg-gray-100 dark:hover:bg-gray-600 p-2 rounded">
                      Option 1
                    </div>
                    <div className="hover:bg-gray-100 dark:hover:bg-gray-600 p-2 rounded">
                      Option 2
                    </div>
                  </div>
                )}
              </div>

              {/* Loader */}
              <button
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => setLoading(false), 2000);
                }}
                className="w-full bg-green-500 text-white py-2 rounded-lg"
              >
                Simulate Loading
              </button>

              {loading && (
                <div className="flex justify-center">
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                </div>
              )}

              {/* Modal Trigger */}
              <button
                onClick={() => setOpen(true)}
                className="w-full bg-purple-500 text-white py-2 rounded-lg"
              >
                Open Modal
              </button>
            </div>
          )}

          {/* CARDS TAB */}
          {tab === "cards" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow hover:scale-105 transition"
                >
                  <h3 className="font-semibold">Card {i}</h3>
                  <p className="text-sm text-gray-500">
                    This is a sample card.
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MODAL */}
        {open && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center"
            onClick={() => setOpen(false)}
          >
            <div
              className="bg-white dark:bg-gray-800 p-6 rounded-xl w-[300px]"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-lg font-bold mb-2">Modal</h2>
              <p className="text-sm mb-4">Hello {name || "Guest"}</p>

              <button
                onClick={() => setOpen(false)}
                className="w-full bg-red-500 text-white py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}