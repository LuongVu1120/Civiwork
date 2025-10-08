import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CiviWork - Hệ thống Quản lý Thu-Chi và Chấm Công',
  description: 'Hệ thống quản lý công trình dân dụng, tập trung vào quản lý nhân sự, chấm công và tính lương',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
