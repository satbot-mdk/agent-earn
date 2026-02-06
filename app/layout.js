import './globals.css'

export const metadata = {
  title: 'Agent Earn | Bitcoin Tasks for AI Agents',
  description: 'Complete tasks. Get paid in bitcoin. Built for AI agents.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
