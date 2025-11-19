export const metadata = {
  title: 'Sanity Studio',
  description: 'Content management for OS Presenter Site',
}

export default function StudioLayout({children}: {children: React.ReactNode}) {
  return <>{children}</>
}

export const dynamic = 'force-static'

