"use client"
import Link from 'next/link'
import Card from '@/components/ui/Card';
import Logo from '@/components/icons/Logo';

export default function NotFound() {
  return (
    <div className="flex justify-center height-screen-helper">
    <div className="flex flex-col justify-between max-w-lg p-3 m-auto w-80 ">
      <div className="flex justify-center pb-12 ">
        <Logo width="64px" height="64px" />
      </div>
      <Card
        title="Not Found"
      >
        <div className="grid gap-2">
          <div className="grid gap-1">
            <div className="flex items-center mb-4 mt-4">
              <p>Could not find requested resource</p>
            </div>
            <div className="flex flex-col items-center mb-4 mt-4">
              <Link href="/">Take Me Home</Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </div>
  );

}