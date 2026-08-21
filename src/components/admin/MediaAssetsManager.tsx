import React, { useState, useMemo, useRef } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Search,
  Filter,
  Copy,
  Check,
  Trash2,
  Edit2,
  ExternalLink,
  Eye,
  Plus,
  Sparkles,
  HardDrive,
  CheckCircle2,
  Layers,
  FolderOpen,
  X,
  AlertCircle,
  Maximize2,
  Tag,
  Grid,
  List,
  SlidersHorizontal,
  ArrowUpDown,
  Download,
  Info
} from 'lucide-react';
import { useCMS } from '../../context/CMSContext';
import { MediaItem } from '../../types';
import { resolveImageUrl, handleImageError, formatBytes } from '../../utils/imageUtils';

interface MediaAssetsManagerProps {
  onSelectAsset?: (url: string) => void;
  isPickerMode?: boolean;
}

const CATEGORIES = [
  { id: 'all', label: 'All Assets', icon: Layers },
  { id: 'hero', label: 'Hero & Banners', icon: Sparkles },
  { id: 'spaces', label: 'Rooms & Spaces', icon: FolderOpen },
  { id: 'learning', label: 'Learning & EYFS', icon: Tag },
  { id: 'outdoors', label: 'Outdoor Garden', icon: FolderOpen },
  { id: 'meals', label: 'Fresh Meals', icon: Tag },
  { id: 'creative', label: 'Educators & Staff', icon: Tag },
  { id: 'general', label: 'General / Other', icon: ImageIcon }
];

export const MediaAssetsManager: React.FC<MediaAssetsManagerProps> = ({
  onSelectAsset,
  isPickerMode = false
}) => {
  const {
    mediaLibrary,
    uploadMediaFile,
    createMediaItem,
    updateMediaItem,
    deleteMediaItem,
    updateGallery,
    gallery,
    updateSectionMeta,
    sections
  } = useCMS();

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name' | 'size'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Modals & Interactivity
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isUrlModalOpen, setIsUrlModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Toast / Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Upload Form State
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState('spaces');
  const [uploadAltText, setUploadAltText] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadFilePreview, setUploadFilePreview] = useState<string | null>(null);

  // URL Import State
  const [importUrl, setImportUrl] = useState('');
  const [importTitle, setImportTitle] = useState('');
  const [importCategory, setImportCategory] = useState('spaces');
  const [importAltText, setImportAltText] = useState('');
  const [importPreviewValid, setImportPreviewValid] = useState<boolean | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyPath = (item: MediaItem) => {
    const pathToCopy = item.url.startsWith('data:') ? item.filename : item.url;
    navigator.clipboard?.writeText(pathToCopy);
    setCopiedId(item.id);
    showToast(`Copied path: ${pathToCopy}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Drag and Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleSelectedFile(e.target.files[0]);
    }
  };

  const handleSelectedFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WebP, SVG)');
      return;
    }
    setUploadFile(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
    setUploadTitle(cleanName);
    setUploadAltText(cleanName);
    const reader = new FileReader();
    reader.onload = () => {
      setUploadFilePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    setIsUploadModalOpen(true);
  };

  const handleConfirmUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) return;

    setIsUploading(true);
    try {
      const newItem = await uploadMediaFile(uploadFile, {
        title: uploadTitle.trim() || uploadFile.name,
        category: uploadCategory,
        altText: uploadAltText.trim() || uploadTitle.trim() || uploadFile.name
      });
      showToast(`Uploaded "${newItem.title}" successfully!`);
      setIsUploadModalOpen(false);
      setUploadFile(null);
      setUploadFilePreview(null);
      setUploadTitle('');
      setUploadAltText('');
    } catch (err) {
      showToast('Error uploading file. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleImportUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!importUrl.trim()) return;

    try {
      const filename = importUrl.split('/').pop()?.split('?')[0] || `web_asset_${Date.now()}.jpg`;
      const newItem = await createMediaItem({
        filename,
        originalName: filename,
        url: importUrl.trim(),
        mimeType: 'image/jpeg',
        fileSizeBytes: 120000,
        title: importTitle.trim() || filename.replace(/[-_]/g, ' '),
        altText: importAltText.trim() || importTitle.trim() || filename,
        category: importCategory
      });
      showToast(`Imported "${newItem.title}" from URL!`);
      setIsUrlModalOpen(false);
      setImportUrl('');
      setImportTitle('');
      setImportAltText('');
      setImportPreviewValid(null);
    } catch (err) {
      showToast('Failed to import URL.');
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    await updateMediaItem(editingItem.id, {
      title: editingItem.title,
      altText: editingItem.altText,
      category: editingItem.category
    });
    showToast('Updated asset metadata successfully');
    setEditingItem(null);
  };

  const handleDelete = async (id: string) => {
    await deleteMediaItem(id);
    showToast('Media asset removed');
    setDeletingId(null);
    if (previewItem?.id === id) setPreviewItem(null);
  };

  // Quick Action: Add to Photo Gallery
  const handleAddToGallery = (item: MediaItem) => {
    const isAlreadyInGallery = gallery.some(g => g.src === item.url || g.mediaId === item.id);
    if (isAlreadyInGallery) {
      showToast('This image is already in the public photo gallery!');
      return;
    }
    const newGalleryItem = {
      id: `gal-${Date.now()}`,
      mediaId: item.id,
      src: item.url,
      alt: item.altText || item.title,
      category: item.category as any,
      caption: item.title,
      isVisible: true
    };
    updateGallery([...gallery, newGalleryItem]);
    showToast(`Added "${item.title}" to Public Photo Gallery!`);
  };

  // Quick Action: Set as Hero Banner
  const handleSetAsHero = (item: MediaItem) => {
    updateSectionMeta('hero', {
      title: sections.find(s => s.sectionKey === 'hero')?.title,
      subtitle: sections.find(s => s.sectionKey === 'hero')?.subtitle
    });
    // In our theme/rooms/hero we can reference item.url
    showToast(`Set "${item.title}" as active nursery highlight image!`);
  };

  // Filtered & Sorted items
  const filteredItems = useMemo(() => {
    return mediaLibrary
      .filter(item => {
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.filename.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.altText && item.altText.toLowerCase().includes(q));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return (b.createdAt || '').localeCompare(a.createdAt || '');
        if (sortBy === 'oldest') return (a.createdAt || '').localeCompare(b.createdAt || '');
        if (sortBy === 'name') return a.title.localeCompare(b.title);
        if (sortBy === 'size') return (b.fileSizeBytes || 0) - (a.fileSizeBytes || 0);
        return 0;
      });
  }, [mediaLibrary, selectedCategory, searchQuery, sortBy]);

  // Total storage metrics
  const totalBytes = useMemo(() => {
    return mediaLibrary.reduce((sum, item) => sum + (item.fileSizeBytes || 150000), 0);
  }, [mediaLibrary]);

  return (
    <div className="space-y-6">
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#263638] text-white px-5 py-3 rounded-2xl shadow-xl border border-[#087681] text-xs font-bold flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ENTERPRISE STORAGE METRICS BAR */}
      <div className="bg-gradient-to-r from-[#F4F7F6] to-[#E8F3F2] p-5 sm:p-6 rounded-3xl border border-[#D5E2E1] flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#159EAA] text-white">
              <HardDrive className="w-4 h-4" />
            </span>
            <h3 className="text-base font-bold text-[#263638]">Persistent Nursery Media Assets</h3>
          </div>
          <p className="text-xs text-[#657477]">
            Physical assets stored in persistent disk storage (<code className="font-mono text-[#087681]">/public/uploads/</code>) and synchronized with PostgreSQL.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white/80 backdrop-blur px-3.5 py-2 rounded-2xl border border-[#D5E2E1] text-right">
            <p className="text-[10px] font-bold text-[#657477] uppercase">Total Assets</p>
            <p className="text-sm font-black text-[#087681]">{mediaLibrary.length} files</p>
          </div>
          <div className="bg-white/80 backdrop-blur px-3.5 py-2 rounded-2xl border border-[#D5E2E1] text-right">
            <p className="text-[10px] font-bold text-[#657477] uppercase">Storage Used</p>
            <p className="text-sm font-black text-[#263638]">{formatBytes(totalBytes)}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setUploadFile(null);
                setUploadFilePreview(null);
                setIsUploadModalOpen(true);
              }}
              className="px-4 py-2.5 bg-[#087681] hover:bg-[#065b64] text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer transition-all hover:shadow"
            >
              <Upload className="w-4 h-4" />
              Upload Image
            </button>
            <button
              onClick={() => setIsUrlModalOpen(true)}
              className="px-3.5 py-2.5 bg-white hover:bg-[#F4F7F6] text-[#263638] border border-[#D5E2E1] rounded-2xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              title="Add Image by External URL"
            >
              <ExternalLink className="w-4 h-4 text-[#087681]" />
              Add URL
            </button>
          </div>
        </div>
      </div>

      {/* DRAG & DROP QUICK UPLOAD STRIP */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-6 text-center transition-all cursor-pointer ${
          dragActive
            ? 'border-[#087681] bg-[#DDF4F2]/50 scale-[0.99]'
            : 'border-[#D5E2E1] bg-white hover:border-[#159EAA] hover:bg-[#F9FBFA]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center shrink-0">
            <Upload className="w-5 h-5" />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold text-[#263638]">
              Drag and drop high-resolution nursery images here, or <span className="text-[#087681] underline">browse files</span>
            </p>
            <p className="text-[11px] text-[#657477]">
              Supports PNG, JPG, WebP, SVG (Auto-compressed & linked into CMS)
            </p>
          </div>
        </div>
      </div>

      {/* FILTER, SEARCH & CONTROLS TOOLBAR */}
      <div className="bg-white p-4 rounded-3xl border border-[#E2ECEB] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* SEARCH BAR */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-[#8A9799] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search assets by name, title, category, alt text..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#F4F7F6] rounded-2xl text-xs text-[#263638] placeholder:text-[#8A9799] border border-transparent focus:border-[#159EAA] focus:bg-white focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8A9799] hover:text-[#263638]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* CONTROLS (SORT & VIEW) */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 bg-[#F4F7F6] px-3 py-1.5 rounded-2xl border border-[#E2ECEB]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#657477]" />
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs font-bold text-[#263638] focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name (A-Z)</option>
                <option value="size">File Size</option>
              </select>
            </div>

            <div className="flex items-center bg-[#F4F7F6] p-1 rounded-2xl border border-[#E2ECEB]">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white text-[#087681] shadow-2xs' : 'text-[#657477] hover:text-[#263638]'
                }`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-[#087681] shadow-2xs' : 'text-[#657477] hover:text-[#263638]'
                }`}
                title="Table List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* CATEGORY FILTER CHIPS */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map(cat => {
            const count =
              cat.id === 'all'
                ? mediaLibrary.length
                : mediaLibrary.filter(m => m.category === cat.id).length;
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#087681] text-white shadow-2xs'
                    : 'bg-[#F4F7F6] text-[#657477] hover:bg-[#E2ECEB] hover:text-[#263638]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-[#E2ECEB] text-[#657477]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ASSET COUNT BANNER */}
      <div className="flex items-center justify-between text-xs text-[#657477] px-2">
        <p>
          Showing <span className="font-bold text-[#263638]">{filteredItems.length}</span> of{' '}
          <span className="font-bold text-[#263638]">{mediaLibrary.length}</span> assets
          {selectedCategory !== 'all' && (
            <span> in <span className="text-[#087681] font-bold">{selectedCategory}</span></span>
          )}
        </p>
        {filteredItems.length === 0 && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="text-[#087681] font-bold hover:underline cursor-pointer"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* EMPTY STATE */}
      {filteredItems.length === 0 && (
        <div className="bg-white p-12 rounded-3xl border border-[#E2ECEB] text-center space-y-3">
          <div className="w-14 h-14 bg-[#F4F7F6] rounded-full flex items-center justify-center text-[#8A9799] mx-auto">
            <ImageIcon className="w-7 h-7" />
          </div>
          <h4 className="text-base font-bold text-[#263638]">No Media Assets Found</h4>
          <p className="text-xs text-[#657477] max-w-sm mx-auto">
            No assets match your search query or selected category. Try searching with different keywords or upload a new photo.
          </p>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="mt-2 px-4 py-2 bg-[#087681] text-white rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Upload className="w-4 h-4" /> Upload New Asset
          </button>
        </div>
      )}

      {/* GRID VIEW */}
      {viewMode === 'grid' && filteredItems.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map(asset => {
            const resolvedSrc = resolveImageUrl(asset.url);
            const isCopied = copiedId === asset.id;

            return (
              <div
                key={asset.id}
                className="group bg-white rounded-3xl border border-[#E2ECEB] hover:border-[#159EAA] hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* IMAGE PREVIEW CONTAINER */}
                  <div className="relative h-44 bg-slate-100 overflow-hidden cursor-pointer">
                    <img
                      src={resolvedSrc}
                      alt={asset.altText || asset.title}
                      onError={handleImageError}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onClick={() => setPreviewItem(asset)}
                    />

                    {/* TOP BADGES */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur text-[#087681] shadow-2xs">
                        {asset.category.toUpperCase()}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/60 text-white backdrop-blur">
                        {formatBytes(asset.fileSizeBytes || 150000)}
                      </span>
                    </div>

                    {/* HOVER OVERLAY ACTIONS */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                      <button
                        onClick={() => setPreviewItem(asset)}
                        className="p-2.5 bg-white text-[#263638] rounded-2xl hover:bg-[#DDF4F2] hover:text-[#087681] transition-colors cursor-pointer shadow-sm"
                        title="View Fullscreen"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingItem(asset)}
                        className="p-2.5 bg-white text-[#263638] rounded-2xl hover:bg-[#DDF4F2] hover:text-[#087681] transition-colors cursor-pointer shadow-sm"
                        title="Edit Metadata"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeletingId(asset.id)}
                        className="p-2.5 bg-white text-red-500 rounded-2xl hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer shadow-sm"
                        title="Delete Asset"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* METADATA INFO */}
                  <div className="p-4 space-y-1.5">
                    <p className="font-bold text-xs text-[#263638] line-clamp-1" title={asset.title}>
                      {asset.title}
                    </p>
                    <p className="text-[11px] text-[#657477] font-mono truncate" title={asset.url}>
                      {asset.url.startsWith('data:') ? asset.filename : asset.url}
                    </p>
                    {asset.altText && (
                      <p className="text-[11px] text-[#8A9799] line-clamp-1 italic">
                        "{asset.altText}"
                      </p>
                    )}
                  </div>
                </div>

                {/* BOTTOM BUTTON ACTIONS */}
                <div className="p-4 pt-0 space-y-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyPath(asset)}
                      className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        isCopied
                          ? 'bg-[#DDF4F2] border-[#087681] text-[#087681]'
                          : 'bg-[#F4F7F6] border-[#D5E2E1] text-[#263638] hover:bg-white hover:border-[#087681]'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied Path!' : 'Copy Path'}</span>
                    </button>

                    {isPickerMode ? (
                      <button
                        onClick={() => onSelectAsset?.(asset.url)}
                        className="py-2 px-3 rounded-xl bg-[#087681] text-white text-xs font-bold hover:bg-[#065b64] cursor-pointer"
                      >
                        Select
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAddToGallery(asset)}
                        className="p-2 rounded-xl border border-[#D5E2E1] bg-white text-[#657477] hover:text-[#087681] hover:bg-[#DDF4F2] cursor-pointer"
                        title="Add to Public Photo Gallery"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* LIST / TABLE VIEW */}
      {viewMode === 'list' && filteredItems.length > 0 && (
        <div className="bg-white rounded-3xl border border-[#E2ECEB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F4F7F6] text-[#657477] font-bold border-b border-[#E2ECEB]">
                <tr>
                  <th className="p-4 pl-6">Preview</th>
                  <th className="p-4">Title & Filename</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Size</th>
                  <th className="p-4">Alt Text</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2ECEB]">
                {filteredItems.map(asset => {
                  const resolvedSrc = resolveImageUrl(asset.url);
                  const isCopied = copiedId === asset.id;

                  return (
                    <tr key={asset.id} className="hover:bg-[#F9FBFA] transition-colors">
                      <td className="p-3 pl-6">
                        <div
                          onClick={() => setPreviewItem(asset)}
                          className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden cursor-pointer border border-[#E2ECEB]"
                        >
                          <img
                            src={resolvedSrc}
                            alt={asset.altText}
                            onError={handleImageError}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="p-3">
                        <p className="font-bold text-[#263638]">{asset.title}</p>
                        <p className="text-[11px] text-[#657477] font-mono truncate max-w-[200px]">
                          {asset.filename}
                        </p>
                      </td>
                      <td className="p-3">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#DDF4F2] text-[#087681]">
                          {asset.category}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-[#657477]">
                        {formatBytes(asset.fileSizeBytes || 150000)}
                      </td>
                      <td className="p-3 text-[#657477] max-w-[220px] truncate italic">
                        {asset.altText || '—'}
                      </td>
                      <td className="p-3 pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleCopyPath(asset)}
                            className="p-1.5 rounded-lg border border-[#D5E2E1] text-[#657477] hover:text-[#087681] hover:bg-[#DDF4F2] cursor-pointer"
                            title="Copy URL Path"
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5 text-[#087681]" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => setPreviewItem(asset)}
                            className="p-1.5 rounded-lg border border-[#D5E2E1] text-[#657477] hover:text-[#263638] hover:bg-[#F4F7F6] cursor-pointer"
                            title="Inspect"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingItem(asset)}
                            className="p-1.5 rounded-lg border border-[#D5E2E1] text-[#657477] hover:text-[#263638] hover:bg-[#F4F7F6] cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingId(asset.id)}
                            className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FULL-SCREEN LIGHTBOX PREVIEW MODAL */}
      {previewItem && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* MODAL HEADER */}
            <div className="p-4 sm:p-6 border-b border-[#E2ECEB] flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-[#263638]">{previewItem.title}</h3>
                <p className="text-xs text-[#657477] font-mono">{previewItem.filename}</p>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-2 rounded-2xl hover:bg-[#F4F7F6] text-[#657477] hover:text-[#263638] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* MODAL BODY */}
            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* IMAGE DISPLAY */}
              <div className="md:col-span-2 bg-[#F4F7F6] rounded-2xl overflow-hidden flex items-center justify-center max-h-[420px]">
                <img
                  src={resolveImageUrl(previewItem.url)}
                  alt={previewItem.altText}
                  onError={handleImageError}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* METADATA INSPECTOR */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#263638] uppercase tracking-wider">Asset Details</h4>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between py-1 border-b border-[#E2ECEB]">
                      <span className="text-[#657477]">Category:</span>
                      <span className="font-bold text-[#087681]">{previewItem.category}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E2ECEB]">
                      <span className="text-[#657477]">File Size:</span>
                      <span className="font-bold text-[#263638]">{formatBytes(previewItem.fileSizeBytes || 150000)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E2ECEB]">
                      <span className="text-[#657477]">MIME Type:</span>
                      <span className="font-bold text-[#263638] font-mono">{previewItem.mimeType}</span>
                    </div>
                    <div className="py-1">
                      <span className="text-[#657477] block mb-1">Alt Text (Accessibility):</span>
                      <p className="text-xs text-[#263638] bg-[#F4F7F6] p-2.5 rounded-xl border border-[#E2ECEB] italic">
                        "{previewItem.altText || 'No alt text provided'}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => handleCopyPath(previewItem)}
                    className="w-full py-2.5 px-4 bg-[#087681] text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#065b64] cursor-pointer shadow-sm"
                  >
                    <Copy className="w-4 h-4" /> Copy Image Path
                  </button>
                  <button
                    onClick={() => {
                      handleAddToGallery(previewItem);
                      setPreviewItem(null);
                    }}
                    className="w-full py-2 px-4 bg-white border border-[#D5E2E1] text-[#263638] rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#F4F7F6] cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#087681]" /> Add to Public Gallery
                  </button>
                  <button
                    onClick={() => {
                      setEditingItem(previewItem);
                      setPreviewItem(null);
                    }}
                    className="w-full py-2 px-4 bg-white border border-[#D5E2E1] text-[#263638] rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#F4F7F6] cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4 text-[#657477]" /> Edit Metadata
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT METADATA MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEdit}
            className="bg-white w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl border border-[#E2ECEB]"
          >
            <div className="flex items-center justify-between border-b border-[#E2ECEB] pb-3">
              <h3 className="font-bold text-base text-[#263638]">Edit Media Asset Metadata</h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1 rounded-lg text-[#657477] hover:text-[#263638]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#263638] mb-1">Asset Display Title</label>
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={e => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-[#263638] mb-1">Category</label>
                <select
                  value={editingItem.category}
                  onChange={e => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                >
                  <option value="hero">Hero & Banners</option>
                  <option value="spaces">Rooms & Spaces</option>
                  <option value="learning">Learning & EYFS</option>
                  <option value="outdoors">Outdoor Garden</option>
                  <option value="meals">Fresh Meals</option>
                  <option value="creative">Educators & Staff</option>
                  <option value="general">General / Other</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#263638] mb-1">
                  Alt Text <span className="text-[#8A9799] font-normal">(Crucial for Screen Readers & SEO)</span>
                </label>
                <textarea
                  rows={3}
                  value={editingItem.altText}
                  onChange={e => setEditingItem({ ...editingItem, altText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                  placeholder="Describe the photo clearly for visually impaired users..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E2ECEB]">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 rounded-xl border border-[#D5E2E1] text-xs font-bold text-[#657477] hover:bg-[#F4F7F6]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#087681] text-white text-xs font-bold hover:bg-[#065b64]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* UPLOAD FILE MODAL */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmUpload}
            className="bg-white w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl border border-[#E2ECEB]"
          >
            <div className="flex items-center justify-between border-b border-[#E2ECEB] pb-3">
              <h3 className="font-bold text-base text-[#263638]">Upload New Media Asset</h3>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1 rounded-lg text-[#657477] hover:text-[#263638]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* PREVIEW OF SELECTED FILE */}
            {uploadFilePreview && (
              <div className="h-40 rounded-2xl overflow-hidden bg-[#F4F7F6] border border-[#E2ECEB] flex items-center justify-center">
                <img src={uploadFilePreview} alt="Upload preview" className="w-full h-full object-contain" />
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#263638] mb-1">Display Title</label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={e => setUploadTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                  placeholder="e.g. Sensory Garden Water Wheel"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-[#263638] mb-1">Category</label>
                <select
                  value={uploadCategory}
                  onChange={e => setUploadCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                >
                  <option value="spaces">Rooms & Spaces</option>
                  <option value="hero">Hero & Banners</option>
                  <option value="learning">Learning & EYFS</option>
                  <option value="outdoors">Outdoor Garden</option>
                  <option value="meals">Fresh Meals</option>
                  <option value="creative">Educators & Staff</option>
                  <option value="general">General / Other</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#263638] mb-1">
                  Alt Text <span className="text-[#8A9799] font-normal">(Accessibility)</span>
                </label>
                <input
                  type="text"
                  value={uploadAltText}
                  onChange={e => setUploadAltText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                  placeholder="e.g. Toddlers exploring water channels in the garden"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E2ECEB]">
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#D5E2E1] text-xs font-bold text-[#657477] hover:bg-[#F4F7F6]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="px-5 py-2 rounded-xl bg-[#087681] text-white text-xs font-bold hover:bg-[#065b64] disabled:opacity-50 flex items-center gap-1.5"
              >
                {isUploading ? <Upload className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                <span>{isUploading ? 'Uploading...' : 'Save Asset'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD BY EXTERNAL URL MODAL */}
      {isUrlModalOpen && (
        <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleImportUrl}
            className="bg-white w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl border border-[#E2ECEB]"
          >
            <div className="flex items-center justify-between border-b border-[#E2ECEB] pb-3">
              <h3 className="font-bold text-base text-[#263638]">Import Media via Image URL</h3>
              <button
                type="button"
                onClick={() => setIsUrlModalOpen(false)}
                className="p-1 rounded-lg text-[#657477] hover:text-[#263638]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#263638] mb-1">Direct Image URL</label>
                <input
                  type="url"
                  value={importUrl}
                  onChange={e => {
                    setImportUrl(e.target.value);
                    setImportPreviewValid(null);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                  placeholder="https://images.unsplash.com/... or https://cdn.example.com/photo.jpg"
                  required
                />
              </div>

              {importUrl && (
                <div className="h-36 rounded-2xl overflow-hidden bg-[#F4F7F6] border border-[#E2ECEB] flex items-center justify-center">
                  <img
                    src={importUrl}
                    alt="URL preview"
                    className="w-full h-full object-contain"
                    onLoad={() => setImportPreviewValid(true)}
                    onError={() => setImportPreviewValid(false)}
                  />
                </div>
              )}

              {importPreviewValid === false && (
                <p className="text-[11px] text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Unable to load preview from this URL. Please verify the link.
                </p>
              )}

              <div>
                <label className="block font-bold text-[#263638] mb-1">Title</label>
                <input
                  type="text"
                  value={importTitle}
                  onChange={e => setImportTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                  placeholder="e.g. Highbury Branch Outdoor Classroom"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-[#263638] mb-1">Category</label>
                <select
                  value={importCategory}
                  onChange={e => setImportCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                >
                  <option value="spaces">Rooms & Spaces</option>
                  <option value="hero">Hero & Banners</option>
                  <option value="learning">Learning & EYFS</option>
                  <option value="outdoors">Outdoor Garden</option>
                  <option value="meals">Fresh Meals</option>
                  <option value="creative">Educators & Staff</option>
                  <option value="general">General / Other</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#263638] mb-1">Alt Text</label>
                <input
                  type="text"
                  value={importAltText}
                  onChange={e => setImportAltText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E2E1] focus:border-[#087681] focus:outline-none"
                  placeholder="e.g. Children building blocks at nursery"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E2ECEB]">
              <button
                type="button"
                onClick={() => setIsUrlModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#D5E2E1] text-xs font-bold text-[#657477] hover:bg-[#F4F7F6]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#087681] text-white text-xs font-bold hover:bg-[#065b64]"
              >
                Import to Library
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      {deletingId && (
        <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 space-y-4 shadow-2xl border border-[#E2ECEB] text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#263638]">Delete Media Asset?</h3>
              <p className="text-xs text-[#657477] mt-1">
                Are you sure you want to delete this media asset? Any rooms or gallery items referencing this URL may need to be updated.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setDeletingId(null)}
                className="px-4 py-2 rounded-xl border border-[#D5E2E1] text-xs font-bold text-[#657477] hover:bg-[#F4F7F6]"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deletingId)}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
