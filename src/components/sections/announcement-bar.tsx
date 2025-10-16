import React from 'react';

const AnnouncementBar = () => {
  return (
    <div className="w-full bg-primary font-sans text-white">
      <div className="container flex min-h-[48px] flex-col items-center justify-center gap-4 py-3 text-center sm:flex-row sm:gap-6">
        <a
          href="https://exa.ai/blog/exa-api-2-0"
          className="text-sm font-medium tracking-wide transition-opacity hover:opacity-90"
        >
          Announcing Exa 2.0: Fastest search API, highest quality search
        </a>
        <div className="hidden h-4 w-px bg-white/30 sm:block" />
        <a href="https://exa.ai/careers" className="text-sm font-medium">
          <div className="whitespace-nowrap rounded-sm bg-white/15 px-3 py-1 transition-colors hover:bg-white/20">
            We're Hiring!
          </div>
        </a>
      </div>
    </div>
  );
};

export default AnnouncementBar;