import React, { useState } from 'react';
import { Search, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Eye, EyeOff, LayoutGrid, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface TopNavigationProps {
  documentTitle: string;
  totalPages: number;
  currentPage: number;
  lastModified?: Date;
  onTitleChange?: (title: string) => void;
  onPageChange?: (page: number) => void;
  onZoomChange?: (zoom: number) => void;
  onToggleTools?: () => void;
  onViewModeChange?: (mode: 'single' | 'double') => void;
  toolsVisible?: boolean;
  viewMode?: 'single' | 'double';
  zoomLevel?: number;
}

export function TopNavigation({
  documentTitle,
  totalPages,
  currentPage,
  lastModified,
  onTitleChange,
  onPageChange,
  onZoomChange,
  onToggleTools,
  onViewModeChange,
  toolsVisible = true,
  viewMode = 'single',
  zoomLevel = 1
}: TopNavigationProps) {
  const [title, setTitle] = useState(documentTitle);
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleTitleBlur = () => {
    setIsEditingTitle(false);
    if (onTitleChange) {
      onTitleChange(title);
    }
  };

  const handleZoom = (direction: 'in' | 'out' | 'reset') => {
    if (!onZoomChange) return;
    
    let newZoom = zoomLevel;
    if (direction === 'in') {
      newZoom = Math.min(2.0, zoomLevel + 0.1);
    } else if (direction === 'out') {
      newZoom = Math.max(0.5, zoomLevel - 0.1);
    } else {
      newZoom = 1.0;
    }
    
    onZoomChange(newZoom);
  };

  const handlePageChange = (direction: 'prev' | 'next') => {
    if (!onPageChange) return;
    
    if (direction === 'prev' && currentPage > 1) {
      onPageChange(currentPage - 1);
    } else if (direction === 'next' && currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const formattedDate = lastModified
    ? new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }).format(lastModified)
    : '';

  return (
    <div className="h-[56px] w-full bg-[var(--color-background)] border-b border-[var(--color-divider)] flex items-center px-5 justify-between">
      {/* Left: User Avatar, Document Title & Metadata */}
      <div className="flex items-center space-x-3">
        {/* User Avatar */}
        <div className="w-8 h-8 bg-[var(--color-primary)] rounded-full flex items-center justify-center text-white font-semibold text-sm">
          U
        </div>

        {isEditingTitle ? (
          <Input
            value={title}
            onChange={handleTitleChange}
            onBlur={handleTitleBlur}
            onKeyDown={(e) => e.key === 'Enter' && handleTitleBlur()}
            className="w-72 h-9 text-lg font-semibold border-[var(--color-divider)] focus:border-[var(--color-primary)] focus:ring-[var(--color-focus-ring)]"
            autoFocus
          />
        ) : (
          <h1
            className="text-lg font-semibold cursor-pointer hover:text-[var(--color-primary)] transition-colors"
            onClick={() => setIsEditingTitle(true)}
          >
            {title}
          </h1>
        )}
        <div className="text-sm text-[var(--color-text-secondary)]">
          {totalPages} pages • Last modified {formattedDate}
        </div>
      </div>

      {/* Center: Search, Zoom, Page Navigation */}
      <div className="flex items-center space-x-6">
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[var(--color-text-secondary)]" />
          <Input
            placeholder="Search in document..."
            className="pl-10 h-9 bg-[var(--color-secondary-bg)] border-[var(--color-divider)] focus:border-[var(--color-primary)] focus:ring-[var(--color-focus-ring)] text-sm"
          />
        </div>

        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleZoom('out')}
            disabled={zoomLevel <= 0.5}
            className="h-8 w-8 hover:bg-[var(--color-secondary-bg)]"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            onClick={() => handleZoom('reset')}
            className="text-xs px-2 h-8 hover:bg-[var(--color-secondary-bg)]"
          >
            {Math.round(zoomLevel * 100)}%
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleZoom('in')}
            disabled={zoomLevel >= 2.0}
            className="h-8 w-8 hover:bg-[var(--color-secondary-bg)]"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handlePageChange('prev')}
            disabled={currentPage <= 1}
            className="h-8 w-8 hover:bg-[var(--color-secondary-bg)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-sm font-medium text-[var(--color-text-primary)] min-w-[60px] text-center">
            {currentPage} / {totalPages}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handlePageChange('next')}
            disabled={currentPage >= totalPages}
            className="h-8 w-8 hover:bg-[var(--color-secondary-bg)]"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Right: Tools Toggle, View Mode, User Profile */}
      <div className="flex items-center space-x-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleTools}
                className="h-8 w-8 hover:bg-[var(--color-secondary-bg)]"
              >
                {toolsVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{toolsVisible ? "Hide Tools" : "Show Tools"}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onViewModeChange?.(viewMode === 'single' ? 'double' : 'single')}
                className="h-8 w-8 hover:bg-[var(--color-secondary-bg)]"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>View Mode: {viewMode === 'single' ? 'Single Page' : 'Double Page'}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-[var(--color-secondary-bg)]">
              <User className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="text-sm">Profile</DropdownMenuItem>
            <DropdownMenuItem className="text-sm">Settings</DropdownMenuItem>
            <DropdownMenuItem className="text-sm text-red-600">Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default TopNavigation;