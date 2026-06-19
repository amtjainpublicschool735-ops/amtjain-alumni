// app/dashboard/page.tsx
import Link from 'next/link'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-indigo-600">Alumni Portal</h1>
            </div>
            <div className="flex items-center">
              <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">Sign Out</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          
          {/* Welcome Card */}
          <div className="bg-white overflow-hidden shadow rounded-lg mb-6">
            <div className="p-5">
              <h3 className="text-lg font-medium text-gray-900">Welcome to Alumni Portal</h3>
              <p className="mt-1 text-sm text-gray-500">You are successfully logged in!</p>
            </div>
          </div>

          {/* Alumni Directory */}
          <h2 className="text-xl font-bold text-gray-900 mb-4">Alumni Directory</h2>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            
            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">JS</div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">John Smith</h3>
                  <p className="text-xs text-gray-500">Class of 2020</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-500">Software Engineer at Google</p>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">EW</div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Emily Wilson</h3>
                  <p className="text-xs text-gray-500">Class of 2021</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-500">Data Analyst at Amazon</p>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">MJ</div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">Michael Jordan</h3>
                  <p className="text-xs text-gray-500">Class of 2019</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-500">Product Manager at Microsoft</p>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}