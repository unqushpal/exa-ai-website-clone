import * as React from "react";
import Link from "next/link";

export const KiboFooter = () => {
  return (
    <footer className="w-full bg-gray-50 border-t">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-700">© {new Date().getFullYear()} Exa. All rights reserved.</div>
        <div className="flex gap-4">
          <Link href="/privacy" className="text-sm text-gray-600">Privacy</Link>
          <Link href="/terms" className="text-sm text-gray-600">Terms</Link>
        </div>
      </div>
    </footer>
  );
};

export default KiboFooter;
