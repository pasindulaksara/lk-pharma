
export default function ProductCardSkeleton() {
    return (
      <div className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white p-4">
        <div className="aspect-[4/3] rounded-xl bg-gray-100" />
  
        <div className="mt-5 h-3 w-2/5 rounded bg-gray-100" />
  
        <div className="mt-3 h-4 w-5/6 rounded bg-gray-200" />
  
        <div className="mt-2 h-4 w-3/5 rounded bg-gray-100" />
  
        <div className="mt-6 h-3 w-1/3 rounded bg-gray-100" />
      </div>
    );
  }
  