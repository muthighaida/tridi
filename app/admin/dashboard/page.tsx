'use client';

export default function DashboardPage() {
  return (
    <div className="p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </header>
      <main>
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Selamat Datang!</h2>
            <p>Gunakan sidebar di sebelah kiri untuk menavigasi dan mengelola konten website Anda.</p>
        </div>
      </main>
    </div>
  );
}