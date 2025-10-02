import dynamic from 'next/dynamic'

// Lazy load heavy components for better performance
export const ImageGallery = dynamic(() => import('./ui/ImageGallery'), {
  loading: () => (
    <div className="flex items-center justify-center h-64 bg-gray-light rounded-lg">
      <p className="text-gray">Loading gallery...</p>
    </div>
  ),
})

export const VideoEmbed = dynamic(() => import('./ui/VideoEmbed'), {
  loading: () => (
    <div className="aspect-video bg-gray-light rounded-lg flex items-center justify-center">
      <p className="text-gray">Loading video...</p>
    </div>
  ),
})

export const Accordion = dynamic(() => import('./ui/Accordion'), {
  ssr: true,
})
